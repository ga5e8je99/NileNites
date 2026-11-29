import React from 'react';
import Link from 'next/link';
import { db } from '@/lib/db';
import HeroSearch from '@/components/HeroSearch';
import HotelCard from '@/components/HotelCard';
import CarCard from '@/components/CarCard';
import TourCard from '@/components/TourCard';
import DestinationSlider from '@/components/DestinationSlider';
import HomeReviewsAndContact from '@/components/HomeReviewsAndContact';
import SectionWave from '@/components/SectionWave';
import { 
  ShieldCheck, 
  Dog, 
  Clock, 
  ArrowRight,
  Award
} from 'lucide-react';

export default async function HomePage() {
  const hotels = (await db.getHotels()).slice(0, 6);
  const cars = (await db.getCars()).slice(0, 4);
  const tours = (await db.getTours()).slice(0, 3);
  const reviews = await db.getReviews();

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden">
      
      {/* HERO SECTION WITH WAVE */}
      <section className="relative min-h-[680px] lg:min-h-[760px] flex items-center justify-center pt-20 pb-36 sm:pb-40 lg:pb-48 px-4 sm:px-6 lg:px-8">
        {/* Background Image & Luxury Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=2000&q=80"
            alt="Luxury Egyptian Resort"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/75 to-slate-950"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <div 
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-widest backdrop-blur-md"
          >
            <span>Discover Egypt Across Nile of Hotels</span>
          </div>

          <h1 
            data-aos="zoom-in"
            data-aos-duration="800"
            data-aos-delay="100"
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]"
          >
            Your Passport to Egypt&apos;s <br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
              Finest Accommodations
            </span>
          </h1>

          <p 
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-slate-300 text-base sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed"
          >
            Wide range of hotel options, affordable prices, luxury car fleet, and personalized Nile travel planning with instant confirmation.
          </p>

          {/* Interactive Search Bar Widget */}
          <div 
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="300"
            className="pt-4"
          >
            <HeroSearch />
          </div>
        </div>

        {/* Wave divider at the end of Hero Section */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <SectionWave 
            position="bottom" 
            variant="layered" 
            color="text-slate-50" 
            accentColor="text-amber-500/20"
            height="h-16 sm:h-24 lg:h-32" 
          />
        </div>
      </section>

      {/* POPULAR DESTINATIONS SLIDER */}
      <section 
        data-aos="fade-up"
        data-aos-duration="800"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
              Iconic Getaways
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Top Egyptian Destinations
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              From the historic Nile palaces to pristine Red Sea coral lagoons.
            </p>
          </div>
          <Link
            href="/hotels"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition"
          >
            <span>View All Hotel Cities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <DestinationSlider />
      </section>

      {/* FEATURED HOTELS SECTION */}
      <section 
        data-aos="fade-up"
        data-aos-duration="800"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
              Curated Selection
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Handpicked 5-Star Stays
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Top rated rooms and suites in Cairo, Giza, Alexandria &amp; Sharm El-Sheikh.
            </p>
          </div>
          <Link
            href="/hotels"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-md"
          >
            <span>Explore All Hotels ({hotels.length}+)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel, index) => (
            <HotelCard key={hotel.id} hotel={hotel} delay={index * 100} />
          ))}
        </div>
      </section>

      {/* LUXURY CAR FLEET */}
      <section 
        data-aos="fade-up"
        data-aos-duration="800"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-white border border-slate-800 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400 block mb-1">
                Travel in Comfort
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Premium Car Hire Fleet
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Drive yourself or relax with private chauffeur transfers across Egypt.
              </p>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow-md shadow-amber-500/20"
            >
              <span>View All Fleet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {cars.map((car, index) => (
              <CarCard key={car.id} car={car} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* TOP TOURS & EXPERIENCES */}
      <section 
        data-aos="fade-up"
        data-aos-duration="800"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
              Unforgettable Memories
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Pharaonic Tours &amp; Nile Cruises
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Private guided excursions with accredited Egyptologists.
            </p>
          </div>
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition"
          >
            <span>View All Tours</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} delay={index * 150} />
          ))}
        </div>
      </section>

      {/* NILE NITES ADVANTAGE */}
      <section 
        data-aos="fade-up"
        data-aos-duration="800"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Our Hotel Booking Advantage
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Every stay is backed by our signature hospitality guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            data-aos="zoom-in-up"
            data-aos-delay="100"
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Dog className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Pet-Friendly Stays</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Book hotels that welcome your furry companions with open arms (and treats!). Filter hotels by pet amenities and sitting services.
            </p>
          </div>

          <div 
            data-aos="zoom-in-up"
            data-aos-delay="200"
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Instant Voucher</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              No waiting for verification. Your booking voucher with printable QR is confirmed in real-time right into your dashboard.
            </p>
          </div>

          <div 
            data-aos="zoom-in-up"
            data-aos-delay="300"
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">24/7 VIP Concierge</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Dedicated Nile travel experts on standby via hotline, WhatsApp, and email to ensure effortless check-in and private transport.
            </p>
          </div>

          <div 
            data-aos="zoom-in-up"
            data-aos-delay="400"
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Best Price Guarantee</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Transparent pricing with no hidden tourist fees. Direct partnership with Egypt&apos;s leading hospitality groups.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE REVIEWS & CONTACT SECTION */}
      <HomeReviewsAndContact initialReviews={reviews} />

    </div>
  );
}
