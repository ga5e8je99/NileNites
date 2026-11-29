import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Award, HeartHandshake, Compass, Users, Hotel, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold uppercase tracking-widest">
          <span>About NileNites Hospitality</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
          Egypt&apos;s Premier Gateway to <br />
          <span className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent">
            Unforgettable Nile Journeys
          </span>
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Founded with a singular passion: curating Egypt&apos;s most prestigious hotel suites, luxury car fleet, and private Pharaonic expeditions with effortless booking and 24/7 dedicated concierge service.
        </p>
      </div>

      {/* Story & Image Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-96 sm:h-[450px]">
          <img
            src="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80"
            alt="Nile River View Cairo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">Our Heritage</span>
            <h3 className="text-xl font-bold mt-1">From Cairo to Luxor &amp; Aswan</h3>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">
            A New Standard in Egyptian Travel &amp; Hospitality
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            NileNites was born out of a desire to eliminate the friction and uncertainty from Egyptian hotel and tour bookings. We partner directly with Egypt&apos;s top 5-star properties, from historic Nile palaces to contemporary Mediterranean beachfront resorts.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Every booking is confirmed with an instant digital QR voucher, backed by transparent pricing with no hidden tourist surcharges, and accompanied by our multilingual 24/7 concierge team stationed on Zamalek Island, Cairo.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
            <div>
              <span className="text-3xl font-black text-amber-600">50+</span>
              <span className="text-xs text-slate-500 block font-bold uppercase mt-1">Luxury 5-Star Hotels</span>
            </div>
            <div>
              <span className="text-3xl font-black text-amber-600">12,000+</span>
              <span className="text-xs text-slate-500 block font-bold uppercase mt-1">Guests Welcomed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
            Why Choose Us
          </span>
          <h2 className="text-3xl font-black text-slate-900">Our Signature Pillars</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Direct Verified Partnerships</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We deal directly with hotel general managers and accredited Egyptologists, securing exclusive perks, room upgrades, and verified check-ins.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Best Rate Guarantee</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Transparent, honest rates in USD and EGP with no surprise booking fees. What you see is exactly what you pay upon confirmation.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">24/7 Cairo VIP Concierge</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Personal travel advisors on standby via hotline, WhatsApp, and email to coordinate airport meet &amp; greets and private Nile yacht cruises.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto space-y-4">
          <h2 className="text-3xl font-black text-white">Ready to Experience Egypt?</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Book your dream hotel suite, rent a luxury chauffeur vehicle, or embark on a guided Nile cruise today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/hotels"
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition"
            >
              Browse Luxury Hotels
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
