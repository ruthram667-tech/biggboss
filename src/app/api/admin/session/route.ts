import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifyToken } from '@/lib/adminAuth';

export async function GET() {
  const jar = await cookies();
  return NextResponse.json({ isAdmin: verifyToken(jar.get(ADMIN_COOKIE)?.value) });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
