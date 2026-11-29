import fs from 'fs';
import path from 'path';
import { User, Hotel, Car, Tour, Booking, Review, ContactMessage } from '@/types';
import { initialHotels, initialCars, initialTours, initialReviews, initialUsers } from './seedData';

interface DatabaseSchema {
  users: User[];
  hotels: Hotel[];
  cars: Car[];
  tours: Tour[];
  bookings: Booking[];
  reviews: Review[];
  contactMessages: ContactMessage[];
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

function ensureDatabase(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initialData: DatabaseSchema = {
      users: initialUsers,
      hotels: initialHotels,
      cars: initialCars,
      tours: initialTours,
      bookings: [
        {
          id: "NN-BK-91204",
          userId: "user-1",
          userName: "Ahmed Gamal",
          userEmail: "user@example.com",
          userPhone: "+20 100 234 5678",
          type: "hotel",
          itemId: "cairo-pyramids-view",
          itemName: "Hotel Pyramids View",
          itemImage: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/05/11/dc/tolip-golden-plaza-hotel.jpg?w=1200&h=-1&s=1",
          itemLocation: "Giza, Cairo",
          details: {
            roomName: "Deluxe King Room - Pyramid View",
            startDate: "2026-12-10",
            endDate: "2026-12-13",
            nights: 3,
            guests: 2,
            specialRequests: "High floor room facing the Great Pyramid."
          },
          totalPrice: 360,
          status: "confirmed",
          paymentMethod: "credit_card",
          paymentStatus: "paid",
          createdAt: "2026-11-25T14:30:00Z"
        }
      ],
      reviews: initialReviews,
      contactMessages: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }

  try {
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading database, resetting to seed data:", err);
    const initialData: DatabaseSchema = {
      users: initialUsers,
      hotels: initialHotels,
      cars: initialCars,
      tours: initialTours,
      bookings: [],
      reviews: initialReviews,
      contactMessages: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}

function saveDatabase(data: DatabaseSchema): void {
  ensureDatabase();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export const db = {
  // Users
  getUsers(): User[] {
    return ensureDatabase().users;
  },

  findUserByEmail(email: string): User | undefined {
    return ensureDatabase().users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  findUserById(id: string): User | undefined {
    return ensureDatabase().users.find(u => u.id === id);
  },

  createUser(user: User): User {
    const data = ensureDatabase();
    data.users.push(user);
    saveDatabase(data);
    return user;
  },

  // Hotels
  getHotels(filters?: { query?: string; city?: string; minPrice?: number; maxPrice?: number; rating?: number }): Hotel[] {
    let list = ensureDatabase().hotels;
    if (!filters) return list;

    if (filters.city && filters.city !== 'All') {
      list = list.filter(h => h.city.toLowerCase() === filters.city!.toLowerCase() || h.location.toLowerCase().includes(filters.city!.toLowerCase()));
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter(h => 
        h.name.toLowerCase().includes(q) || 
        h.location.toLowerCase().includes(q) || 
        h.city.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q)
      );
    }

    if (filters.minPrice !== undefined) {
      list = list.filter(h => h.priceFrom >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      list = list.filter(h => h.priceFrom <= filters.maxPrice!);
    }

    if (filters.rating !== undefined && filters.rating > 0) {
      list = list.filter(h => h.ratingValue >= filters.rating!);
    }

    return list;
  },

  getHotelById(id: string): Hotel | undefined {
    return ensureDatabase().hotels.find(h => h.id === id);
  },

  // Cars
  getCars(filters?: { query?: string; type?: string }): Car[] {
    let list = ensureDatabase().cars;
    if (!filters) return list;

    if (filters.type && filters.type !== 'All') {
      list = list.filter(c => c.type.toLowerCase().includes(filters.type!.toLowerCase()));
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.location.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q)
      );
    }

    return list;
  },

  getCarById(id: string): Car | undefined {
    return ensureDatabase().cars.find(c => c.id === id);
  },

  // Tours
  getTours(filters?: { query?: string; city?: string }): Tour[] {
    let list = ensureDatabase().tours;
    if (!filters) return list;

    if (filters.city && filters.city !== 'All') {
      list = list.filter(t => t.city.toLowerCase().includes(filters.city!.toLowerCase()) || t.location.toLowerCase().includes(filters.city!.toLowerCase()));
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter(t => 
        t.name.toLowerCase().includes(q) || 
        t.location.toLowerCase().includes(q) || 
        t.description.toLowerCase().includes(q)
      );
    }

    return list;
  },

  getTourById(id: string): Tour | undefined {
    return ensureDatabase().tours.find(t => t.id === id);
  },

  // Bookings
  getBookings(userId?: string): Booking[] {
    const list = ensureDatabase().bookings;
    if (userId) {
      return list.filter(b => b.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  getBookingById(id: string): Booking | undefined {
    return ensureDatabase().bookings.find(b => b.id === id);
  },

  createBooking(booking: Booking): Booking {
    const data = ensureDatabase();
    data.bookings.unshift(booking);
    saveDatabase(data);
    return booking;
  },

  updateBookingStatus(id: string, status: 'confirmed' | 'pending' | 'cancelled'): Booking | null {
    const data = ensureDatabase();
    const idx = data.bookings.findIndex(b => b.id === id);
    if (idx === -1) return null;
    data.bookings[idx].status = status;
    saveDatabase(data);
    return data.bookings[idx];
  },

  // Reviews
  getReviews(): Review[] {
    return ensureDatabase().reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  createReview(review: Review): Review {
    const data = ensureDatabase();
    data.reviews.unshift(review);
    saveDatabase(data);
    return review;
  },

  // Contact
  getContactMessages(): ContactMessage[] {
    return ensureDatabase().contactMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  createContactMessage(msg: ContactMessage): ContactMessage {
    const data = ensureDatabase();
    data.contactMessages.unshift(msg);
    saveDatabase(data);
    return msg;
  },

  // Admin Stats
  getStats() {
    const data = ensureDatabase();
    const totalBookings = data.bookings.length;
    const totalRevenue = data.bookings.reduce((sum, b) => b.status !== 'cancelled' ? sum + b.totalPrice : sum, 0);
    const confirmedCount = data.bookings.filter(b => b.status === 'confirmed').length;
    const pendingCount = data.bookings.filter(b => b.status === 'pending').length;
    const totalUsers = data.users.length;
    const totalHotels = data.hotels.length;
    const totalCars = data.cars.length;
    const totalTours = data.tours.length;

    return {
      totalBookings,
      totalRevenue,
      confirmedCount,
      pendingCount,
      totalUsers,
      totalHotels,
      totalCars,
      totalTours,
      recentBookings: data.bookings.slice(0, 5)
    };
  }
};
