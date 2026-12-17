import { SignJWT, jwtVerify } from 'jose';
import { timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { sanityWriteClient } from '@/lib/sanity';

export const COOKIE_NAME = 'admin_session';
export const ADMIN_CREDENTIALS_ID = 'adminCredentials';

function constantTimeEqual(a, b) {
  const left = Buffer.from(String(a || ''));
  const right = Buffer.from(String(b || ''));
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function getAdminCredentials() {
  return sanityWriteClient.fetch('*[_id == $id][0]{email, passwordHash}', { id: ADMIN_CREDENTIALS_ID });
}

export async function authenticateAdmin(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const storedCredentials = await getAdminCredentials();

  if (storedCredentials?.email && storedCredentials?.passwordHash) {
    return constantTimeEqual(normalizedEmail, String(storedCredentials.email).trim().toLowerCase())
      && bcrypt.compare(String(password || ''), storedCredentials.passwordHash);
  }

  const matchesBootstrap = constantTimeEqual(normalizedEmail, String(process.env.ADMIN_EMAIL || '').trim().toLowerCase())
    && constantTimeEqual(password, process.env.ADMIN_PASSWORD);
  if (!matchesBootstrap || !process.env.ADMIN_PASSWORD || !process.env.SANITY_API_WRITE_TOKEN) return false;

  const passwordHash = await bcrypt.hash(String(password), 12);
  await sanityWriteClient.createIfNotExists({
    _id: ADMIN_CREDENTIALS_ID,
    _type: 'adminCredentials',
    email: normalizedEmail,
    passwordHash,
  });

  const credentials = await getAdminCredentials();
  return Boolean(credentials?.passwordHash)
    && constantTimeEqual(normalizedEmail, credentials.email)
    && bcrypt.compare(String(password), credentials.passwordHash);
}

export async function createSession(email) {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  return new SignJWT({ email, role: 'admin' }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('8h').sign(secret);
}

export async function verifySession(token) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch { return null; }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  return verifySession(cookieStore.get(COOKIE_NAME)?.value);
}
