import { cmd, pipeline } from '../../lib/redis.js';
import { handler, send, readJson, requireAdmin, generateCode, normalizeCode, fail, str } from '../../lib/http.js';
import { SITE } from '../../lib/config.js';

export default handler(['GET', 'POST'], async (req, res) => {
  requireAdmin(req);

  if (req.method === 'GET') {
    const ids = await cmd('LRANGE', 'codes', 0, 4999);
    if (!ids.length) return send(res, 200, { codes: [] });
    const vals = await cmd('MGET', ...ids.map((c) => `code:${c}`));
    return send(res, 200, { codes: vals.filter(Boolean).map((v) => JSON.parse(v)) });
  }

  const body = await readJson(req);

  if (body.action === 'generate') {
    const count = Math.floor(Number(body.count));
    const value = Math.round(Number(body.value) * 100) / 100;
    if (!(count >= 1 && count <= 200)) throw fail(400, 'count');
    if (!(value > 0 && value <= 10000)) throw fail(400, 'value');
    const note = str(body.note, 100);
    const now = Date.now();

    const candidates = Array.from({ length: count }, () => ({
      code: generateCode(),
      value,
      currency: SITE.currency,
      note,
      status: 'open',
      createdAt: now,
    }));
    const results = await pipeline(candidates.map((c) => ['SET', `code:${c.code}`, JSON.stringify(c), 'NX']));
    const created = candidates.filter((_, i) => results[i] === 'OK');
    if (created.length) await cmd('LPUSH', 'codes', ...created.map((c) => c.code).reverse());
    return send(res, 200, { ok: true, codes: created });
  }

  if (body.action === 'revoke') {
    const c = normalizeCode(body.code);
    if (!c) throw fail(404, 'invalid');
    const raw = await cmd('GET', `code:${c}`);
    if (!raw) throw fail(404, 'invalid');
    const locked = await cmd('SET', `lock:${c}`, 'revoked', 'NX');
    if (locked !== 'OK') throw fail(409, 'redeemed');
    const data = { ...JSON.parse(raw), status: 'revoked', revokedAt: Date.now() };
    await cmd('SET', `code:${c}`, JSON.stringify(data));
    return send(res, 200, { ok: true, code: data });
  }

  throw fail(400, 'action');
});
