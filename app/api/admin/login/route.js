import { NextResponse } from 'next/server';
import { authenticateAdmin, createSession, COOKIE_NAME } from '@/lib/auth';

const attempts = new Map();

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((time) => now - time < 15 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: 'Invalid email or password' }, { status: 429 });
  const body = await request.json();
  try {
    if (!await authenticateAdmin(body.email, body.password)) {
      attempts.set(ip, [...recent, now]);
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }
    const email = String(body.email).trim().toLowerCase();
    const token = await createSession(email);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 8 * 60 * 60 });
    return response;
  } catch (error) {
    console.error('Admin login failed:', error);
    return NextResponse.json({ error: 'Unable to sign in right now' }, { status: 503 });
  }
}
