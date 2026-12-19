// Benutzerkonten: E-Mail + Passwort, Sitzung per HttpOnly-Cookie.
import { createHash, randomBytes, scrypt as _scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { cmd } from './redis.js';
import { fail } from './http.js';

const scrypt = promisify(_scrypt);
const COOKIE = 'wk_session';
const SESSION_DAYS = 30;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const key = await scrypt(String(password), salt, 64, { N: 16384, r: 8, p: 1 });
  return { salt, hash: key.toString('hex') };
}

export async function checkPassword(password, user) {
  const { hash } = await hashPassword(password, user.salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(user.pwHash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function validatePassword(pw) {
  if (typeof pw !== 'string' || pw.length < 8 || pw.length > 200) throw fail(400, 'password');
}

// ---- Benutzer ----
export async function getUserByEmail(email) {
  const id = await cmd('GET', `email:${String(email).toLowerCase()}`);
  return id ? getUser(id) : null;
}

export async function getUser(id) {
  const raw = await cmd('GET', `user:${id}`);
  return raw ? JSON.parse(raw) : null;
}

export async function saveUser(user) {
  await cmd('SET', `user:${user.id}`, JSON.stringify(user));
}

export const publicUser = (u) => (u ? { id: u.id, name: u.name, email: u.email, walletId: u.walletId, createdAt: u.createdAt } : null);

// ---- Sitzungen ----
const tokenKey = (token) => `sess:${createHash('sha256').update(token).digest('hex')}`;

function readCookie(req, name) {
  const raw = String(req.headers.cookie || '');
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return '';
}

function cookieHeader(value, maxAge, req) {
  const secure = String(req.headers['x-forwarded-proto'] || '').includes('https') || process.env.VERCEL ? '; Secure' : '';
  return `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export async function startSession(res, req, userId) {
  const token = randomBytes(32).toString('base64url');
  await cmd('SET', tokenKey(token), userId, 'EX', SESSION_DAYS * 86400);
  res.setHeader('Set-Cookie', cookieHeader(token, SESSION_DAYS * 86400, req));
}

export async function endSession(res, req) {
  const token = readCookie(req, COOKIE);
  if (token) await cmd('DEL', tokenKey(token));
  res.setHeader('Set-Cookie', cookieHeader('', 0, req));
}

// Angemeldeten Benutzer lesen (oder null)
export async function currentUser(req) {
  const token = readCookie(req, COOKIE);
  if (!token) return null;
  const id = await cmd('GET', tokenKey(token));
  return id ? getUser(id) : null;
}

// ---- Zugriff auf ein Guthabenkonto ----
// Konten, die einem Benutzer gehören, sind nur für diesen (oder den Admin) sichtbar.
export async function walletOwner(walletId) {
  return (await cmd('GET', `wowner:${walletId}`)) || null;
}

export async function assertWalletAccess(req, walletId, { isAdmin = false } = {}) {
  const owner = await walletOwner(walletId);
  if (!owner || isAdmin) return { owner };
  const user = await currentUser(req);
  if (!user) throw fail(401, 'login');
  if (user.id !== owner) throw fail(403, 'forbidden');
  return { owner, user };
}
