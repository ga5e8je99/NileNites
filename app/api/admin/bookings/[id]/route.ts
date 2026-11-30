import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { sendBookingStatus } from '@/lib/mail';
import { BookingStatus, PaymentStatus } from '@/types';

export const dynamic = 'force-dynamic';

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'cancelled'];
const PAY_STATUSES: PaymentStatus[] = ['pending', 'paid', 'failed'];

// Full booking including the payment proof image (admin only).
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = requireAdmin(req);
  if ('error' in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    const booking = await db.getBookingById(params.id, true);
    if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    return NextResponse.json({ booking });
  } catch (error) {
    console.error('Admin booking error:', error);
    return NextResponse.json({ error: 'Failed to load booking' }, { status: 500 });
  }
}

// Confirm / cancel a booking and mark its payment as received or not.
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = requireAdmin(req);
  if ('error' in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    const body = await req.json();
    const patch: { status?: BookingStatus; paymentStatus?: PaymentStatus } = {};
    if (body.status !== undefined) {
      if (!STATUSES.includes(body.status)) return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
      patch.status = body.status;
    }
    if (body.paymentStatus !== undefined) {
      if (!PAY_STATUSES.includes(body.paymentStatus)) return NextResponse.json({ error: 'Invalid payment status.' }, { status: 400 });
      patch.paymentStatus = body.paymentStatus;
    }
    if (!patch.status && !patch.paymentStatus) {
      return NextResponse.json({ error: 'Nothing to update.' }, { status: 400 });
    }

    const current = await db.getBookingById(params.id);
    if (!current) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });

    // Confirming a transfer-paid booking means the admin saw the money: mark it paid.
    if (patch.status === 'confirmed' && patch.paymentStatus === undefined && current.paymentMethod !== 'cash_on_arrival') {
      patch.paymentStatus = 'paid';
    }

    const updated = await db.updateBooking(params.id, patch);
    if (!updated) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    if (patch.status && patch.status !== current.status) void sendBookingStatus(updated);
    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error('Admin booking update error:', error);
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
  }
}
