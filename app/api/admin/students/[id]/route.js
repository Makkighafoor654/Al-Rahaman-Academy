import { NextResponse } from 'next/server';
import { sanityWriteClient } from '@/lib/sanity';

export async function GET(_request, { params }) {
  const student = await sanityWriteClient.fetch('*[_type == "student" && _id == $id][0]', { id: params.id });
  if (!student) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(student);
}

export async function PATCH(request, { params }) {
  const body = await request.json();
  const patch = sanityWriteClient.patch(params.id);
  if (body.status) patch.set({ status: body.status });
  if (typeof body.adminNotes === 'string') patch.set({ adminNotes: body.adminNotes });
  const student = await patch.commit();
  return NextResponse.json(student);
}

export async function DELETE(_request, { params }) {
  await sanityWriteClient.delete(params.id);
  return NextResponse.json({ ok: true });
}
