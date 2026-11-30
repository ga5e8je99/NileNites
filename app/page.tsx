import React from 'react';
import { db } from '@/lib/db';
import HomeClientView from '@/components/HomeClientView';

// Always render from the database (no stale build-time data).
export const dynamic = 'force-dynamic';



export default async function HomePage() {
  const hotels = (await db.getHotels()).slice(0, 6);
  const cars = (await db.getCars()).slice(0, 4);
  const tours = (await db.getTours()).slice(0, 3);
  const reviews = await db.getReviews();

  return (
    <HomeClientView
      hotels={hotels}
      cars={cars}
      tours={tours}
      reviews={reviews}
    />
  );
}
