import { cmd, tx } from '../lib/redis.js';
import { withLock } from '../lib/lock.js';
import { handler, send, readJson, rateCheck, rateBump, fail } from '../lib/http.js';
import { loadOpenCode } from '../lib/codes.js';
import { normalizeCode } from '../lib/http.js';
import { ID_RE, newId, walletExists, createWalletCmds, logCmd, toCents, balance } from '../lib/wallet.js';
import { currentUser, assertWalletAccess } from '../lib/auth.js';

// Code einlösen → Betrag wird dem Guthabenkonto gutgeschrieben.
//
// Sicherheit gegen Doppel- und Fehlbuchungen:
// - lock:CODE wird atomar (SET NX) auf die Konto-ID gesetzt → ein Code kann nur einmal gutgeschrieben werden.
// - Die Gutschrift (Guthaben + Code-Status + Verlauf) läuft als eine Transaktion.
// - Wiederholt dasselbe Konto die Anfrage (z. B. Netz weg, Antwort nicht angekommen),
//   gibt es eine Erfolgsmeldung statt „bereits eingelöst“ – ohne zweite Gutschrift.
// - Schlägt die Gutschrift fehl, wird die Sperre wieder freigegeben, damit der Code nicht hängenbleibt.
export default handler(['POST'], async (req, res) => {
  await rateCheck(req, 30, 'code');
  const body = await readJson(req);

  let code;
  try {
    code = await loadOpenCode(body.code);
  } catch (e) {
    await rateBump(req, 'code');
    throw e;
  }

  // Angemeldet: immer auf das eigene Konto. Sonst auf das Konto dieses Geräts.
  // Gibt es das Konto noch nicht, wird es mit der vom Gerät vorgeschlagenen (zufälligen) ID angelegt –
  // so landet auch eine Wiederholung nach einem Verbindungsabbruch im selben neuen Konto.
  const user = await currentUser(req);
  const wanted = user ? user.walletId : body.walletId;
  const existing = await walletExists(wanted);
  if (existing && !user) await assertWalletAccess(req, wanted);
  const walletId = existing ? wanted : !user && ID_RE.test(String(body.walletId || '')) ? body.walletId : newId();

  // Pro Code läuft immer nur ein Vorgang gleichzeitig; der Code wird in der Sperre frisch gelesen
  const out = await withLock(`code:${code.code}`, async () => {
    code = await loadOpenCode(normalizeCode(body.code));
    const cents = toCents(code.value);
    const lockKey = `lock:${code.code}`;

    const claimed = (await cmd('SET', lockKey, walletId, 'NX')) === 'OK';
    if (!claimed) {
      const holder = await cmd('GET', lockKey);
      if (holder === 'revoked') throw fail(410, 'revoked');
      if (holder !== walletId) {
        await rateBump(req, 'code');
        throw fail(409, 'redeemed');
      }
      // Dasselbe Konto fragt erneut: schon gutgeschrieben → Erfolg ohne zweite Buchung
      if (code.status === 'redeemed' && code.walletId === walletId) {
        return { already: true, cents, balance: await balance(walletId) };
      }
      // Sonst ist ein früherer Versuch mittendrin abgebrochen → jetzt sauber nachholen
    } else if (code.status !== 'open') {
      // Altbestand: Code als eingelöst markiert, aber ohne Sperre
      await cmd('SET', lockKey, code.walletId || 'redeemed');
      throw fail(409, 'redeemed');
    }

    const now = Date.now();
    const createCmds = existing ? [] : createWalletCmds(walletId);
    let results;
    try {
      results = await tx([
        ...createCmds,
        ['INCRBY', `wbal:${walletId}`, cents],
        ['SET', `code:${code.code}`, JSON.stringify({ ...code, status: 'redeemed', walletId, redeemedAt: now })],
        logCmd(walletId, { type: 'topup', amount: cents, code: code.code }),
      ]);
    } catch (e) {
      // Gutschrift nicht erfolgt → Sperre lösen, damit der Code wieder einlösbar ist
      if (claimed) await cmd('DEL', lockKey).catch(() => {});
      throw e;
    }
    const newBalance = Number(results[createCmds.length]);
    return { already: false, cents, balance: newBalance };
  });

  if (out.already) {
    return send(res, 200, { ok: true, walletId, isNew: false, added: out.cents, balance: out.balance, currency: code.currency, already: true });
  }
  send(res, 200, { ok: true, walletId, isNew: !existing, added: out.cents, balance: out.balance, currency: code.currency });
});
