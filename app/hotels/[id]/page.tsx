import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import HotelDetailClient from '@/components/HotelDetailClient';

// Always render from the database (no stale build-time data).
export const dynamic = 'force-dynamic';

export default async function HotelDetailPage({ params }: { params: { id: string } }) {
  const hotel = await db.getHotelById(params.id);

  if (!hotel) {
    notFound();
  }

  return <HotelDetailClient hotel={hotel} />;
}
