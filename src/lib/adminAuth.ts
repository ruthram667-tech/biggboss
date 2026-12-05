// Server-only admin auth helpers (never import from client components).
import { createHmac, timingSafeEqual } from 'crypto';

export const ADMIN_COOKIE = 'bb_admin';
const MAX_AGE_SEC = 60 * 60 * 12; // 12 hours

const secret = () => process.env.ADMIN_SECRET || '';

export function adminConfigured() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && secret().length >= 16);
}

const safeEq = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkCredentials(email: string, password: string) {
  return (
    adminConfigured() &&
    safeEq(email.trim().toLowerCase(), (process.env.ADMIN_EMAIL || '').toLowerCase()) &&
    safeEq(password, process.env.ADMIN_PASSWORD || '')
  );
}

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

export function createToken() {
  const payload = String(Date.now() + MAX_AGE_SEC * 1000);
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token?: string) {
  if (!token || !adminConfigured()) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig || !safeEq(sig, sign(payload))) return false;
  return Number(payload) > Date.now();
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: MAX_AGE_SEC,
};
