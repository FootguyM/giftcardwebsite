import { cmd, pipeline } from '../lib/redis.js';
import { handler, send, readJson, rateLimit } from '../lib/http.js';
import { loadOpenCode } from '../lib/codes.js';
import { newId, walletExists, createWalletCmds, logCmd, toCents } from '../lib/wallet.js';
import { fail } from '../lib/http.js';
import { currentUser, assertWalletAccess } from '../lib/auth.js';

// Code einlösen → Betrag wird dem Guthabenkonto gutgeschrieben.
// Ohne (gültiges) Konto wird automatisch ein neues angelegt.
export default handler(['POST'], async (req, res) => {
  await rateLimit(req);
  const body = await readJson(req);
  const code = await loadOpenCode(body.code);

  // Angemeldet: immer auf das eigene Konto. Sonst auf das Konto dieses Geräts (oder ein neues).
  const user = await currentUser(req);
  const wanted = user ? user.walletId : body.walletId;
  const existing = await walletExists(wanted);
  if (existing && !user) await assertWalletAccess(req, wanted);
  const walletId = existing ? wanted : newId();

  // Atomare Sperre: ein Code kann nur genau einmal aufgeladen werden
  const locked = await cmd('SET', `lock:${code.code}`, walletId, 'NX');
  if (locked !== 'OK') throw fail(409, 'redeemed');

  const cents = toCents(code.value);
  const now = Date.now();
  const cmds = [
    ...(existing ? [] : createWalletCmds(walletId)),
    ['INCRBY', `wbal:${walletId}`, cents],
    ['SET', `code:${code.code}`, JSON.stringify({ ...code, status: 'redeemed', walletId, redeemedAt: now })],
    logCmd(walletId, { type: 'topup', amount: cents, code: code.code }),
  ];
  const results = await pipeline(cmds);
  const newBalance = Number(results[existing ? 0 : 3]);

  send(res, 200, { ok: true, walletId, isNew: !existing, added: cents, balance: newBalance, currency: code.currency });
});
