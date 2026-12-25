import { cmd } from './redis.js';
import { normalizeCode, fail } from './http.js';

// Lädt einen Code und prüft, ob er noch eingelöst werden kann
export async function loadOpenCode(code) {
  const c = normalizeCode(code);
  if (!c) throw fail(404, 'invalid');
  const raw = await cmd('GET', `code:${c}`);
  if (!raw) throw fail(404, 'invalid');
  const data = JSON.parse(raw);
  if (data.status === 'revoked') throw fail(410, 'revoked');
  if (data.status !== 'open' && data.status !== 'redeemed') throw fail(404, 'invalid');
  return data;
}
