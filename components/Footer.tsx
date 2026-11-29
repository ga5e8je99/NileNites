"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();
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
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-navy-950 font-black text-xl">NN</span>
              </div>
              <span className="font-extrabold text-2xl tracking-wide text-white">
                {t('brand.name')}
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {t('footer.about_text')}
            </p>
            <div className="pt-2 text-xs text-slate-500 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>{t('contact.location')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>+20 (2) 2738 9000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>vip-concierge@nilenites.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">{t('footer.destinations')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/hotels?city=Cairo" className="hover:text-amber-400 transition">{t('footer.cairo')}</Link>
              </li>
              <li>
                <Link href="/hotels?city=Alexandria" className="hover:text-amber-400 transition">الإسكندرية عروس المتوسط</Link>
              </li>
              <li>
                <Link href="/hotels?city=Giza" className="hover:text-amber-400 transition">الجيزة والأهرامات</Link>
              </li>
              <li>
                <Link href="/hotels?city=Sharm%20El%20Sheikh" className="hover:text-amber-400 transition">{t('footer.sharm')}</Link>
              </li>
              <li>
                <Link href="/hotels?city=Luxor" className="hover:text-amber-400 transition">{t('footer.luxor')}</Link>
              </li>
            </ul>
          </div>

          {/* Travel Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">{t('footer.quick_links')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/hotels" className="hover:text-amber-400 transition">{t('nav.hotels')}</Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-amber-400 transition">{t('nav.rooms')}</Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-amber-400 transition">{t('nav.cars')}</Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-amber-400 transition">{t('nav.tours')}</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-amber-400 transition">{t('nav.my_bookings')}</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition">عن نايل نايتس</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">{t('footer.newsletter_title')}</h4>
            <p className="text-xs text-slate-400 mb-3">
              {t('footer.newsletter_sub')}
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>شكراً لانضمامك لقائمتنا الملكية المميزة!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="أدخل بريدك الإلكتروني"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 rtl:right-auto rtl:left-1.5 top-1.5 p-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition"
                  >
                    <Send className="w-3.5 h-3.5 rtl-flip" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">سياسة الخصوصية</span>
            <span className="hover:text-slate-400 cursor-pointer">شروط الخدمة</span>
            <span className="hover:text-slate-400 cursor-pointer">معايير الأمان</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
