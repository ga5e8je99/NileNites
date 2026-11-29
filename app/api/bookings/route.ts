import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';
import { Booking } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    const { searchParams } = new URL(req.url);
    const requestedUserId = searchParams.get('userId');

    // If admin, can see all bookings or filter
    if (user?.role === 'admin') {
      const bookings = await db.getBookings(requestedUserId || undefined);
      return NextResponse.json({ bookings });
    }

    // Normal user sees their own
    if (user) {
      const bookings = await db.getBookings(user.id);
      return NextResponse.json({ bookings });
    }

    if (requestedUserId) {
      const bookings = await db.getBookings(requestedUserId);
      return NextResponse.json({ bookings });
    }

    return NextResponse.json({ bookings: [] });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    const body = await req.json();

    const {
      type,
      itemId,
      itemName,
      itemImage,
      itemLocation,
      details,
      totalPrice,
      paymentMethod,
      userName,
      userEmail,
      userPhone
    } = body;

    if (!type || !itemId || !itemName || !totalPrice) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    const bookingId = `NN-BK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking: Booking = {
      id: bookingId,
      userId: user?.id || (userEmail ? `guest-${userEmail.replace(/[^a-zA-Z0-9]/g, '')}` : 'guest-user'),
      userName: userName || user?.name || 'Valued Guest',
      userEmail: userEmail || user?.email || '',
      userPhone: userPhone || '',
      type,
      itemId,
      itemName,
      itemImage: itemImage || '/img/Icon.png',
      itemLocation: itemLocation || 'Egypt',
      details: details || {},
      totalPrice: Number(totalPrice),
      status: 'confirmed',
      paymentMethod: paymentMethod || 'credit_card',
      paymentStatus: paymentMethod === 'cash_on_arrival' ? 'pending' : 'paid',
      createdAt: new Date().toISOString()
    };

    const saved = await db.createBooking(newBooking);

    return NextResponse.json({
      message: 'Booking confirmed successfully!',
      booking: saved
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}
