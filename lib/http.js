import { createHash, randomInt, timingSafeEqual } from 'node:crypto';
import { cmd, storeReady } from './redis.js';

export function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

export async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 100_000) break;
    chunks.push(c);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

export function query(req) {
  if (req.query) return req.query;
  return Object.fromEntries(new URL(req.url, 'http://x').searchParams);
}

export function clientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  return (xf ? String(xf).split(',')[0] : req.socket?.remoteAddress || 'unknown').trim();
}

// Wrapper: Methode prüfen, Speicher prüfen, Fehler abfangen
export function handler(methods, fn) {
  return async (req, res) => {
    if (!methods.includes(req.method)) return send(res, 405, { error: 'method' });
    if (!storeReady()) return send(res, 500, { error: 'storage' });
    try {
      await fn(req, res);
    } catch (e) {
      if (e && e.status) return send(res, e.status, { error: e.code });
      console.error(e);
      send(res, 500, { error: 'server' });
    }
  };
}

export function fail(status, code) {
  const e = new Error(code);
  e.status = status;
  e.code = code;
  return e;
}

// Max. 30 Versuche pro IP und Stunde (Schutz gegen Durchprobieren)
const rlKey = (req, scope) => `rl:${scope}:${clientIp(req)}:${Math.floor(Date.now() / 3_600_000)}`;
export async function rateLimit(req, limit = 30, scope = 'all') {
  const key = rlKey(req, scope);
  const n = await cmd('INCR', key);
  if (n === 1) await cmd('EXPIRE', key, 3600);
  if (n > limit) throw fail(429, 'rate_limited');
}
// Nur prüfen (ohne zu zählen) – gezählt wird erst bei einem Fehlversuch
export async function rateCheck(req, limit = 30, scope = 'code') {
  const n = Number((await cmd('GET', rlKey(req, scope))) || 0);
  if (n >= limit) throw fail(429, 'rate_limited');
}
export async function rateBump(req, scope = 'code') {
  const key = rlKey(req, scope);
  const n = await cmd('INCR', key);
  if (n === 1) await cmd('EXPIRE', key, 3600);
}

// ---------- Codes ----------
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ohne 0/O/1/I

export function generateCode() {
  let s = '';
  for (let i = 0; i < 12; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

export function normalizeCode(input) {
  const s = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (s.length !== 12) return null;
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

// ---------- Admin ----------
export function requireAdmin(req) {
  let secret = process.env.ADMIN_SECRET || '';
  if (!secret && process.env.LOCAL_DEV === '1') secret = 'dev-secret';
  if (secret.length < 8) throw fail(500, 'admin_not_configured');
  const auth = String(req.headers.authorization || '');
  const given = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(secret).digest();
  if (!timingSafeEqual(a, b)) throw fail(401, 'unauthorized');
}

export function baseUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || (String(host).startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

export function str(v, max) {
  return String(v ?? '').trim().slice(0, max);
}

export function isAdmin(req) {
  try {
    requireAdmin(req);
    return true;
  } catch {
    return false;
  }
}
