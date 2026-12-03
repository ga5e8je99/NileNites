"use client";

import React from 'react';
import Link from 'next/link';
import { Compass, Home, Hotel, Car, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { isRTL } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 start-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/10 via-amber-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl w-full text-center space-y-8 relative z-10">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold uppercase tracking-widest">
          <Compass className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{isRTL ? 'خطأ 404 - الصفحة غير موجودة' : 'Error 404 — Page Not Found'}</span>
        </div>

        {/* Big Heading */}
        <div className="space-y-3">
          <h1 className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tight">
            {isRTL ? 'هل ضللت الطريق في' : 'Lost Along the'} <br />
            <span className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent">
              {isRTL ? 'واحات ونيل مصر؟' : 'Banks of the Nile?'}
            </span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            {isRTL
              ? 'الصفحة التي تبحث عنها قد تكون انتقلت، أو تم تغيير رابطها، أو غير متوفرة حالياً في نظامنا الفندقي.'
              : 'The page you are looking for may have been moved, renamed, or is currently unavailable.'}
          </p>
        </div>

        {/* Quick Destinations Grid */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl space-y-6">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            {isRTL
              ? 'استكشف الوجهات والخدمات الرئيسية بدلاً من ذلك:'
              : 'Explore our signature services instead:'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/hotels"
              className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-500/10 border border-slate-200 hover:border-amber-500/30 transition text-start group"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
                <Hotel className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                {isRTL ? 'الفنادق والمنتجعات' : 'Hotels & Resorts'}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isRTL ? 'القاهرة، الجيزة، الإسكندرية' : 'Cairo, Giza, Alexandria'}
              </p>
            </Link>

            <Link
              href="/cars"
              className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-500/10 border border-slate-200 hover:border-amber-500/30 transition text-start group"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                {isRTL ? 'تأجير السيارات والليموزين' : 'Luxury Car Rentals'}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isRTL ? 'أسطول VIP وسائق خاص' : 'VIP fleet & private chauffeur'}
              </p>
            </Link>

            <Link
              href="/tours"
              className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-500/10 border border-slate-200 hover:border-amber-500/30 transition text-start group"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                {isRTL ? 'الرحلات وكروز النيل' : 'Tours & Nile Cruises'}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isRTL ? 'مرشدون مصريات معتمدون' : 'Certified Egyptologist guides'}
              </p>
            </Link>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>{isRTL ? 'العودة للصفحة الرئيسية' : 'Back to Homepage'}</span>
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition shadow-md shadow-amber-500/20"
            >
              <span>{isRTL ? 'تواصل مع الكونسيرج' : 'Contact Concierge'}</span>
              <ArrowRight className="w-4 h-4 rtl-flip" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
