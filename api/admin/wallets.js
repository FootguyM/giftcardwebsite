import { randomInt } from 'node:crypto';
import { cmd } from '../../lib/redis.js';
import { handler, send, requireAdmin, readJson, fail } from '../../lib/http.js';
import { getUser, saveUser, hashPassword } from '../../lib/auth.js';

export default handler(['GET', 'POST'], async (req, res) => {
  requireAdmin(req);

  // Passwort eines Benutzers zurücksetzen → Admin bekommt ein neues Einmal-Passwort
  if (req.method === 'POST') {
    const body = await readJson(req);
    if (body.action !== 'resetPassword') throw fail(400, 'action');
    const user = await getUser(String(body.userId || ''));
    if (!user) throw fail(404, 'notfound');
    const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
    const password = Array.from({ length: 12 }, () => abc[randomInt(abc.length)]).join('');
    Object.assign(user, await hashPassword(password).then(({ salt, hash }) => ({ salt, pwHash: hash })));
    await saveUser(user);
    return send(res, 200, { ok: true, email: user.email, password });
  }

  const ids = [...new Set(await cmd('LRANGE', 'wallets', 0, 4999))];
  if (!ids.length) return send(res, 200, { wallets: [] });
  const [metas, bals, owners] = await Promise.all([
    cmd('MGET', ...ids.map((id) => `wallet:${id}`)),
    cmd('MGET', ...ids.map((id) => `wbal:${id}`)),
    cmd('MGET', ...ids.map((id) => `wowner:${id}`)),
  ]);
  const ownerIds = [...new Set(owners.filter(Boolean))];
  const users = {};
  if (ownerIds.length) {
    const raw = await cmd('MGET', ...ownerIds.map((u) => `user:${u}`));
    raw.filter(Boolean).forEach((r) => {
      const u = JSON.parse(r);
      users[u.id] = { id: u.id, name: u.name, email: u.email, mainWallet: u.walletId };
    });
  }
  const wallets = ids
    .map((id, i) => {
      if (!metas[i]) return null;
      const owner = owners[i] ? users[owners[i]] || null : null;
      // Geräte-Konten, deren Guthaben schon aufs Benutzerkonto übertragen wurde, ausblenden
      if (owner && owner.mainWallet !== id && !Number(bals[i])) return null;
      return { ...JSON.parse(metas[i]), balance: Number(bals[i] || 0), owner };
    })
    .filter(Boolean);
  send(res, 200, { wallets });
});
