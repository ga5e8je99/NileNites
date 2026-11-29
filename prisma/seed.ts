import { PrismaClient } from '@prisma/client';
import { initialHotels, initialCars, initialTours, initialReviews, initialUsers } from '../lib/seedData';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding PostgreSQL database: nilenites_db ...');

  // 1. Seed Users
  for (const u of initialUsers) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {
        name: u.name,
        role: u.role,
        password: u.password!,
      },
      create: {
        id: u.id,
        name: u.name,
        email: u.email,
        password: u.password!,
        role: u.role,
        createdAt: new Date(u.createdAt),
      },
    });
  }
  console.log('✔ Users seeded.');

  // 2. Seed Hotels & Rooms
  for (const h of initialHotels) {
    await prisma.hotel.upsert({
      where: { id: h.id },
      update: {
        name: h.name,
        location: h.location,
        city: h.city,
        address: h.address,
        rating: h.rating,
        ratingValue: h.ratingValue,
        reviewCount: h.reviewCount,
        image: h.image,
        galleryImages: h.galleryImages || [],
        description: h.description,
        priceFrom: h.priceFrom,
        amenities: h.amenities || [],
      },
      create: {
        id: h.id,
        name: h.name,
        location: h.location,
        city: h.city,
        address: h.address,
        rating: h.rating,
        ratingValue: h.ratingValue,
        reviewCount: h.reviewCount,
        image: h.image,
        galleryImages: h.galleryImages || [],
        description: h.description,
        priceFrom: h.priceFrom,
        amenities: h.amenities || [],
      },
    });

    for (const r of h.rooms) {
      await prisma.room.upsert({
        where: { id: r.id },
        update: {
          name: r.name,
          bedSize: r.bedSize,
          maxPeople: String(r.maxPeople),
          price: r.price,
          options: r.options,
          image: r.image,
          available: r.available,
          hotelId: h.id,
        },
        create: {
          id: r.id,
          name: r.name,
          bedSize: r.bedSize,
          maxPeople: String(r.maxPeople),
          price: r.price,
          options: r.options,
          image: r.image,
          available: r.available,
          hotelId: h.id,
        },
      });
    }
  }
  console.log('✔ Hotels & Rooms seeded.');

  // 3. Seed Cars & Models
  for (const c of initialCars) {
    await prisma.car.upsert({
      where: { id: c.id },
      update: {
        name: c.name,
        location: c.location,
        rating: c.rating,
        ratingValue: c.ratingValue,
        availability: c.availability,
        image: c.image,
        description: c.description,
        type: c.type,
      },
      create: {
        id: c.id,
        name: c.name,
        location: c.location,
        rating: c.rating,
        ratingValue: c.ratingValue,
        availability: c.availability,
        image: c.image,
        description: c.description,
        type: c.type,
      },
    });

    for (const m of c.models) {
      await prisma.carModel.upsert({
        where: { id: m.id },
        update: {
          type: m.type,
          maxPeople: m.maxPeople,
          price: m.price,
          features: m.features,
          image: m.image,
          carId: c.id,
        },
        create: {
          id: m.id,
          type: m.type,
          maxPeople: m.maxPeople,
          price: m.price,
          features: m.features,
          image: m.image,
          carId: c.id,
        },
      });
    }
  }
  console.log('✔ Cars & Models seeded.');

  // 4. Seed Tours & Packages
  for (const t of initialTours) {
    await prisma.tour.upsert({
      where: { id: t.id },
      update: {
        name: t.name,
        location: t.location,
        city: t.city,
        rating: t.rating,
        ratingValue: t.ratingValue,
        spotsAvailable: t.spotsAvailable,
        image: t.image,
        description: t.description,
      },
      create: {
        id: t.id,
        name: t.name,
        location: t.location,
        city: t.city,
        rating: t.rating,
        ratingValue: t.ratingValue,
        spotsAvailable: t.spotsAvailable,
        image: t.image,
        description: t.description,
      },
    });

    for (const p of t.packages) {
      await prisma.tourPackage.upsert({
        where: { id: p.id },
        update: {
          type: p.type,
          duration: p.duration,
          price: p.price,
          highlights: p.highlights,
          image: p.image,
          tourId: t.id,
        },
        create: {
          id: p.id,
          type: p.type,
          duration: p.duration,
          price: p.price,
          highlights: p.highlights,
          image: p.image,
          tourId: t.id,
        },
      });
    }
  }
  console.log('✔ Tours & Packages seeded.');

  // 5. Seed Reviews
  for (const rev of initialReviews) {
    await prisma.review.upsert({
      where: { id: rev.id },
      update: {
        userName: rev.userName,
        userRole: rev.userRole,
        rating: rev.rating,
        comment: rev.comment,
        createdAt: new Date(rev.createdAt),
      },
      create: {
        id: rev.id,
        userName: rev.userName,
        userRole: rev.userRole,
        rating: rev.rating,
        comment: rev.comment,
        createdAt: new Date(rev.createdAt),
      },
    });
  }
  console.log('✔ Reviews seeded.');

  // 6. Sample Initial Booking
  await prisma.booking.upsert({
    where: { id: 'booking-seed-1' },
    update: {},
    create: {
      id: 'booking-seed-1',
      userId: 'user-1',
      userName: 'Ahmed Gamal',
      userEmail: 'user@example.com',
      userPhone: '+20 100 123 4567',
      type: 'hotel',
      itemId: 'cairo-pyramids-view',
      itemName: 'Hotel Pyramids View',
      itemImage: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/05/11/dc/tolip-golden-plaza-hotel.jpg?w=1200&h=-1&s=1',
      itemLocation: 'Giza, Cairo',
      details: {
        roomName: 'Deluxe King Room - Pyramid View',
        startDate: '2026-12-05',
        endDate: '2026-12-08',
        nights: 3,
        guests: 2,
      },
      totalPrice: 360,
      status: 'confirmed',
      paymentMethod: 'credit_card',
      paymentStatus: 'paid',
      createdAt: new Date(),
    },
  });
  console.log('✔ Initial sample booking seeded.');

  console.log('PostgreSQL Database seeding completed successfully! ✨');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
