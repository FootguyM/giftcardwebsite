import { randomBytes } from 'node:crypto';
import { cmd, pipeline } from '../lib/redis.js';
import { handler, send, readJson, rateLimit, fail, str, baseUrl } from '../lib/http.js';
import { SITE, SHOPS } from '../lib/config.js';
import { mailRedeemed } from '../lib/mail.js';
import { loadOpenCode } from '../lib/codes.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default handler(['POST'], async (req, res) => {
  await rateLimit(req);
  const body = await readJson(req);

  const shop = SHOPS.find((s) => s.id === body.shop);
  if (!shop) throw fail(400, 'shop');
  const name = str(body.name, 80);
  if (!name) throw fail(400, 'name');
  const email = str(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) throw fail(400, 'email');
  const lang = body.lang === 'en' ? 'en' : 'de';

  const code = await loadOpenCode(body.code);
  const id = randomBytes(16).toString('hex');

  // Atomare Sperre: ein Code kann nur genau einmal eingelöst werden
  const locked = await cmd('SET', `lock:${code.code}`, id, 'NX');
  if (locked !== 'OK') throw fail(409, 'redeemed');

  const now = Date.now();
  const red = {
    id,
    code: code.code,
    value: code.value,
    currency: code.currency,
    shop: shop.id,
    shopName: shop.name,
    name,
    email,
    lang,
    createdAt: now,
    dueAt: now + SITE.deliveryDays * 86_400_000,
    status: 'pending',
  };
  const updatedCode = { ...code, status: 'redeemed', redemptionId: id, redeemedAt: now };

  await pipeline([
    ['SET', `red:${id}`, JSON.stringify(red)],
    ['LPUSH', 'reds', id],
    ['SET', `code:${code.code}`, JSON.stringify(updatedCode)],
  ]);

  const statusUrl = `${baseUrl(req)}/status?id=${id}`;
  const mailed = await mailRedeemed(red, statusUrl);

  send(res, 200, {
    ok: true,
    id,
    statusUrl,
    mailed,
    value: red.value,
    currency: red.currency,
    shopName: red.shopName,
    dueAt: red.dueAt,
  });
});
