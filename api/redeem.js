import { cmd, pipeline } from '../lib/redis.js';
import { handler, send, readJson, fail, str, baseUrl } from '../lib/http.js';
import { SITE, SHOPS } from '../lib/config.js';
import { mailRedeemed } from '../lib/mail.js';
import { loadWallet, newId, toCents, logCmd, isVerified } from '../lib/wallet.js';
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

// Guthaben → Gutschein für einen Shop (Zustellung innerhalb von SITE.deliveryDays Tagen)
export default handler(['POST'], async (req, res) => {
  const body = await readJson(req);
  const wallet = await loadWallet(body.walletId);
  await assertWalletAccess(req, wallet.id);
  // Auszahlen erst nach manueller Prüfung des Kontos (Aufladen geht schon vorher)
  if (!isVerified(wallet)) throw fail(403, 'review');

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

  // Atomar abbuchen; bei zu wenig Guthaben sofort zurückbuchen
  const after = Number(await cmd('DECRBY', `wbal:${wallet.id}`, cents));
  if (after < 0) {
    await cmd('INCRBY', `wbal:${wallet.id}`, cents);
    throw fail(409, 'balance');
  }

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
    dueAt: now + SITE.deliveryDays * 86_400_000,
    status: 'pending',
  };
  await pipeline([
    ['SET', `red:${id}`, JSON.stringify(red)],
    ['LPUSH', 'reds', id],
    logCmd(wallet.id, { type: 'redeem', amount: cents, redemptionId: id, shopName: shop.name }),
  ]);

  const statusUrl = `${baseUrl(req)}/status?id=${id}`;
  const mailed = await mailRedeemed(red, statusUrl);

  send(res, 200, { ok: true, id, statusUrl, mailed, value: red.value, currency: red.currency, shopName: shop.name, payout: red.payout, dueAt: red.dueAt, balance: after });
});
