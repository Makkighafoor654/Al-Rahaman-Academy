import { NextResponse } from 'next/server';
import { admissionSchema } from '@/lib/validation';
import { sanityWriteClient } from '@/lib/sanity';

const ipHits = new Map();

function getIp(request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request) {
  const ip = getIp(request);
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entries = (ipHits.get(ip) || []).filter((time) => now - time < windowMs);
  if (entries.length >= 5) return NextResponse.json({ error: 'Too many submission attempts. Please try again later.' }, { status: 429 });
  ipHits.set(ip, [...entries, now]);

  const formData = await request.formData();
  if (formData.get('website')) return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
  const raw = {
    studentName: formData.get('studentName'),
    fatherName: formData.get('fatherName'),
    contactNumber: formData.get('contactNumber'),
    whatsappNumber: formData.get('whatsappNumber'),
    address: formData.get('address'),
    education: formData.get('education'),
    educationOther: formData.get('educationOther') || '',
    age: formData.get('age'),
    gender: formData.get('gender'),
    courses: formData.getAll('courses[]'),
    session: formData.get('session'),
    interests: formData.getAll('interests[]'),
    interestOther: formData.get('interestOther') || '',
    declarationAccepted: formData.get('declarationAccepted') === 'true',
    studentSignatureName: formData.get('studentSignatureName'),
    parentSignatureName: formData.get('parentSignatureName'),
    declarationDate: formData.get('declarationDate'),
  };
  const parsed = admissionSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.errors[0]?.message || 'Please check your form' }, { status: 400 });

  try {
    const data = parsed.data;
    const existing = await sanityWriteClient.fetch(`*[_type == "student" && contactNumber == $phone && submittedAt > $cutoff][0]{_id}`, { phone: data.contactNumber, cutoff: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() });
    if (existing) return NextResponse.json({ error: 'An application with this contact number was submitted within the last 24 hours.' }, { status: 409 });

    const year = new Date().getFullYear();
    const count = await sanityWriteClient.fetch(`count(*[_type == "student" && submittedAt >= $start])`, { start: `${year}-01-01T00:00:00Z` });
    const registrationId = `ARE-${year}-${String(count + 1).padStart(4, '0')}`;

    const optionalFields = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined && value !== ''),
    );
    const document = {
      _type: 'student',
      ...optionalFields,
      status: 'new',
      submittedAt: new Date().toISOString(),
      registrationId,
    };
    delete document.website;

    const photo = formData.get('photo');
    if (photo && typeof photo !== 'string' && photo.size > 0) {
      if (photo.size > 2 * 1024 * 1024) return NextResponse.json({ error: 'Photo must be smaller than 2MB' }, { status: 400 });
      const asset = await sanityWriteClient.assets.upload('image', Buffer.from(await photo.arrayBuffer()), { filename: photo.name, contentType: photo.type });
      document.photo = { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
    }

    await sanityWriteClient.create(document);
    return NextResponse.json({ registrationId });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to submit your application. Please try again.' }, { status: 500 });
  }
}
