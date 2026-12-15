import { cmd, pipeline } from '../../lib/redis.js';
import { logCmd } from '../../lib/wallet.js';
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
    if (red.status === 'canceled') throw fail(409, 'state');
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

  // Stornieren: Betrag geht zurück aufs Guthabenkonto
  if (body.action === 'cancel') {
    if (red.status !== 'pending') throw fail(409, 'state');
    red.status = 'canceled';
    red.canceledAt = Date.now();
    const cmds = [['SET', `red:${id}`, JSON.stringify(red)]];
    if (red.walletId) {
      const cents = red.amountCents ?? Math.round(red.value * 100);
      cmds.push(['INCRBY', `wbal:${red.walletId}`, cents]);
      cmds.push(logCmd(red.walletId, { type: 'refund', amount: cents, redemptionId: id, shopName: red.shopName }));
    }
    await pipeline(cmds);
    return send(res, 200, { ok: true, redemption: red });
  }

  if (body.action === 'undo') {
    if (red.status !== 'delivered') throw fail(409, 'state');
    red.status = 'pending';
    delete red.delivery;
    await cmd('SET', `red:${id}`, JSON.stringify(red));
    return send(res, 200, { ok: true, redemption: red });
  }

  throw fail(400, 'action');
});
