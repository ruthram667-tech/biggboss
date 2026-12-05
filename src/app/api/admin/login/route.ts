import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, checkCredentials, cookieOptions, createToken } from '@/lib/adminAuth';

// Simple in-memory brute-force guard (per server instance).
const attempts = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const rec = attempts.get(ip);
  if (rec && Date.now() - rec.t < 15 * 60_000 && rec.n >= 5) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const ok = checkCredentials(String(body.email ?? ''), String(body.password ?? ''));
  if (!ok) {
    attempts.set(ip, { n: (rec && Date.now() - rec.t < 15 * 60_000 ? rec.n : 0) + 1, t: Date.now() });
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, createToken(), cookieOptions);
  return res;
}
