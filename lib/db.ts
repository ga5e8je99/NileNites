import { randomUUID } from 'crypto';
import { prisma } from './prisma';
import {
  User, Hotel, Car, Tour, Booking, Review, ContactMessage,
  BookingStatus, PaymentStatus, PaymentMethod,
} from '@/types';

// All data lives in PostgreSQL (DATABASE_URL). There is no file fallback:
// if the database is unreachable the API returns an error instead of
// silently writing data somewhere that gets lost on the next deploy.

// ---------- mappers ----------
const mapUser = (u: any): User => ({
  id: u.id,
  name: u.name,
  email: u.email,
  password: u.password,
  role: u.role as 'user' | 'admin',
  createdAt: u.createdAt.toISOString(),
});

const mapHotel = (h: any): Hotel => ({
  id: h.id,
  name: h.name,
  location: h.location,
  city: h.city,
  address: h.address,
  rating: h.rating,
  ratingValue: h.ratingValue,
  reviewCount: h.reviewCount,
  image: h.image,
  galleryImages: h.galleryImages,
  description: h.description,
  priceFrom: h.priceFrom,
  amenities: h.amenities,
  rooms: (h.rooms || []).map((r: any) => ({
    id: r.id,
    name: r.name,
    bedSize: r.bedSize,
    maxPeople: r.maxPeople,
    price: r.price,
    options: r.options,
    image: r.image,
    available: r.available,
  })),
});

const mapCar = (c: any): Car => ({
  id: c.id,
  name: c.name,
  location: c.location,
  rating: c.rating,
  ratingValue: c.ratingValue,
  availability: c.availability,
  image: c.image,
  description: c.description,
  type: c.type,
  models: (c.models || []).map((m: any) => ({
    id: m.id,
    type: m.type,
    maxPeople: m.maxPeople,
    price: m.price,
    features: m.features,
    image: m.image,
  })),
});

const mapTour = (t: any): Tour => ({
  id: t.id,
  name: t.name,
  location: t.location,
  city: t.city,
  rating: t.rating,
  ratingValue: t.ratingValue,
  spotsAvailable: t.spotsAvailable,
  image: t.image,
  description: t.description,
  packages: (t.packages || []).map((p: any) => ({
    id: p.id,
    type: p.type,
    duration: p.duration,
    price: p.price,
    highlights: p.highlights,
    image: p.image,
  })),
});

// The proof image can be large, so list queries never load it.
const bookingSelect = {
  id: true, userId: true, userName: true, userEmail: true, userPhone: true,
  type: true, itemId: true, itemName: true, itemImage: true, itemLocation: true,
  details: true, totalPrice: true, status: true, paymentMethod: true,
  paymentStatus: true, paymentReference: true, createdAt: true,
};

const mapBooking = (b: any, proof?: string | null): Booking => ({
  id: b.id,
  userId: b.userId || '',
  userName: b.userName,
  userEmail: b.userEmail,
  userPhone: b.userPhone,
  type: b.type as 'hotel' | 'car' | 'tour',
  itemId: b.itemId,
  itemName: b.itemName,
  itemImage: b.itemImage,
  itemLocation: b.itemLocation,
  details: b.details as any,
  totalPrice: b.totalPrice,
  status: b.status as BookingStatus,
  paymentMethod: b.paymentMethod as PaymentMethod,
  paymentStatus: b.paymentStatus as PaymentStatus,
  paymentReference: b.paymentReference || undefined,
  hasPaymentProof: b.hasPaymentProof ?? undefined,
  paymentProof: proof || undefined,
  createdAt: b.createdAt.toISOString(),
});

const newId = (prefix: string) => `${prefix}-${randomUUID().slice(0, 8)}`;

