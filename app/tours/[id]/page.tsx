import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import TourDetailClient from '@/components/TourDetailClient';

// Always render from the database (no stale build-time data).
export const dynamic = 'force-dynamic';

export default async function TourDetailPage({ params }: { params: { id: string } }) {
  const tour = await db.getTourById(params.id);

  if (!tour) {
    notFound();
  }

  return <TourDetailClient tour={tour} />;
}
