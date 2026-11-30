import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if ('error' in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    return NextResponse.json({ items: await db.getCars() });
  } catch (error) {
    console.error('Admin cars list error:', error);
    return NextResponse.json({ error: 'Failed to load cars' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if ('error' in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    const body = await req.json();
    if (!body?.name || !String(body.name).trim()) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
    }
    const { id: _ignored, ...rest } = body;
    const item = await db.saveCar({ ...rest, name: String(body.name).trim() });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Admin cars create error:', error);
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