export const db = {
  // ================= USERS =================
  async getUsers(): Promise<User[]> {
    const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    return users.map(mapUser);
  },

  async findUserByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: { email: { equals: email.trim().toLowerCase(), mode: 'insensitive' } },
    });
    return user ? mapUser(user) : null;
  },

  async findUserById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });
    return user ? mapUser(user) : null;
  },

  async createUser(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email.toLowerCase(),
        password: user.password || '',
        role: user.role,
      },
    });
    return mapUser(created);
  },

  // ================= HOTELS =================
  async getHotels(filters?: { query?: string; city?: string; minPrice?: number; maxPrice?: number; rating?: number }): Promise<Hotel[]> {
    const where: any = {};
    const and: any[] = [];
    if (filters?.city && filters.city !== 'All') {
      and.push({
        OR: [
          { city: { contains: filters.city, mode: 'insensitive' } },
          { location: { contains: filters.city, mode: 'insensitive' } },
        ],
      });
    }
    if (filters?.minPrice !== undefined) where.priceFrom = { ...where.priceFrom, gte: filters.minPrice };
    if (filters?.maxPrice !== undefined) where.priceFrom = { ...where.priceFrom, lte: filters.maxPrice };
    if (filters?.rating !== undefined && filters.rating > 0) where.ratingValue = { gte: filters.rating };
    if (filters?.query) {
      const q = filters.query;
      and.push({
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { location: { contains: q, mode: 'insensitive' } },
          { city: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
        ],
      });
    }
    if (and.length) where.AND = and;

    const hotels = await prisma.hotel.findMany({
      where,
      include: { rooms: true },
      orderBy: { ratingValue: 'desc' },
    });
    return hotels.map(mapHotel);
  },

  async getHotelById(id: string): Promise<Hotel | null> {
    const hotel = await prisma.hotel.findUnique({ where: { id }, include: { rooms: true } });
    return hotel ? mapHotel(hotel) : null;
  },

  async saveHotel(input: Partial<Hotel> & { name: string }): Promise<Hotel> {
    const id = input.id || newId('hotel');
    const rooms = (input.rooms || []).map((r) => ({
      id: r.id || newId('room'),
      name: r.name,
      bedSize: r.bedSize || '',
      maxPeople: String(r.maxPeople ?? ''),
      price: Number(r.price) || 0,
      options: r.options || [],
      image: r.image || '',
      available: r.available !== false,
    }));
    const prices = rooms.filter((r) => r.available).map((r) => r.price);
    const data = {
      name: input.name,
      location: input.location || '',
      city: input.city || '',
      address: input.address || '',
      rating: input.rating || '',
      ratingValue: Number(input.ratingValue) || 0,
      reviewCount: Number(input.reviewCount) || 0,
      image: input.image || '',
      galleryImages: input.galleryImages || [],
      description: input.description || '',
      priceFrom: prices.length ? Math.min(...prices) : Number(input.priceFrom) || 0,
      amenities: input.amenities || [],
    };
    const saved = await prisma.$transaction(async (tx) => {
      await tx.hotel.upsert({ where: { id }, create: { id, ...data }, update: data });
      await tx.room.deleteMany({ where: { hotelId: id } });
      if (rooms.length) await tx.room.createMany({ data: rooms.map((r) => ({ ...r, hotelId: id })) });
      return tx.hotel.findUniqueOrThrow({ where: { id }, include: { rooms: true } });
    });
    return mapHotel(saved);
  },

  async deleteHotel(id: string): Promise<void> {
    await prisma.hotel.delete({ where: { id } });
  },

  // ================= CARS =================
  async getCars(filters?: { query?: string; type?: string }): Promise<Car[]> {
    const where: any = {};
    const and: any[] = [];
    if (filters?.type && filters.type !== 'All') {
      where.type = { contains: filters.type, mode: 'insensitive' };
    }
    if (filters?.query) {
      and.push({
        OR: [
          { name: { contains: filters.query, mode: 'insensitive' } },
          { location: { contains: filters.query, mode: 'insensitive' } },
          { type: { contains: filters.query, mode: 'insensitive' } },
        ],
      });
    }
    if (and.length) where.AND = and;
    const cars = await prisma.car.findMany({ where, include: { models: true } });
    return cars.map(mapCar);
  },

  async getCarById(id: string): Promise<Car | null> {
    const car = await prisma.car.findUnique({ where: { id }, include: { models: true } });
    return car ? mapCar(car) : null;
  },

  async saveCar(input: Partial<Car> & { name: string }): Promise<Car> {
    const id = input.id || newId('car');
    const models = (input.models || []).map((m) => ({
      id: m.id || newId('model'),
      type: m.type,
      maxPeople: Number(m.maxPeople) || 0,
      price: Number(m.price) || 0,
      features: m.features || '',
      image: m.image || '',
    }));
    const data = {
      name: input.name,
      location: input.location || '',
      rating: input.rating || '',
      ratingValue: Number(input.ratingValue) || 0,
      availability: Number(input.availability) || 0,
      image: input.image || '',
      description: input.description || '',
      type: input.type || '',
    };
    const saved = await prisma.$transaction(async (tx) => {
      await tx.car.upsert({ where: { id }, create: { id, ...data }, update: data });
      await tx.carModel.deleteMany({ where: { carId: id } });
      if (models.length) await tx.carModel.createMany({ data: models.map((m) => ({ ...m, carId: id })) });
      return tx.car.findUniqueOrThrow({ where: { id }, include: { models: true } });
    });
    return mapCar(saved);
  },

  async deleteCar(id: string): Promise<void> {
    await prisma.car.delete({ where: { id } });
  },

  // ================= TOURS =================
  async getTours(filters?: { query?: string; city?: string }): Promise<Tour[]> {
    const where: any = {};
    const and: any[] = [];
    if (filters?.city && filters.city !== 'All') {
      and.push({
        OR: [
          { city: { contains: filters.city, mode: 'insensitive' } },
          { location: { contains: filters.city, mode: 'insensitive' } },
        ],
      });
    }
    if (filters?.query) {
      and.push({
        OR: [
          { name: { contains: filters.query, mode: 'insensitive' } },
          { location: { contains: filters.query, mode: 'insensitive' } },
          { description: { contains: filters.query, mode: 'insensitive' } },
        ],
      });
    }
    if (and.length) where.AND = and;
    const tours = await prisma.tour.findMany({
      where,
      include: { packages: true },
      orderBy: { ratingValue: 'desc' },
    });
    return tours.map(mapTour);
  },

  async getTourById(id: string): Promise<Tour | null> {
    const tour = await prisma.tour.findUnique({ where: { id }, include: { packages: true } });
    return tour ? mapTour(tour) : null;
  },

  async saveTour(input: Partial<Tour> & { name: string }): Promise<Tour> {
    const id = input.id || newId('tour');
    const packages = (input.packages || []).map((p) => ({
      id: p.id || newId('pkg'),
      type: p.type,
      duration: p.duration || '',
      price: Number(p.price) || 0,
      highlights: p.highlights || '',
      image: p.image || '',
    }));
    const data = {
      name: input.name,
      location: input.location || '',
      city: input.city || '',
      rating: input.rating || '',
      ratingValue: Number(input.ratingValue) || 0,
      spotsAvailable: Number(input.spotsAvailable) || 0,
      image: input.image || '',
      description: input.description || '',
    };
    const saved = await prisma.$transaction(async (tx) => {
      await tx.tour.upsert({ where: { id }, create: { id, ...data }, update: data });
      await tx.tourPackage.deleteMany({ where: { tourId: id } });
      if (packages.length) await tx.tourPackage.createMany({ data: packages.map((p) => ({ ...p, tourId: id })) });
      return tx.tour.findUniqueOrThrow({ where: { id }, include: { packages: true } });
    });
    return mapTour(saved);
  },

  async deleteTour(id: string): Promise<void> {
    await prisma.tour.delete({ where: { id } });
  },

  // ================= BOOKINGS =================
  async getBookings(userId?: string): Promise<Booking[]> {
    const rows = await prisma.booking.findMany({
      where: userId ? { userId } : {},
      select: bookingSelect,
      orderBy: { createdAt: 'desc' },
    });
    // Tell the UI whether a proof exists without loading the image itself.
    const withProof = await prisma.booking.findMany({
      where: { ...(userId ? { userId } : {}), paymentProof: { not: null } },
      select: { id: true },
    });
    const proofIds = new Set(withProof.map((b) => b.id));
    return rows.map((b: any) => mapBooking({ ...b, hasPaymentProof: proofIds.has(b.id) }));
  },

  async getBookingById(id: string, withProof = false): Promise<Booking | null> {
    const b = await prisma.booking.findUnique({ where: { id } });
    if (!b) return null;
    return mapBooking({ ...b, hasPaymentProof: !!b.paymentProof }, withProof ? b.paymentProof : undefined);
  },

  async createBooking(booking: Booking): Promise<Booking> {
    // Only attach the booking to a real user account.
    let validUserId: string | null = null;
    if (booking.userId) {
      const userExists = await prisma.user.findUnique({ where: { id: booking.userId } });
      if (userExists) validUserId = booking.userId;
    }
    const created = await prisma.booking.create({
      data: {
        id: booking.id,
        userId: validUserId,
        userName: booking.userName,
        userEmail: booking.userEmail,
        userPhone: booking.userPhone,
        type: booking.type,
        itemId: booking.itemId,
        itemName: booking.itemName,
        itemImage: booking.itemImage,
        itemLocation: booking.itemLocation,
        details: booking.details as any,
        totalPrice: booking.totalPrice,
        status: booking.status,
        paymentMethod: booking.paymentMethod,
        paymentStatus: booking.paymentStatus,
        paymentReference: booking.paymentReference || null,
        paymentProof: booking.paymentProof || null,
      },
    });
    return mapBooking({ ...created, hasPaymentProof: !!created.paymentProof });
  },

  async updateBooking(
    id: string,
    patch: { status?: BookingStatus; paymentStatus?: PaymentStatus }
  ): Promise<Booking | null> {
    try {
      const updated = await prisma.booking.update({ where: { id }, data: patch });
      return mapBooking({ ...updated, hasPaymentProof: !!updated.paymentProof });
    } catch (e: any) {
      if (e?.code === 'P2025') return null; // record not found
      throw e;
    }
  },

  // ================= REVIEWS =================
  async getReviews(): Promise<Review[]> {
    const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } });
    return reviews.map((r) => ({
      id: r.id,
      userName: r.userName,
      userRole: r.userRole,
      avatar: r.avatar || undefined,
      rating: r.rating,
      comment: r.comment,
      hotelId: r.hotelId || undefined,
      createdAt: r.createdAt.toISOString().split('T')[0],
    }));
  },

  async createReview(review: Review): Promise<Review> {
    let validHotelId: string | null = null;
    if (review.hotelId) {
      const hotelExists = await prisma.hotel.findUnique({ where: { id: review.hotelId } });
      if (hotelExists) validHotelId = review.hotelId;
    }
    const created = await prisma.review.create({
      data: {
        id: review.id,
        userName: review.userName,
        userRole: review.userRole || 'Verified Traveler',
        avatar: review.avatar || null,
        rating: review.rating,
        comment: review.comment,
        hotelId: validHotelId,
      },
    });
    return {
      id: created.id,
      userName: created.userName,
      userRole: created.userRole,
      avatar: created.avatar || undefined,
      rating: created.rating,
      comment: created.comment,
      hotelId: created.hotelId || undefined,
      createdAt: created.createdAt.toISOString().split('T')[0],
    };
  },

  // ================= CONTACT =================
  async getContactMessages(): Promise<ContactMessage[]> {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
    return messages.map((m) => ({
      id: m.id,
      name: m.name,
      email: m.email,
      subject: m.subject,
      message: m.message,
      createdAt: m.createdAt.toISOString(),
    }));
  },

  async createContactMessage(msg: ContactMessage): Promise<ContactMessage> {
    const created = await prisma.contactMessage.create({
      data: { id: msg.id, name: msg.name, email: msg.email, subject: msg.subject, message: msg.message },
    });
    return { ...msg, createdAt: created.createdAt.toISOString() };
  },

  // ================= ADMIN STATS =================
  async getStats() {
    const [
      totalBookings, confirmedCount, pendingCount, totalUsers,
      totalHotels, totalCars, totalTours, recentBookings, revenueData,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'confirmed' } }),
      prisma.booking.count({ where: { status: 'pending' } }),
      prisma.user.count(),
      prisma.hotel.count(),
      prisma.car.count(),
      prisma.tour.count(),
      prisma.booking.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: bookingSelect }),
      // Revenue counts only confirmed bookings (not pending or cancelled).
      prisma.booking.findMany({ where: { status: 'confirmed' }, select: { totalPrice: true } }),
    ]);
    const totalRevenue = revenueData.reduce((sum, b) => sum + b.totalPrice, 0);
    return {
      totalBookings, totalRevenue, confirmedCount, pendingCount,
      totalUsers, totalHotels, totalCars, totalTours,
      recentBookings: recentBookings.map((b: any) => mapBooking(b)),
    };
  },
};
