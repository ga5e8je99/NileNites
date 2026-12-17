![Project cover](assets/cover.png)

# NileNites - Full Stack Luxury Hotel & Travel Management Platform

A modern, full-stack hotel, car rental, and tour booking application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and a persistent full-stack data & authentication layer.

---

## 🌟 Key Features

### 🏨 Luxury Hotels & Accommodations
- **Destinations across Egypt & International Cities**: Cairo, Giza, Alexandria, Sharm El-Sheikh, Luxor, Miami, New York.
- **Dynamic Search & Filtering**: Filter by City, Star Rating, Price Range, and Amenities.
- **Interactive Room Selection**: Deluxe King Rooms, Executive Suites, Nile View Rooms with real-time pricing and inclusions.

### 🚗 Premium Car Rentals
- **Fleet Variety**: Economic & Automatic Sedans (Toyota Corolla), Electric Luxury (Tesla Model 3), Sports / Muscle (Ford Mustang GT Convertible), and 4x4 SUVs (Toyota Land Cruiser).
- **Daily Rate Calculation & Airport VIP Meet & Greet**: Free pickup at Cairo and Alexandria airports.

### ✈️ Pharaonic Tours & Nile Cruises
- **Guided Excursions**: Giza Pyramids & Sphinx VIP Expedition, Karnak & Valley of the Kings, 5-Star Luxury Nile River Cruises (Aswan to Luxor).
- **Package Selection**: Classic Discovery, Sunset Camel Safari, Hot Air Balloon, and Full Board Cabins.

### 💳 Complete Booking & Checkout Flow
1. **Selection & Dates**: Real-time calculation of nights/days and pricing.
2. **Guest Details**: Lead traveler info with special requests.
3. **Payment**: manual payment only (InstaPay, Vodafone Cash or cash on arrival). There is no card processing.
4. **Instant Voucher**: Downloadable/printable confirmation voucher with unique reference code (e.g. `NN-BK-782194`) and QR simulation.

### 🔐 Authentication & Roles
- **JWT & HTTP-only Cookies**: Secure session tokens with password hashing via `bcryptjs`.
- **User Dashboard (`/dashboard`)**: "My Bookings" with status badges (`Confirmed`, `Cancelled`), printable vouchers, and one-click cancellation.
- **Admin Dashboard (`/admin`)**: Real-time KPI statistics (Total Revenue, Active Bookings, Active Stays) and management table to confirm or cancel reservations.

---

## Payments (manual)
There is no card processing. At checkout the customer picks InstaPay, Vodafone Cash or cash on arrival, then enters the transfer reference or uploads a screenshot. The booking stays **pending** until an admin confirms the payment in `/admin`. Confirmation and cancellation emails are sent if SMTP is configured.

## Admin
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (10+ chars) and run the seed once to create the admin. Open `/admin` to confirm or cancel bookings, check payment proofs, read contact messages, and manage hotels, rooms, cars, tours, prices and availability.

## Environment
Copy `.env.example` to `.env` and fill it in. `DATABASE_URL` (PostgreSQL) and `JWT_SECRET` (32+ chars) are required; the app will not start without them. There are no demo accounts and no JSON-file fallback. SMTP variables are optional (emails are skipped if unset).

## Deploy
1. Create a PostgreSQL database (Neon, Supabase, Railway or your own server).
2. Set the variables from `.env.example` on the host.
3. `npm install && npx prisma db push && npm run build && npm start`
4. Run the seed once (`npm run prisma:seed`) to create the admin and starter catalog.
Note: Vercel Hobby is for non-commercial use; use a paid plan or another host for a client.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/ (register, login, me, logout)
│   │   ├── hotels/ (list & detail)
│   │   ├── cars/ (list & detail)
│   │   ├── tours/ (list & detail)
│   │   ├── bookings/ (list, create, update status)
│   │   ├── feedback/ (reviews CRUD)
│   │   ├── contact/ (concierge messages)
│   │   └── admin/stats/ (revenue & metrics)
│   ├── hotels/ (catalog & details)
│   ├── cars/ (fleet showcase)
│   ├── tours/ (excursions & cruises)
│   ├── book/ (multi-step checkout & voucher)
│   ├── dashboard/ (guest bookings & profile)
│   ├── admin/ (management dashboard)
│   ├── login/ & register/ (auth pages)
│   ├── layout.tsx & page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroSearch.tsx
│   ├── DestinationSlider.tsx
│   ├── HotelCard.tsx
│   ├── CarCard.tsx
│   ├── TourCard.tsx
│   ├── ReviewModal.tsx
│   └── HomeReviewsAndContact.tsx
├── context/
│   └── AuthContext.tsx
├── lib/
│   ├── db.ts (persistent database layer)
│   ├── auth.ts (JWT & cookies)
│   ├── seedData.ts (hotels, cars, tours, seed users)
│   └── utils.ts
└── types/
    └── index.ts
```
