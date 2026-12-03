"use client";

import React from 'react';
import Link from 'next/link';
import { Tour } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, Compass, MapPin, Clock, Star, Check, ShieldCheck } from 'lucide-react';

export default function TourDetailClient({ tour }: { tour: Tour }) {
  const { isRTL, t } = useLanguage();

  const basePackage = tour.packages && tour.packages.length > 0 ? tour.packages[0] : null;
  const lowestPrice =
    tour.packages && tour.packages.length > 0
      ? Math.min(...tour.packages.map((p) => p.price))
      : 70;
  const tourDuration = basePackage
    ? basePackage.duration
    : isRTL
    ? 'رحلة يوم كامل'
    : 'Full Day';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <Link
          href="/tours"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4 rtl-flip" />
          <span>{isRTL ? 'العودة لجميع الرحلات' : 'Back to All Tours'}</span>
        </Link>
        <span className="text-xs text-slate-400 font-medium">
          {tour.city} &gt; {tour.name}
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image, Details & Packages */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl h-80 sm:h-96">
            <img
              src={tour.image}
              alt={tour.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 start-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{tour.location}</span>
            </div>
            <div className="absolute bottom-4 end-4 bg-amber-500 text-slate-950 font-black text-sm px-4 py-2 rounded-2xl shadow-xl">
              {t('common.starting_from')} {formatCurrency(lowestPrice)}{' '}
              <span className="font-normal text-xs">{t('common.per_person')}</span>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <Clock className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {t('tours.duration')}
              </span>
              <span className="text-sm font-black text-slate-900">{tourDuration}</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <Star className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {t('common.rating')}
              </span>
              <span className="text-sm font-black text-slate-900">
                {tour.ratingValue} {isRTL ? 'نجوم' : 'Stars'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <Compass className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {isRTL ? 'المرشد' : 'Guide'}
              </span>
              <span className="text-sm font-black text-slate-900">
                {isRTL ? 'عالم مصريات معتمد' : 'Certified Egyptologist'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {isRTL ? 'التأكيد' : 'Voucher'}
              </span>
              <span className="text-sm font-black text-slate-900">
                {isRTL ? 'فوري برمز QR' : 'Instant QR Voucher'}
              </span>
            </div>
          </div>

          {/* Tour Description */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-xl font-black text-slate-900">
              {isRTL ? 'نبذة وتفاصيل الرحلة' : 'Tour Overview'}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">{tour.description}</p>
          </div>

          {/* Available Packages */}
          {tour.packages && tour.packages.length > 0 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-xl font-black text-slate-900">{t('tours.packages')}</h3>
              <div className="space-y-4">
                {tour.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">
                        {isRTL ? `باقة ${pkg.type}` : pkg.type}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {pkg.highlights} • {pkg.duration}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-lg font-black text-amber-600">
                        {formatCurrency(pkg.price)}
                      </span>
                      <Link
                        href={`/book?type=tour&id=${tour.id}`}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                      >
                        {isRTL ? 'اختر الباقة' : 'Select Package'}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sticky Booking Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl space-y-6 sticky top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
                {isRTL
                  ? 'الرحلات والمزارات السياحية الملكية'
                  : 'Royal Excursions & Cultural Tours'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{tour.name}</h1>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {isRTL
                  ? 'استكشف أسرار الحضارة المصرية مع انتقالات خاصة من باب فندقك، وغداء مصري فاخر، ومرشد متخصص.'
                  : 'Discover Egypt’s timeless heritage with private hotel pickup, fine Egyptian lunch, and an expert guide.'}
              </p>
            </div>

            <div className="space-y-3 border-y border-slate-100 py-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {isRTL ? 'الخدمات المشمولة بالرحلة:' : 'Included in This Tour:'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'مرشد سياحي مرخص وعالم مصريات معتمد'
                      : 'Licensed tour guide & certified Egyptologist'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'سيارة مكيفة فاخرة خاصة مع مياه معدنية ومشروبات'
                      : 'Private air-conditioned luxury vehicle with refreshments'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'تذاكر ورسوم الدخول لكافة المعالم والمناطق الأثرية'
                      : 'Entry tickets to all scheduled monuments & sites'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'وجبة غداء راقية بإطلالة نيلية أو بانورامية على الأهرامات'
                      : 'Fine lunch overlooking the Nile or Pyramids'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">{t('common.starting_from')}</span>
                <span className="text-2xl font-black text-slate-900">
                  {formatCurrency(lowestPrice)}
                </span>
              </div>
              <Link
                href={`/book?type=tour&id=${tour.id}`}
                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition"
              >
                {isRTL ? 'احجز هذه الرحلة الآن' : 'Book This Tour'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
