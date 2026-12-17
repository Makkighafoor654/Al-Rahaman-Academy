import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { sanityWriteClient } from '@/lib/sanity';
import { ADMIN_CREDENTIALS_ID } from '@/lib/auth';

export async function GET() {
  const [settings, credentials] = await Promise.all([
    sanityWriteClient.fetch('*[_type == "siteSettings"][0]'),
    sanityWriteClient.fetch('*[_id == $id][0]{email}', { id: ADMIN_CREDENTIALS_ID }),
  ]);
  return NextResponse.json({
    siteSettings: settings || {},
    adminEmail: credentials?.email || process.env.ADMIN_EMAIL || '',
  });
}

export async function PUT(request) {
  const body = await request.json();
  const email = String(body.adminEmail || '').trim().toLowerCase();
  const password = String(body.newPassword || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid admin email address' }, { status: 400 });
  }
  if (password && password.length < 12) {
    return NextResponse.json({ error: 'New password must be at least 12 characters' }, { status: 400 });
  }

  const settingsId = await sanityWriteClient.fetch('*[_type == "siteSettings"][0]._id');
  const settingsData = {
    announcement: String(body.announcement || ''),
    azadPhone: String(body.azadPhone || ''),
    muzammalPhone: String(body.muzammalPhone || ''),
    classStartText: String(body.classStartText || ''),
  };
  const credentials = await sanityWriteClient.fetch('*[_id == $id][0]{_id, passwordHash}', { id: ADMIN_CREDENTIALS_ID });
  if (!credentials && !process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Admin credentials have not been initialized' }, { status: 409 });
  }

  const passwordHash = password
    ? await bcrypt.hash(password, 12)
    : credentials?.passwordHash || await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  const credentialDocument = {
    _id: ADMIN_CREDENTIALS_ID,
    _type: 'adminCredentials',
    email,
    passwordHash,
  };

  const [, updatedCredentials] = await Promise.all([
    settingsId
      ? sanityWriteClient.patch(settingsId).set(settingsData).commit()
      : sanityWriteClient.create({ _type: 'siteSettings', ...settingsData }),
    credentials
      ? sanityWriteClient.patch(credentials._id).set({ email, passwordHash }).commit()
      : sanityWriteClient.createIfNotExists(credentialDocument),
  ]);

  return NextResponse.json({ ok: true, adminEmail: updatedCredentials.email });
}
