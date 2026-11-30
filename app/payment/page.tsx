import { redirect } from 'next/navigation';

// The old demo payment page (fake card form) was removed. Payment details are
// entered while booking (/book) and the admin confirms them. Anyone landing
// here goes to their bookings.
export default function PaymentPage() {
  redirect('/dashboard');
}
