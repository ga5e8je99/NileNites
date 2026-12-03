"use client";

import React from 'react';
import Link from 'next/link';
import { Car } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, Users, ShieldCheck, Check, Fuel, KeyRound } from 'lucide-react';

export default function CarDetailClient({ car }: { car: Car }) {
  const { isRTL, t } = useLanguage();

  const baseModel = car.models && car.models.length > 0 ? car.models[0] : null;
  const lowestPrice =
    car.models && car.models.length > 0
      ? Math.min(...car.models.map((m) => m.price))
      : 50;
  const maxCapacity = baseModel ? baseModel.maxPeople : 4;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4 rtl-flip" />
          <span>{isRTL ? 'العودة لأسطول السيارات' : 'Back to All Fleet'}</span>
        </Link>
        <span className="text-xs text-slate-400 font-medium">
          {car.type} &gt; {car.name}
        </span>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image & Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl h-80 sm:h-96">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 start-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400 border border-amber-500/20">
              {isRTL ? `فئة ${car.type}` : `${car.type} Class`}
            </div>
            <div className="absolute bottom-4 end-4 bg-amber-500 text-slate-950 font-black text-sm px-4 py-2 rounded-2xl shadow-xl">
              {t('common.starting_from')} {formatCurrency(lowestPrice)}{' '}
              <span className="font-normal text-xs">{t('common.per_day')}</span>
            </div>
          </div>

          {/* Quick Features Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <Users className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {isRTL ? 'السعة' : 'Passengers'}
              </span>
              <span className="text-sm font-black text-slate-900">
                {maxCapacity} {isRTL ? 'أفراد' : 'Passengers'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <KeyRound className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {t('cars.transmission')}
              </span>
              <span className="text-sm font-black text-slate-900">
                {isRTL ? 'أوتوماتيك فاخر' : 'Luxury Auto'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <Fuel className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {t('cars.specs_fuel')}
              </span>
              <span className="text-sm font-black text-slate-900">
                {car.type === 'Electric'
                  ? isRTL
                    ? 'كهربائية EV'
                    : 'Electric EV'
                  : isRTL
                  ? 'بنزين ممتاز'
                  : 'Premium Petrol'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
              <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
              <span className="text-[11px] text-slate-400 block uppercase font-bold">
                {isRTL ? 'التأمين' : 'Insurance'}
              </span>
              <span className="text-sm font-black text-slate-900">
                {isRTL ? 'شامل VIP' : 'Full VIP Cover'}
              </span>
            </div>
          </div>

          {/* Available Models */}
          {car.models && car.models.length > 0 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-black text-slate-900">{t('cars.trims')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {car.models.map((m) => (
                  <div
                    key={m.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        {isRTL ? `فئة ${m.type}` : m.type}
                      </h4>
                      <p className="text-[11px] text-slate-500">{m.features}</p>
                      <span className="text-xs text-amber-600 font-extrabold mt-0.5 block">
                        {formatCurrency(m.price)} {t('common.per_day')}
                      </span>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 font-bold shrink-0">
                      {isRTL ? 'متاحة فوراً' : 'Available'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Pricing & Booking card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl space-y-6 sticky top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
                {isRTL
                  ? 'خدمات السائق الخاص والليموزين الملكي'
                  : 'Private Chauffeur & Royal Limousine Services'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{car.name}</h1>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {isRTL
                  ? 'التوصيل متاح مباشرة في مطار القاهرة الدولي (CAI)، مطار برج العرب بالإسكندرية، أو أمام كونسيرج فندقك.'
                  : 'Direct delivery available at Cairo International Airport (CAI), Borg El Arab Airport, or your hotel concierge.'}
              </p>
            </div>

            <div className="space-y-3 border-y border-slate-100 py-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {isRTL ? 'مزايا مجانية مشمولة:' : 'Complimentary Inclusions:'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'كيلومترات مفتوحة غير محدودة داخل مصر'
                      : 'Unlimited mileage across Egypt'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'استقبال في صالة المطار بلوحة اسم خاصة مجاناً'
                      : 'Complimentary airport terminal meet & greet'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'خدمة مساعدة وتأمين على الطرق 24/7 مع استبدال فوري'
                      : '24/7 roadside assistance & instant vehicle replacement'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {isRTL
                      ? 'إلغاء وتعديل مجاني حتى 24 ساعة قبل موعد الاستلام'
                      : 'Free cancellation & modification up to 24h before pickup'}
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
                href={`/book?type=car&id=${car.id}`}
                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition"
              >
                {t('cars.book_car')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
