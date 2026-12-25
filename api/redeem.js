import { cmd, tx } from '../lib/redis.js';
import { withLock } from '../lib/lock.js';
import { handler, send, readJson, fail, str, baseUrl } from '../lib/http.js';
import { SITE, SHOPS } from '../lib/config.js';
import { mailRedeemed } from '../lib/mail.js';
import { loadWallet, newId, toCents, logCmd } from '../lib/wallet.js';
import { assertWalletAccess } from '../lib/auth.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Cash App $Cashtag: $ + 1–20 Zeichen, mindestens ein Buchstabe
const CASHTAG_RE = /^\$(?=[A-Za-z0-9_]*[A-Za-z])[A-Za-z0-9_]{1,20}$/;

function payoutTarget(shop, raw) {
  if (!shop.payout) return null;
  let v = String(raw || '').trim();
  if (shop.payout === 'paypal') {
    v = v.toLowerCase();
    if (!EMAIL_RE.test(v) || v.length > 200) throw fail(400, 'paypal');
    return v;
  }
  if (shop.payout === 'cashapp') {
    if (v && !v.startsWith('$')) v = '$' + v;
    if (!CASHTAG_RE.test(v)) throw fail(400, 'cashtag');
    return v;
  }
  return null;
}

// Antwort für eine (neue oder bereits vorhandene) Bestellung
function reply(res, req, red, balanceAfter, mailed = false) {
  send(res, 200, {
    ok: true, id: red.id, statusUrl: `${baseUrl(req)}/status?id=${red.id}`, mailed,
    value: red.value, currency: red.currency, shopName: red.shopName, payout: red.payout, dueAt: red.dueAt, balance: balanceAfter,
  });
}

// Guthaben → Gutschein für einen Shop (Zustellung innerhalb von SITE.deliveryHours Stunden)
//
// Sicherheit gegen Doppel- und Fehlbuchungen:
// - Pro Konto läuft immer nur eine Auszahlung gleichzeitig (Sperre).
// - Guthaben prüfen, abbuchen und Bestellung anlegen passiert in einer Transaktion:
//   entweder alles oder nichts – nie Abbuchung ohne Bestellung.
// - Jede Auszahlung trägt eine Anfrage-ID vom Gerät. Kommt dieselbe Anfrage nochmal
//   (Doppelklick, Netz-Wiederholung), wird die bestehende Bestellung zurückgegeben statt eine zweite angelegt.
export default handler(['POST'], async (req, res) => {
  const body = await readJson(req);
  const wallet = await loadWallet(body.walletId);
  await assertWalletAccess(req, wallet.id);

  const shop = SHOPS.find((s) => s.id === body.shop);
  if (!shop) throw fail(400, 'shop');
  const cents = toCents(body.amount);
  if (!(cents >= SITE.minAmount * 100 && cents <= 1_000_000)) throw fail(400, 'amount');
  // Bei Auszahlungen ist kein Name nötig; bei PayPal ist die PayPal-E-Mail zugleich die Kontakt-E-Mail
  const payoutTo = payoutTarget(shop, body.payoutTo);
  const name = str(body.name, 80);
  if (!name && !shop.payout) throw fail(400, 'name');
  const email = (shop.payout === 'paypal' && !body.email ? payoutTo : str(body.email, 200)).toLowerCase();
  if (!EMAIL_RE.test(email)) throw fail(400, 'email');
  const lang = body.lang === 'en' ? 'en' : 'de';

  const requestId = /^[A-Za-z0-9_-]{8,64}$/.test(String(body.requestId || '')) ? String(body.requestId) : newId();
  const idemKey = `idem:${wallet.id}:${requestId}`;

  // Dieselbe Anfrage schon erledigt? → bestehende Bestellung zurückgeben
  const existingFor = async () => {
    const prevId = await cmd('GET', idemKey);
    if (!prevId) return null;
    const raw = await cmd('GET', `red:${prevId}`);
    return raw ? JSON.parse(raw) : null;
  };
  const prev = await existingFor();
  if (prev) return reply(res, req, prev, Number((await cmd('GET', `wbal:${wallet.id}`)) || 0));

  const id = newId();
  const now = Date.now();
  const red = {
    id,
    walletId: wallet.id,
    value: cents / 100,
    amountCents: cents,
    currency: SITE.currency,
    shop: shop.id,
    shopName: shop.name,
    payout: shop.payout || null,
    payoutTo,
    name,
    email,
    lang,
    createdAt: now,
    dueAt: now + SITE.deliveryHours * 3_600_000,
    status: 'pending',
  };
  const result = await withLock(`wallet:${wallet.id}`, async () => {
    // Innerhalb der Sperre nochmal prüfen (parallele Wiederholung)
    const again = await existingFor();
    if (again) return { red: again, after: Number((await cmd('GET', `wbal:${wallet.id}`)) || 0), repeat: true };

    const bal = Number((await cmd('GET', `wbal:${wallet.id}`)) || 0);
    if (bal < cents) throw fail(409, 'balance');

    const out = await tx([
      ['DECRBY', `wbal:${wallet.id}`, cents],
      ['SET', `red:${id}`, JSON.stringify(red)],
      ['LPUSH', 'reds', id],
      logCmd(wallet.id, { type: 'redeem', amount: cents, redemptionId: id, shopName: shop.name }),
      ['SET', idemKey, id, 'EX', 7 * 86400],
    ]);
    return { red, after: Number(out[0]), repeat: false };
  });

  if (result.repeat) return reply(res, req, result.red, result.after);
  // E-Mail darf die Bestellung nie scheitern lassen
  let mailed = false;
  try { mailed = await mailRedeemed(red, `${baseUrl(req)}/status?id=${id}`); } catch (e) { console.error('mail', e); }
  reply(res, req, red, result.after, mailed);
});
