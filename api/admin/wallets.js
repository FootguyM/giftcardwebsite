import { cmd } from '../../lib/redis.js';
import { handler, send, requireAdmin } from '../../lib/http.js';

export default handler(['GET'], async (req, res) => {
  requireAdmin(req);
  const ids = await cmd('LRANGE', 'wallets', 0, 4999);
  if (!ids.length) return send(res, 200, { wallets: [] });
  const [metas, bals] = await Promise.all([
    cmd('MGET', ...ids.map((id) => `wallet:${id}`)),
    cmd('MGET', ...ids.map((id) => `wbal:${id}`)),
  ]);
  const wallets = ids
    .map((id, i) => (metas[i] ? { ...JSON.parse(metas[i]), balance: Number(bals[i] || 0) } : null))
    .filter(Boolean);
  send(res, 200, { wallets });
});
