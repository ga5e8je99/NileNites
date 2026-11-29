import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const booking = await db.getBookingById(params.id);
    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
    return NextResponse.json({ booking });
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ error: 'Failed to fetch booking' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { status } = await req.json();

    if (!['confirmed', 'pending', 'cancelled'].includes(status)) {
      return NextResponse.json({ error: 'Invalid booking status.' }, { status: 400 });
    }

    const booking = await db.getBookingById(params.id);
    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    // Role-based permissions check:
    // Only administrators can confirm or set reservations to pending
    if (status !== 'cancelled' && user.role !== 'admin') {
      return NextResponse.json({ error: 'Only administrators can confirm reservations' }, { status: 403 });
    }

    // Regular users can only cancel their own booking
    if (status === 'cancelled' && user.role !== 'admin') {
      if (booking.userId && booking.userId !== user.id) {
        return NextResponse.json({ error: 'You are not authorized to cancel this booking' }, { status: 403 });
      }
    }

    const updated = await db.updateBookingStatus(params.id, status);
    if (!updated) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Booking status updated', booking: updated });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
  }
}
