import { cmd, tx } from '../../lib/redis.js';
import { logCmd } from '../../lib/wallet.js';
import { withLock } from '../../lib/lock.js';
import { getUser } from '../../lib/auth.js';
import { handler, send, readJson, requireAdmin, fail, str, baseUrl } from '../../lib/http.js';
import { mailDelivered } from '../../lib/mail.js';

// Wohin eine Erstattung geht: ins ursprüngliche Konto – oder, falls es beim Anmelden
// in ein Benutzerkonto übertragen wurde, in das Hauptkonto dieses Benutzers.
async function refundTarget(walletId) {
  const owner = await cmd('GET', `wowner:${walletId}`);
  if (!owner) return walletId;
  const user = await getUser(owner);
  return user?.walletId || walletId;
}

export default handler(['GET', 'POST'], async (req, res) => {
  requireAdmin(req);

  if (req.method === 'GET') {
    const ids = await cmd('LRANGE', 'reds', 0, 4999);
    if (!ids.length) return send(res, 200, { redemptions: [] });
    const unique = [...new Set(ids)];
    const vals = await cmd('MGET', ...unique.map((id) => `red:${id}`));
    return send(res, 200, { redemptions: vals.filter(Boolean).map((v) => JSON.parse(v)) });
  }

  const body = await readJson(req);
  const id = String(body.id || '');
  if (!/^[a-f0-9]{32}$/.test(id)) throw fail(404, 'notfound');

  // Jede Änderung an einer Bestellung läuft unter einer Sperre und liest den Stand frisch –
  // so kann z. B. ein Doppelklick auf „Stornieren“ nie doppelt erstatten.
  const out = await withLock(`red:${id}`, async () => {
    const raw = await cmd('GET', `red:${id}`);
    if (!raw) throw fail(404, 'notfound');
    const red = JSON.parse(raw);

    if (body.action === 'deliver') {
      const voucher = str(body.voucher, 500);
      if (!voucher) throw fail(400, 'voucher');
      // Zustellen nur bei offenen Bestellungen; eine zugestellte darf korrigiert werden
      if (red.status !== 'pending' && red.status !== 'delivered') throw fail(409, 'state');
      red.status = 'delivered';
      red.delivery = {
        voucher,
        pin: str(body.pin, 100),
        note: str(body.note, 500),
        deliveredAt: Date.now(),
      };
      await cmd('SET', `red:${id}`, JSON.stringify(red));
      return { red, mail: true };
    }

    // Stornieren: Betrag geht zurück aufs Guthaben (genau einmal)
    if (body.action === 'cancel') {
      if (red.status !== 'pending') throw fail(409, 'state');
      red.status = 'canceled';
      red.canceledAt = Date.now();
      const cmds = [['SET', `red:${id}`, JSON.stringify(red)]];
      if (red.walletId) {
        const cents = red.amountCents ?? Math.round(red.value * 100);
        const target = await refundTarget(red.walletId);
        red.refundedTo = target;
        cmds[0] = ['SET', `red:${id}`, JSON.stringify(red)];
        cmds.push(['INCRBY', `wbal:${target}`, cents]);
        cmds.push(logCmd(target, { type: 'refund', amount: cents, redemptionId: id, shopName: red.shopName }));
      }
      await tx(cmds);
      return { red };
    }

    if (body.action === 'undo') {
      if (red.status !== 'delivered') throw fail(409, 'state');
      red.status = 'pending';
      delete red.delivery;
      await cmd('SET', `red:${id}`, JSON.stringify(red));
      return { red };
    }

    throw fail(400, 'action');
  });

  let mailed = false;
  if (out.mail) {
    try { mailed = await mailDelivered(out.red, `${baseUrl(req)}/status?id=${id}`); } catch (e) { console.error('mail', e); }
  }
  send(res, 200, { ok: true, mailed, redemption: out.red });
});
