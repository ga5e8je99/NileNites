import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Booking details contain personal data. Only the owner or an admin can read.
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const booking = await db.getBookingById(params.id);
    if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    if (user.role !== 'admin' && booking.userId !== user.id) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
    return NextResponse.json({ booking });
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ error: 'Failed to fetch booking' }, { status: 500 });
  }
}

// Customers can only cancel their own booking. Confirming is done by admins
// in /api/admin/bookings/[id].
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const { status } = await req.json();
    if (status !== 'cancelled') {
      return NextResponse.json({ error: 'Only cancellation is allowed here.' }, { status: 403 });
    }

    const booking = await db.getBookingById(params.id);
    if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    if (user.role !== 'admin' && booking.userId !== user.id) {
      return NextResponse.json({ error: 'You are not authorized to cancel this booking' }, { status: 403 });
    }

    const updated = await db.updateBooking(params.id, { status: 'cancelled' });
    if (!updated) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    return NextResponse.json({ message: 'Booking cancelled', booking: updated });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
  }
}
