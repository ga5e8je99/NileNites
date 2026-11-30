import { Hotel, Car, Tour } from '@/types';
import { calculateNights } from '@/lib/utils';

// The server calculates the price. The browser only says WHAT was chosen,
// never HOW MUCH it costs.
export const HOTEL_TAX_RATE = 0.12;
export const CAR_TAX_RATE = 0.10;

export function priceHotel(hotel: Hotel, roomId: string | undefined, start: string, end: string) {
  const room = hotel.rooms.find((r) => r.id === roomId) || hotel.rooms.find((r) => r.available);
  if (!room || room.available === false) return null;
  const nights = calculateNights(start, end);
  const subtotal = room.price * nights;
  return { unitName: room.name, units: nights, total: subtotal + Math.round(subtotal * HOTEL_TAX_RATE) };
}

export function priceCar(car: Car, modelId: string | undefined, start: string, end: string) {
  const model = car.models.find((m) => m.id === modelId) || car.models[0];
  if (!model || car.availability <= 0) return null;
  const days = calculateNights(start, end);
  const subtotal = model.price * days;
  return { unitName: model.type, units: days, total: subtotal + Math.round(subtotal * CAR_TAX_RATE) };
}

export function priceTour(tour: Tour, packageId: string | undefined, guests: number) {
  const pkg = tour.packages.find((p) => p.id === packageId) || tour.packages[0];
  if (!pkg || tour.spotsAvailable <= 0) return null;
  return { unitName: pkg.type, units: guests, total: pkg.price * guests };
}
