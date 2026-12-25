// Kurze Sperren in Redis, damit zwei gleichzeitige Anfragen nicht dasselbe Guthaben
// oder dieselbe Bestellung verändern (z. B. Doppelklick, zwei Tabs, Netz-Wiederholung).
import { randomBytes } from 'node:crypto';
import { cmd } from './redis.js';
import { fail } from './http.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withLock(key, fn, { ttlMs = 15_000, waitMs = 5_000 } = {}) {
  const token = randomBytes(8).toString('hex');
  const lockKey = `lk:${key}`;
  const until = Date.now() + waitMs;
  while ((await cmd('SET', lockKey, token, 'NX', 'PX', ttlMs)) !== 'OK') {
    if (Date.now() > until) throw fail(409, 'busy');
    await sleep(80 + Math.random() * 80);
  }
  try {
    return await fn();
  } finally {
    try {
      if ((await cmd('GET', lockKey)) === token) await cmd('DEL', lockKey);
    } catch {
      // läuft nach ttlMs von selbst ab
    }
  }
}
