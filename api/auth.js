import { cmd, pipeline, tx } from '../lib/redis.js';
import { withLock } from '../lib/lock.js';
import { handler, send, readJson, rateLimit, fail, str } from '../lib/http.js';
import {
  EMAIL_RE, hashPassword, checkPassword, validatePassword, getUserByEmail, saveUser, publicUser,
  startSession, endSession, currentUser,
} from '../lib/auth.js';
import { newId, walletExists, createWalletCmds, logCmd } from '../lib/wallet.js';

// Guthaben eines (noch niemandem gehörenden) Geräte-Kontos auf das Benutzerkonto übertragen
async function mergeDeviceWallet(deviceWalletId, user) {
  if (!deviceWalletId || deviceWalletId === user.walletId || !(await walletExists(deviceWalletId))) return 0;
  const claimed = await cmd('SET', `wowner:${deviceWalletId}`, user.id, 'NX');
  if (claimed !== 'OK') return 0;
  // Unter derselben Sperre wie Auszahlungen: kein Guthaben kann dabei verloren gehen oder doppelt entstehen
  return withLock(`wallet:${deviceWalletId}`, async () => {
    const bal = Number((await cmd('GET', `wbal:${deviceWalletId}`)) || 0);
    if (bal <= 0) return 0;
    await tx([
      ['DECRBY', `wbal:${deviceWalletId}`, bal],
      ['INCRBY', `wbal:${user.walletId}`, bal],
      logCmd(user.walletId, { type: 'transfer', amount: bal }),
      logCmd(deviceWalletId, { type: 'transferOut', amount: bal }),
    ]);
    return bal;
  });
}

export default handler(['GET', 'POST'], async (req, res) => {
  if (req.method === 'GET') {
    return send(res, 200, { user: publicUser(await currentUser(req)) });
  }

  const body = await readJson(req);

  if (body.action === 'logout') {
    await endSession(res, req);
    return send(res, 200, { ok: true });
  }

  await rateLimit(req, 20);
  const email = str(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) throw fail(400, 'email');

  if (body.action === 'register') {
    const name = str(body.name, 80);
    if (!name) throw fail(400, 'name');
    validatePassword(body.password);

    const id = newId();
    const taken = await cmd('SET', `email:${email}`, id, 'NX');
    if (taken !== 'OK') throw fail(409, 'exists');

    // Das Guthaben dieses Geräts wird zum Konto des neuen Benutzers – sonst ein neues Konto
    let walletId = null;
    if (body.walletId && (await walletExists(body.walletId))) {
      const claimed = await cmd('SET', `wowner:${body.walletId}`, id, 'NX');
      if (claimed === 'OK') walletId = body.walletId;
    }
    if (!walletId) {
      walletId = newId();
      await pipeline([...createWalletCmds(walletId), ['SET', `wowner:${walletId}`, id]]);
    }

    const { salt, hash } = await hashPassword(body.password);
    const user = { id, name, email, salt, pwHash: hash, walletId, createdAt: Date.now() };
    await pipeline([['SET', `user:${id}`, JSON.stringify(user)], ['LPUSH', 'users', id]]);
    await startSession(res, req, id);
    return send(res, 200, { ok: true, user: publicUser(user) });
  }

  if (body.action === 'login') {
    const user = await getUserByEmail(email);
    if (!user || !(await checkPassword(String(body.password || ''), user))) throw fail(401, 'credentials');
    await startSession(res, req, user.id);
    const merged = await mergeDeviceWallet(body.walletId, user);
    return send(res, 200, { ok: true, user: publicUser(user), merged });
  }

  throw fail(400, 'action');
});

