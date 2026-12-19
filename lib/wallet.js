import { randomBytes } from 'node:crypto';
import { cmd, pipeline } from './redis.js';
import { fail } from './http.js';

// Guthaben werden in Cent gespeichert (ganze Zahlen, keine Rundungsfehler)
export const ID_RE = /^[a-f0-9]{32}$/;
export const newId = () => randomBytes(16).toString('hex');
export const toCents = (v) => Math.round(Number(v) * 100);

// Neue Konten müssen vom Admin freigegeben werden, bevor ausgezahlt werden kann.
// Ältere Konten (ohne das Feld) gelten als freigegeben.
export const isVerified = (w) => w?.verified !== false;

export async function loadWallet(id) {
  if (!ID_RE.test(String(id || ''))) throw fail(404, 'nowallet');
  const raw = await cmd('GET', `wallet:${id}`);
  if (!raw) throw fail(404, 'nowallet');
  return JSON.parse(raw);
}

export async function walletExists(id) {
  if (!ID_RE.test(String(id || ''))) return false;
  return Boolean(await cmd('GET', `wallet:${id}`));
}

export function createWalletCmds(id) {
  return [
    ['SET', `wallet:${id}`, JSON.stringify({ id, createdAt: Date.now(), verified: false }), 'NX'],
    ['SET', `wbal:${id}`, 0, 'NX'],
    ['LPUSH', 'wallets', id],
  ];
}

export function logCmd(id, event) {
  return ['LPUSH', `wlog:${id}`, JSON.stringify({ ...event, at: Date.now() })];
}

export async function balance(id) {
  return Number((await cmd('GET', `wbal:${id}`)) || 0);
}

export { pipeline };
