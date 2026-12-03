import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Review } from '@/types';

export async function GET() {
  try {
    const reviews = await db.getReviews();
    return NextResponse.json({ reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userName, rating, comment, hotelId } = await req.json();

    if (!userName || !rating || !comment) {
      return NextResponse.json({ error: 'Please provide your name, rating, and review text.' }, { status: 400 });
    }

    const newReview: Review = {
      id: `rev-${randomUUID()}`,
      userName: String(userName).trim().slice(0, 100),
      userRole: 'Verified Traveler',
      rating: Math.min(5, Math.max(1, Number(rating))),
      comment: String(comment).trim().slice(0, 2000),
      hotelId: hotelId || undefined,
      createdAt: new Date().toISOString().split('T')[0]
    };

    const saved = await db.createReview(newReview);
    return NextResponse.json({ message: 'Review submitted successfully!', review: saved }, { status: 201 });
  } catch (error) {
    console.error('Error submitting review:', error);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
