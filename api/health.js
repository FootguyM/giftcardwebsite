import { tx, cmd } from '../lib/redis.js';
import { handler, send } from '../lib/http.js';
import { withLock } from '../lib/lock.js';

// Kurzer Selbsttest: Datenbank, Transaktion und Sperre funktionieren (keine Daten von Kunden)
export default handler(['GET'], async (req, res) => {
  const now = String(Date.now());
  const out = await withLock('health', () => tx([['SET', 'health:tx', now, 'EX', 60], ['GET', 'health:tx']]));
  const ok = out[1] === now && (await cmd('GET', 'lk:health')) === null;
  send(res, ok ? 200 : 500, { ok, tx: out[1] === now });
});
