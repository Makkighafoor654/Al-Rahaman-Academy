import { NextResponse } from 'next/server';
import { sanityWriteClient } from '@/lib/sanity';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const session = searchParams.get('session') || '';
  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const limit = 20;
  const filters = ['_type == "student"'];
  const params = {};
  if (search) { filters.push('(studentName match $search || contactNumber match $search || registrationId match $search)'); params.search = `*${search}*`; }
  if (status) { filters.push('status == $status'); params.status = status; }
  if (session) { filters.push('session == $session'); params.session = session; }
  const query = `*[${filters.join(' && ')}] | order(submittedAt desc)[${(page - 1) * limit}...${page * limit}]`;
  const countQuery = `count(*[${filters.join(' && ')}])`;
  const [students, total] = await Promise.all([sanityWriteClient.fetch(query, params), sanityWriteClient.fetch(countQuery, params)]);
  return NextResponse.json({ students, total, page, pages: Math.ceil(total / limit) });
}
