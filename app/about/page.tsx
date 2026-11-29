"use client";

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Award, HeartHandshake, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold uppercase tracking-widest">
          <span>{isRTL ? 'عن نايل نايتس للضيافة الفاخرة' : 'About NileNites Hospitality'}</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
          {isRTL ? 'بوابتك الحصرية لأرقى' : "Egypt's Premier Gateway to"} <br />
          <span className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent">
            {isRTL ? 'رحلات وإقامات وادي النيل' : 'Unforgettable Nile Journeys'}
          </span>
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          {isRTL 
            ? 'تأسست نايل نايتس بشغف استثنائي: توفير أفخم الأجنحة الفندقية في مصر، أسطول السيارات والليموزين الفارهة، والرحلات النيلية التاريخية مع حجز فوري وتأكيد مضمون وخدمة كونسيرج على مدار 24/7.'
            : "Founded with a singular passion: curating Egypt's most prestigious hotel suites, luxury car fleet, and private Pharaonic expeditions with effortless booking and 24/7 dedicated concierge service."}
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
          <div className="absolute bottom-6 start-6 end-6 text-white">
            <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
              {isRTL ? 'أصالتنا وتراثنا' : 'Our Heritage'}
            </span>
            <h3 className="text-xl font-bold mt-1">
              {isRTL ? 'من القاهرة الخالدة إلى الأقصر وأسوان' : 'From Cairo to Luxor & Aswan'}
            </h3>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">
            {isRTL ? 'معيار جديد في عالم الضيافة والسياحة المصرية' : 'A New Standard in Egyptian Travel & Hospitality'}
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {isRTL 
              ? 'انطلقت نايل نايتس لتلغي أي غموض أو صعوبة في حجز الفنادق الفاخرة والرحلات الخاصة في مصر. عقدنا شراكات مباشرة وموثقة مع أرقى المنشآت الفندقية الـ 5 نجوم من قصور النيل التاريخية إلى منتجعات البحر الأحمر الفيروزية.'
              : "NileNites was born out of a desire to eliminate the friction and uncertainty from Egyptian hotel and tour bookings. We partner directly with Egypt's top 5-star properties, from historic Nile palaces to contemporary Mediterranean beachfront resorts."}
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            {isRTL
              ? 'كل حجز يتم تأكيده عبر قسيمة رقمية مشفرة برمز QR فوري، مدعومة بأسعار شفافة وبدون أي رسوم خفية، مع فريق كونسيرج مقره جزيرة الزمالك بالقاهرة لخدمتكم 24 ساعة.'
              : 'Every booking is confirmed with an instant digital QR voucher, backed by transparent pricing with no hidden tourist surcharges, and accompanied by our multilingual 24/7 concierge team stationed on Zamalek Island, Cairo.'}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
            <div>
              <span className="text-3xl font-black text-amber-600">50+</span>
              <span className="text-xs text-slate-500 block font-bold uppercase mt-1">
                {isRTL ? 'فندق 5 نجوم فاخر' : 'Luxury 5-Star Hotels'}
              </span>
            </div>
            <div>
              <span className="text-3xl font-black text-amber-600">12,000+</span>
              <span className="text-xs text-slate-500 block font-bold uppercase mt-1">
                {isRTL ? 'نزيل استمتع بخدماتنا' : 'Guests Welcomed'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
            {t('adv.why_choose')}
          </span>
          <h2 className="text-3xl font-black text-slate-900">
            {isRTL ? 'ركائز خدمتنا الفندقية الاستثنائية' : 'Our Signature Pillars'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {isRTL ? 'شراكات فندقية مباشرة وموثقة' : 'Direct Verified Partnerships'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRTL 
                ? 'نتعامل مباشرة مع إدارات الفنادق وعلماء المصريات المعتمدين لضمان أرقى المزايا وترقيات الغرف وسلاسة إجراءات الدخول.'
                : 'We deal directly with hotel general managers and accredited Egyptologists, securing exclusive perks, room upgrades, and verified check-ins.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('adv.price_title')}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRTL 
                ? 'أسعار صادقة وشفافة بالدولار والجنيه المصري دون أي رسوم حجز إضافية، ما تراه هو ما تدفعه بالضبط.'
                : 'Transparent, honest rates in USD and EGP with no surprise booking fees. What you see is exactly what you pay upon confirmation.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('adv.concierge_title')}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRTL
                ? 'مستشارو سفر مخصصون لمساعدتك عبر الخط الساخن والواتساب لتنسيق الاستقبال بالمطار والرحلات النيلية الخاصة.'
                : 'Personal travel advisors on standby via hotline, WhatsApp, and email to coordinate airport meet & greets and private Nile yacht cruises.'}
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 text-center space-y-6 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            {isRTL ? 'هل أنت جاهز لتجربة الضيافة المصرية الملكية؟' : 'Ready to Experience Egyptian Luxury?'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {isRTL ? 'استكشف قائمة الفنادق والمنتجعات الـ 5 نجوم واحجز إقامتك مع تأكيد فوري برمز QR.' : 'Browse our curated collection of 5-star properties and reserve your room with instant QR confirmation.'}
          </p>
          <div className="pt-2">
            <Link
              href="/hotels"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition"
            >
              <span>{t('hotels.explore_all')}</span>
              <ArrowRight className="w-4 h-4 rtl-flip" />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
