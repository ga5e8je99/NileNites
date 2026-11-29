"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Do not render public footer in admin dashboard
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-navy-950 font-black text-xl">NN</span>
              </div>
              <span className="font-extrabold text-2xl tracking-wide text-white">
                NileNites
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Your premier gateway to Egypt&apos;s most prestigious hotels, luxury car rentals, and private pharaonic excursions. Crafted for unforgettable memories along the River Nile and beyond.
            </p>
            <div className="pt-2 text-xs text-slate-500 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>26 July Street, Zamalek Island, Cairo, Egypt</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>Concierge 24/7: +20 (2) 2738 9000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>vip-concierge@nilenites.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Top Destinations</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/hotels?city=Cairo" className="hover:text-amber-400 transition">Cairo Hotels</Link>
              </li>
              <li>
                <Link href="/hotels?city=Alexandria" className="hover:text-amber-400 transition">Alexandria Beachfront</Link>
              </li>
              <li>
                <Link href="/hotels?city=Giza" className="hover:text-amber-400 transition">Giza Pyramid Views</Link>
              </li>
              <li>
                <Link href="/hotels?city=Sharm%20El%20Sheikh" className="hover:text-amber-400 transition">Sharm El-Sheikh Resorts</Link>
              </li>
              <li>
                <Link href="/hotels?city=Luxor" className="hover:text-amber-400 transition">Luxor Nile Palaces</Link>
              </li>
            </ul>
          </div>

          {/* Travel Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Our Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/hotels" className="hover:text-amber-400 transition">Luxury Hotels &amp; Resorts</Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-amber-400 transition">Rooms &amp; Royal Suites</Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-amber-400 transition">Chauffeur &amp; Car Hire</Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-amber-400 transition">Private Nile Cruises</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-amber-400 transition">Manage Booking Voucher</Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-amber-400 transition">Payment Portal</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition">About NileNites</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Exclusive Offers</h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to unlock secret seasonal rates and private Nile excursions.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Thank you! You are on our VIP list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NileNites Inc. All rights reserved. Transforming hospitality across Egypt.</p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
