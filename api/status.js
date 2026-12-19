import { cmd } from '../lib/redis.js';
import { handler, send, query, fail } from '../lib/http.js';

export default handler(['GET'], async (req, res) => {
  const id = String(query(req).id || '');
  if (!/^[a-f0-9]{32}$/.test(id)) throw fail(404, 'notfound');
  const raw = await cmd('GET', `red:${id}`);
  if (!raw) throw fail(404, 'notfound');
  const r = JSON.parse(raw);
  send(res, 200, {
    status: r.status,
    shopName: r.shopName,
    payout: r.payout || null,
    value: r.value,
    currency: r.currency,
    name: r.name,
    createdAt: r.createdAt,
    dueAt: r.dueAt,
    delivery: r.status === 'delivered' ? r.delivery : null,
    walletId: r.walletId || null,
  });
});
