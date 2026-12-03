import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import CarDetailClient from '@/components/CarDetailClient';

// Always render from the database (no stale build-time data).
export const dynamic = 'force-dynamic';

export default async function CarDetailPage({ params }: { params: { id: string } }) {
  const car = await db.getCarById(params.id);

  if (!car) {
    notFound();
  }

  return <CarDetailClient car={car} />;
}
