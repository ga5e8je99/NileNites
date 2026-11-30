import { NextRequest, NextResponse } from 'next/server';
import { randomInt } from 'crypto';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';
import { priceHotel, priceCar, priceTour } from '@/lib/pricing';
import { sendBookingReceived } from '@/lib/mail';
import { Booking, PaymentMethod } from '@/types';

export const dynamic = 'force-dynamic';

const METHODS: PaymentMethod[] = ['instapay', 'vodafone_cash', 'cash_on_arrival'];
const MAX_PROOF_CHARS = 1_500_000; // about 1 MB image as a data URL

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return NextResponse.json({ bookings: [] });

    const { searchParams } = new URL(req.url);
    const requestedUserId = searchParams.get('userId');

    // Admin can see all bookings or filter. Everyone else sees only their own.
    if (user.role === 'admin') {
      return NextResponse.json({ bookings: await db.getBookings(requestedUserId || undefined) });
    }
    return NextResponse.json({ bookings: await db.getBookings(user.id) });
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
      type, itemId, roomId, carModelId, tourPackageId, startDate, endDate, guests,
      specialRequests, paymentMethod, paymentReference, paymentProof,
      userName, userEmail, userPhone,
    } = body;

    if (!['hotel', 'car', 'tour'].includes(type) || !itemId) {
      return NextResponse.json({ error: 'Missing booking details.' }, { status: 400 });
    }
    if (!METHODS.includes(paymentMethod)) {
      return NextResponse.json({ error: 'Choose a payment method.' }, { status: 400 });
    }
    const name = String(userName || user?.name || '').trim();
    const email = String(userEmail || user?.email || '').trim();
    const phone = String(userPhone || '').trim();
    if (!name || !email || !phone) {
      return NextResponse.json({ error: 'Name, email and phone are required.' }, { status: 400 });
    }
    if (!startDate || Number.isNaN(new Date(startDate).getTime())) {
      return NextResponse.json({ error: 'A valid start date is required.' }, { status: 400 });
    }
    if (type !== 'tour' && (!endDate || new Date(endDate) <= new Date(startDate))) {
      return NextResponse.json({ error: 'End date must be after the start date.' }, { status: 400 });
    }
    const guestCount = Math.min(Math.max(parseInt(guests, 10) || 1, 1), 50);

    // Manual payments need a transfer reference or a proof image.
    let reference = '';
    let proof = '';
    if (paymentMethod !== 'cash_on_arrival') {
      reference = String(paymentReference || '').trim().slice(0, 100);
      proof = typeof paymentProof === 'string' ? paymentProof : '';
      if (proof && (!/^data:image\/(png|jpe?g|webp);base64,/.test(proof) || proof.length > MAX_PROOF_CHARS)) {
        return NextResponse.json({ error: 'Proof must be a PNG/JPG/WebP image under 1 MB.' }, { status: 400 });
      }
      if (!reference && !proof) {
        return NextResponse.json({ error: 'Enter the transfer reference number or upload a screenshot.' }, { status: 400 });
      }
    }

    // Look up the item and price it on the server.
    let itemName = '', itemImage = '', itemLocation = '', quote;
    const details: Booking['details'] = { startDate, guests: guestCount, specialRequests: String(specialRequests || '').slice(0, 1000) };

    if (type === 'hotel') {
      const hotel = await db.getHotelById(itemId);
      if (!hotel) return NextResponse.json({ error: 'Hotel not found.' }, { status: 404 });
      quote = priceHotel(hotel, roomId, startDate, endDate);
      if (!quote) return NextResponse.json({ error: 'This room is not available.' }, { status: 409 });
      ({ name: itemName, image: itemImage, location: itemLocation } = hotel);
      details.roomName = quote.unitName; details.nights = quote.units; details.endDate = endDate;
    } else if (type === 'car') {
      const car = await db.getCarById(itemId);
      if (!car) return NextResponse.json({ error: 'Car not found.' }, { status: 404 });
      quote = priceCar(car, carModelId, startDate, endDate);
      if (!quote) return NextResponse.json({ error: 'This car is not available.' }, { status: 409 });
      ({ name: itemName, image: itemImage, location: itemLocation } = car);
      details.carModel = quote.unitName; details.days = quote.units; details.endDate = endDate;
    } else {
      const tour = await db.getTourById(itemId);
      if (!tour) return NextResponse.json({ error: 'Tour not found.' }, { status: 404 });
      quote = priceTour(tour, tourPackageId, guestCount);
      if (!quote) return NextResponse.json({ error: 'This tour is not available.' }, { status: 409 });
      ({ name: itemName, image: itemImage, location: itemLocation } = tour);
      details.tourPackage = quote.unitName;
    }

    const newBooking: Booking = {
      id: `NN-BK-${randomInt(100000, 1000000)}`,
      userId: user?.id || '',
      userName: name,
      userEmail: email,
      userPhone: phone,
      type,
      itemId,
      itemName,
      itemImage,
      itemLocation,
      details,
      totalPrice: quote.total,
      // Nothing is confirmed until the admin checks the payment.
      status: 'pending',
      paymentMethod,
      paymentStatus: 'pending',
      paymentReference: reference || undefined,
      paymentProof: proof || undefined,
      createdAt: new Date().toISOString(),
    };

    const saved = await db.createBooking(newBooking);
    // Never send the proof image back, and never block the response on email.
    const { paymentProof: _omit, ...safe } = saved;
    void sendBookingReceived(saved);

    return NextResponse.json({ message: 'Booking request received.', booking: { ...safe, hasPaymentProof: !!proof } }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}
