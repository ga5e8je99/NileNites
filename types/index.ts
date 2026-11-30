export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Room {
  id: string;
  name: string;
  bedSize: string;
  maxPeople: number | string;
  price: number;
  options: string[];
  image: string;
  available: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  address: string;
  rating: string;
  ratingValue: number;
  reviewCount: number;
  image: string;
  galleryImages?: string[];
  description: string;
  priceFrom: number;
  amenities: string[];
  rooms: Room[];
}

export interface CarModel {
  id: string;
  type: string;
  maxPeople: number;
  price: number;
  features: string;
  image: string;
}

export interface Car {
  id: string;
  name: string;
  location: string;
  rating: string;
  ratingValue: number;
  availability: number;
  image: string;
  description: string;
  type: string;
  models: CarModel[];
}

export interface TourPackage {
  id: string;
  type: string;
  duration: string;
  price: number;
  highlights: string;
  image: string;
}

export interface Tour {
  id: string;
  name: string;
  location: string;
  city: string;
  rating: string;
  ratingValue: number;
  spotsAvailable: number;
  image: string;
  description: string;
  packages: TourPackage[];
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  type: 'hotel' | 'car' | 'tour';
  itemId: string;
  itemName: string;
  itemImage: string;
  itemLocation: string;
  details: {
    roomName?: string;
    carModel?: string;
    tourPackage?: string;
    startDate: string;
    endDate?: string;
    nights?: number;
    days?: number;
    guests?: number;
    specialRequests?: string;
  };
  totalPrice: number;
  status: BookingStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  hasPaymentProof?: boolean;
  paymentProof?: string;
  createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';
export type PaymentMethod = 'instapay' | 'vodafone_cash' | 'cash_on_arrival';
export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface Review {
  id: string;
  userName: string;
  userRole?: string;
  avatar?: string;
  rating: number;
  comment: string;
  hotelId?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface AdminBookingUpdate {
  status?: BookingStatus;
  paymentStatus?: PaymentStatus;
}
