import { cmd } from '../../lib/redis.js';
import { handler, send, readJson, requireAdmin, fail, str, baseUrl } from '../../lib/http.js';
import { mailDelivered } from '../../lib/mail.js';

export default handler(['GET', 'POST'], async (req, res) => {
  requireAdmin(req);

  if (req.method === 'GET') {
    const ids = await cmd('LRANGE', 'reds', 0, 4999);
    if (!ids.length) return send(res, 200, { redemptions: [] });
    const vals = await cmd('MGET', ...ids.map((id) => `red:${id}`));
    return send(res, 200, { redemptions: vals.filter(Boolean).map((v) => JSON.parse(v)) });
  }

  const body = await readJson(req);
  const id = String(body.id || '');
  if (!/^[a-f0-9]{32}$/.test(id)) throw fail(404, 'notfound');
  const raw = await cmd('GET', `red:${id}`);
  if (!raw) throw fail(404, 'notfound');
  const red = JSON.parse(raw);

  if (body.action === 'deliver') {
    const voucher = str(body.voucher, 500);
    if (!voucher) throw fail(400, 'voucher');
    red.status = 'delivered';
    red.delivery = {
      voucher,
      pin: str(body.pin, 100),
      note: str(body.note, 500),
      deliveredAt: Date.now(),
    };
    await cmd('SET', `red:${id}`, JSON.stringify(red));
    const mailed = await mailDelivered(red, `${baseUrl(req)}/status?id=${id}`);
    return send(res, 200, { ok: true, mailed, redemption: red });
  }

  if (body.action === 'undo') {
    red.status = 'pending';
    delete red.delivery;
    await cmd('SET', `red:${id}`, JSON.stringify(red));
    return send(res, 200, { ok: true, redemption: red });
  }

  throw fail(400, 'action');
});
