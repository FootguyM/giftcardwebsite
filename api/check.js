import { handler, send, readJson, rateLimit } from '../lib/http.js';
import { loadOpenCode } from '../lib/codes.js';

export default handler(['POST'], async (req, res) => {
  await rateLimit(req);
  const { code } = await readJson(req);
  const data = await loadOpenCode(code);
  send(res, 200, { ok: true, code: data.code, value: data.value, currency: data.currency });
});
