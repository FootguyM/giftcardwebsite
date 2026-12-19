import { cmd } from '../lib/redis.js';
import { handler, send, query, isAdmin } from '../lib/http.js';
import { assertWalletAccess } from '../lib/auth.js';
import { loadWallet, balance, isVerified } from '../lib/wallet.js';
import { SITE } from '../lib/config.js';

export default handler(['GET'], async (req, res) => {
  const w = await loadWallet(query(req).id);
  const { owner } = await assertWalletAccess(req, w.id, { isAdmin: isAdmin(req) });
  const [bal, rawLog] = await Promise.all([balance(w.id), cmd('LRANGE', `wlog:${w.id}`, 0, 199)]);
  const events = rawLog.map((e) => JSON.parse(e));

  const redIds = [...new Set(events.filter((e) => e.redemptionId).map((e) => e.redemptionId))];
  const redemptions = {};
  if (redIds.length) {
    const vals = await cmd('MGET', ...redIds.map((id) => `red:${id}`));
    vals.filter(Boolean).forEach((v) => {
      const r = JSON.parse(v);
      redemptions[r.id] = { id: r.id, status: r.status, shopName: r.shopName, value: r.value, dueAt: r.dueAt };
    });
  }

  send(res, 200, {
    id: w.id,
    createdAt: w.createdAt,
    balance: bal,
    currency: SITE.currency,
    minAmount: SITE.minAmount,
    owned: Boolean(owner),
    verified: isVerified(w),
    events,
    redemptions,
  });
});
