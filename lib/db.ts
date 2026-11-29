import { prisma } from './prisma';
import { User, Hotel, Car, Tour, Booking, Review, ContactMessage } from '@/types';
import fs from 'fs';
import path from 'path';
import { initialHotels, initialCars, initialTours, initialReviews, initialUsers } from './seedData';

// Fallback JSON persistence for offline/static build guarantee
const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

function getFallbackData() {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    }
  } catch {}
  return {
    users: initialUsers,
    hotels: initialHotels,
    cars: initialCars,
    tours: initialTours,
    bookings: [],
    reviews: initialReviews,
    contactMessages: []
  };
}

function saveFallbackData(data: any) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch {}
}

export const db = {
  // ================= USERS =================
  async getUsers(): Promise<User[]> {
    try {
      const users = await prisma.user.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        password: u.password,
        role: u.role as 'user' | 'admin',
        createdAt: u.createdAt.toISOString()
      }));
    } catch {
      return getFallbackData().users;
    }
  },

  async findUserByEmail(email: string): Promise<User | null> {
    try {
      const user = await prisma.user.findFirst({
        where: { email: { equals: email.trim().toLowerCase(), mode: 'insensitive' } }
      });
      if (!user) return null;
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role as 'user' | 'admin',
        createdAt: user.createdAt.toISOString()
      };
    } catch {
      const fallback = getFallbackData().users.find(
        (u: User) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      return fallback || null;
    }
  },

  async findUserById(id: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id }
      });
      if (!user) return null;
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role as 'user' | 'admin',
        createdAt: user.createdAt.toISOString()
      };
    } catch {
      const fallback = getFallbackData().users.find((u: User) => u.id === id);
      return fallback || null;
    }
  },

  async createUser(user: User): Promise<User> {
    try {
      const created = await prisma.user.create({
        data: {
          id: user.id,
          name: user.name,
          email: user.email.toLowerCase(),
          password: user.password || '',
          role: user.role,
        }
      });
      return {
        id: created.id,
        name: created.name,
        email: created.email,
        password: created.password,
        role: created.role as 'user' | 'admin',
        createdAt: created.createdAt.toISOString()
      };
    } catch (e) {
      const fallback = getFallbackData();
      fallback.users.push(user);
      saveFallbackData(fallback);
      return user;
    }
  },

  // ================= HOTELS =================
  async getHotels(filters?: { query?: string; city?: string; minPrice?: number; maxPrice?: number; rating?: number }): Promise<Hotel[]> {
    try {
      const where: any = {};
      if (filters?.city && filters.city !== 'All') {
        where.OR = [
          { city: { contains: filters.city, mode: 'insensitive' } },
          { location: { contains: filters.city, mode: 'insensitive' } }
        ];
      }
      if (filters?.minPrice !== undefined) {
        where.priceFrom = { ...where.priceFrom, gte: filters.minPrice };
      }
      if (filters?.maxPrice !== undefined) {
        where.priceFrom = { ...where.priceFrom, lte: filters.maxPrice };
      }
      if (filters?.rating !== undefined && filters.rating > 0) {
        where.ratingValue = { gte: filters.rating };
      }
      if (filters?.query) {
        const q = filters.query;
        where.OR = [
          { name: { contains: q, mode: 'insensitive' } },
          { location: { contains: q, mode: 'insensitive' } },
          { city: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } }
        ];
      }

      const hotels = await prisma.hotel.findMany({
        where,
        include: { rooms: true },
        orderBy: { ratingValue: 'desc' }
      });

      return hotels.map(h => ({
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
        rooms: h.rooms.map(r => ({
          id: r.id,
          name: r.name,
          bedSize: r.bedSize,
          maxPeople: r.maxPeople,
          price: r.price,
          options: r.options,
          image: r.image,
          available: r.available
        }))
      }));
    } catch {
      let list: Hotel[] = getFallbackData().hotels;
      if (!filters) return list;
      if (filters.city && filters.city !== 'All') {
        list = list.filter(h => h.city.toLowerCase() === filters.city!.toLowerCase() || h.location.toLowerCase().includes(filters.city!.toLowerCase()));
      }
      if (filters.query) {
        const q = filters.query.toLowerCase();
        list = list.filter(h => h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q));
      }
      return list;
    }
  },

  async getHotelById(id: string): Promise<Hotel | null> {
    try {
      const hotel = await prisma.hotel.findUnique({
        where: { id },
        include: { rooms: true }
      });
      if (!hotel) return null;
      return {
        id: hotel.id,
        name: hotel.name,
        location: hotel.location,
        city: hotel.city,
        address: hotel.address,
        rating: hotel.rating,
        ratingValue: hotel.ratingValue,
        reviewCount: hotel.reviewCount,
        image: hotel.image,
        galleryImages: hotel.galleryImages,
        description: hotel.description,
        priceFrom: hotel.priceFrom,
        amenities: hotel.amenities,
        rooms: hotel.rooms.map(r => ({
          id: r.id,
          name: r.name,
          bedSize: r.bedSize,
          maxPeople: r.maxPeople,
          price: r.price,
          options: r.options,
          image: r.image,
          available: r.available
        }))
      };
    } catch {
      const fallback = getFallbackData().hotels.find((h: Hotel) => h.id === id);
      return fallback || null;
    }
  },

  // ================= CARS =================
  async getCars(filters?: { query?: string; type?: string }): Promise<Car[]> {
    try {
      const where: any = {};
      if (filters?.type && filters.type !== 'All') {
        where.type = { contains: filters.type, mode: 'insensitive' };
      }
      if (filters?.query) {
        where.OR = [
          { name: { contains: filters.query, mode: 'insensitive' } },
          { location: { contains: filters.query, mode: 'insensitive' } },
          { type: { contains: filters.query, mode: 'insensitive' } }
        ];
      }

      const cars = await prisma.car.findMany({
        where,
        include: { models: true }
      });

      return cars.map(c => ({
        id: c.id,
        name: c.name,
        location: c.location,
        rating: c.rating,
        ratingValue: c.ratingValue,
        availability: c.availability,
        image: c.image,
        description: c.description,
        type: c.type,
        models: c.models.map(m => ({
          id: m.id,
          type: m.type,
          maxPeople: m.maxPeople,
          price: m.price,
          features: m.features,
          image: m.image
        }))
      }));
    } catch {
      return getFallbackData().cars;
    }
  },

  async getCarById(id: string): Promise<Car | null> {
    try {
      const car = await prisma.car.findUnique({
        where: { id },
        include: { models: true }
      });
      if (!car) return null;
      return {
        id: car.id,
        name: car.name,
        location: car.location,
        rating: car.rating,
        ratingValue: car.ratingValue,
        availability: car.availability,
        image: car.image,
        description: car.description,
        type: car.type,
        models: car.models.map(m => ({
          id: m.id,
          type: m.type,
          maxPeople: m.maxPeople,
          price: m.price,
          features: m.features,
          image: m.image
        }))
      };
    } catch {
      const fallback = getFallbackData().cars.find((c: Car) => c.id === id);
      return fallback || null;
    }
  },

  // ================= TOURS =================
  async getTours(filters?: { query?: string; city?: string }): Promise<Tour[]> {
    try {
      const where: any = {};
      if (filters?.city && filters.city !== 'All') {
        where.OR = [
          { city: { contains: filters.city, mode: 'insensitive' } },
          { location: { contains: filters.city, mode: 'insensitive' } }
        ];
      }
      if (filters?.query) {
        where.OR = [
          { name: { contains: filters.query, mode: 'insensitive' } },
          { location: { contains: filters.query, mode: 'insensitive' } },
          { description: { contains: filters.query, mode: 'insensitive' } }
        ];
      }

      const tours = await prisma.tour.findMany({
        where,
        include: { packages: true },
        orderBy: { ratingValue: 'desc' }
      });

      return tours.map(t => ({
        id: t.id,
        name: t.name,
        location: t.location,
        city: t.city,
        rating: t.rating,
        ratingValue: t.ratingValue,
        spotsAvailable: t.spotsAvailable,
        image: t.image,
        description: t.description,
        packages: t.packages.map(p => ({
          id: p.id,
          type: p.type,
          duration: p.duration,
          price: p.price,
          highlights: p.highlights,
          image: p.image
        }))
      }));
    } catch {
      return getFallbackData().tours;
    }
  },

  async getTourById(id: string): Promise<Tour | null> {
    try {
      const tour = await prisma.tour.findUnique({
        where: { id },
        include: { packages: true }
      });
      if (!tour) return null;
      return {
        id: tour.id,
        name: tour.name,
        location: tour.location,
        city: tour.city,
        rating: tour.rating,
        ratingValue: tour.ratingValue,
        spotsAvailable: tour.spotsAvailable,
        image: tour.image,
        description: tour.description,
        packages: tour.packages.map(p => ({
          id: p.id,
          type: p.type,
          duration: p.duration,
          price: p.price,
          highlights: p.highlights,
          image: p.image
        }))
      };
    } catch {
      const fallback = getFallbackData().tours.find((t: Tour) => t.id === id);
      return fallback || null;
    }
  },

  // ================= BOOKINGS =================
  async getBookings(userId?: string): Promise<Booking[]> {
    try {
      const where = userId ? { userId } : {};
      const bookings = await prisma.booking.findMany({
        where,
        orderBy: { createdAt: 'desc' }
      });

      return bookings.map(b => ({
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
        status: b.status as 'confirmed' | 'pending' | 'cancelled',
        paymentMethod: b.paymentMethod as any,
        paymentStatus: b.paymentStatus as any,
        createdAt: b.createdAt.toISOString()
      }));
    } catch {
      const list: Booking[] = getFallbackData().bookings;
      if (userId) return list.filter(b => b.userId === userId);
      return list;
    }
  },

  async getBookingById(id: string): Promise<Booking | null> {
    try {
      const b = await prisma.booking.findUnique({
        where: { id }
      });
      if (!b) return null;
      return {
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
        status: b.status as 'confirmed' | 'pending' | 'cancelled',
        paymentMethod: b.paymentMethod as any,
        paymentStatus: b.paymentStatus as any,
        createdAt: b.createdAt.toISOString()
      };
    } catch {
      const fallback = getFallbackData().bookings.find((b: Booking) => b.id === id);
      return fallback || null;
    }
  },

  async createBooking(booking: Booking): Promise<Booking> {
    try {
      // Validate foreign key if user exists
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
        }
      });
      return {
        ...booking,
        createdAt: created.createdAt.toISOString()
      };
    } catch (e) {
      console.error('Error creating booking in PostgreSQL:', e);
      const fallback = getFallbackData();
      fallback.bookings.unshift(booking);
      saveFallbackData(fallback);
      return booking;
    }
  },

  async updateBookingStatus(id: string, status: 'confirmed' | 'pending' | 'cancelled'): Promise<Booking | null> {
    try {
      const updated = await prisma.booking.update({
        where: { id },
        data: { status }
      });
      return {
        id: updated.id,
        userId: updated.userId || '',
        userName: updated.userName,
        userEmail: updated.userEmail,
        userPhone: updated.userPhone,
        type: updated.type as any,
        itemId: updated.itemId,
        itemName: updated.itemName,
        itemImage: updated.itemImage,
        itemLocation: updated.itemLocation,
        details: updated.details as any,
        totalPrice: updated.totalPrice,
        status: updated.status as any,
        paymentMethod: updated.paymentMethod as any,
        paymentStatus: updated.paymentStatus as any,
        createdAt: updated.createdAt.toISOString()
      };
    } catch {
      const fallback = getFallbackData();
      const idx = fallback.bookings.findIndex((b: Booking) => b.id === id);
      if (idx === -1) return null;
      fallback.bookings[idx].status = status;
      saveFallbackData(fallback);
      return fallback.bookings[idx];
    }
  },

  // ================= REVIEWS =================
  async getReviews(): Promise<Review[]> {
    try {
      const reviews = await prisma.review.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return reviews.map(r => ({
        id: r.id,
        userName: r.userName,
        userRole: r.userRole,
        avatar: r.avatar || undefined,
        rating: r.rating,
        comment: r.comment,
        hotelId: r.hotelId || undefined,
        createdAt: r.createdAt.toISOString().split('T')[0]
      }));
    } catch {
      return getFallbackData().reviews;
    }
  },

  async createReview(review: Review): Promise<Review> {
    try {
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
          hotelId: validHotelId
        }
      });
      return {
        id: created.id,
        userName: created.userName,
        userRole: created.userRole,
        avatar: created.avatar || undefined,
        rating: created.rating,
        comment: created.comment,
        hotelId: created.hotelId || undefined,
        createdAt: created.createdAt.toISOString().split('T')[0]
      };
    } catch {
      const fallback = getFallbackData();
      fallback.reviews.unshift(review);
      saveFallbackData(fallback);
      return review;
    }
  },

  // ================= CONTACT =================
  async getContactMessages(): Promise<ContactMessage[]> {
    try {
      const messages = await prisma.contactMessage.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return messages.map(m => ({
        id: m.id,
        name: m.name,
        email: m.email,
        subject: m.subject,
        message: m.message,
        createdAt: m.createdAt.toISOString()
      }));
    } catch {
      return getFallbackData().contactMessages;
    }
  },

  async createContactMessage(msg: ContactMessage): Promise<ContactMessage> {
    try {
      const created = await prisma.contactMessage.create({
        data: {
          id: msg.id,
          name: msg.name,
          email: msg.email,
          subject: msg.subject,
          message: msg.message
        }
      });
      return {
        id: created.id,
        name: created.name,
        email: created.email,
        subject: created.subject,
        message: created.message,
        createdAt: created.createdAt.toISOString()
      };
    } catch {
      const fallback = getFallbackData();
      fallback.contactMessages.unshift(msg);
      saveFallbackData(fallback);
      return msg;
    }
  },

  // ================= ADMIN STATS =================
  async getStats() {
    try {
      const [
        totalBookings,
        confirmedCount,
        pendingCount,
        totalUsers,
        totalHotels,
        totalCars,
        totalTours,
        recentBookings,
        revenueData
      ] = await Promise.all([
        prisma.booking.count(),
        prisma.booking.count({ where: { status: 'confirmed' } }),
        prisma.booking.count({ where: { status: 'pending' } }),
        prisma.user.count(),
        prisma.hotel.count(),
        prisma.car.count(),
        prisma.tour.count(),
        prisma.booking.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' }
        }),
        prisma.booking.findMany({
          where: { status: { not: 'cancelled' } },
          select: { totalPrice: true }
        })
      ]);

      const totalRevenue = revenueData.reduce((sum, b) => sum + b.totalPrice, 0);

      return {
        totalBookings,
        totalRevenue,
        confirmedCount,
        pendingCount,
        totalUsers,
        totalHotels,
        totalCars,
        totalTours,
        recentBookings: recentBookings.map(b => ({
          id: b.id,
          userId: b.userId || '',
          userName: b.userName,
          userEmail: b.userEmail,
          userPhone: b.userPhone,
          type: b.type as any,
          itemId: b.itemId,
          itemName: b.itemName,
          itemImage: b.itemImage,
          itemLocation: b.itemLocation,
          details: b.details as any,
          totalPrice: b.totalPrice,
          status: b.status as any,
          paymentMethod: b.paymentMethod as any,
          paymentStatus: b.paymentStatus as any,
          createdAt: b.createdAt.toISOString()
        }))
      };
    } catch {
      const fallback = getFallbackData();
      return {
        totalBookings: fallback.bookings.length,
        totalRevenue: fallback.bookings.reduce((sum: number, b: any) => b.status !== 'cancelled' ? sum + b.totalPrice : sum, 0),
        confirmedCount: fallback.bookings.filter((b: any) => b.status === 'confirmed').length,
        pendingCount: fallback.bookings.filter((b: any) => b.status === 'pending').length,
        totalUsers: fallback.users.length,
        totalHotels: fallback.hotels.length,
        totalCars: fallback.cars.length,
        totalTours: fallback.tours.length,
        recentBookings: fallback.bookings.slice(0, 5)
      };
    }
  }
};
