"use client";

import React from 'react';
import Link from 'next/link';
import { Hotel } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { formatCurrency } from '@/lib/utils';
import { Star, MapPin, Users, Check, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function HotelDetailClient({ hotel }: { hotel: Hotel }) {
  const { isRTL, t } = useLanguage();

  const gallery =
    hotel.galleryImages && hotel.galleryImages.length > 0
      ? hotel.galleryImages
      : [hotel.image];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <Link
          href="/hotels"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4 rtl-flip" />
          <span>{isRTL ? 'العودة إلى جميع الفنادق' : 'Back to All Hotels'}</span>
        </Link>
        <span className="text-xs text-slate-400 font-medium">
          {hotel.city} &gt; {hotel.name}
        </span>
      </div>

      {/* Hotel Title & Badges */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 font-bold text-xs border border-amber-500/20">
              {isRTL ? 'فخامة مصرية 5 نجوم' : '5-Star Egyptian Luxury'}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="text-xs font-bold text-slate-800">{hotel.ratingValue}</span>
              <span className="text-xs text-slate-400 font-normal">
                ({hotel.reviewCount} {isRTL ? 'تقييم موثق' : 'verified reviews'})
              </span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {hotel.name}
          </h1>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{hotel.address}</span>
          </div>
        </div>

        <div className="text-start md:text-end">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block">
            {t('common.starting_from')}
          </span>
          <div className="flex items-baseline gap-1 justify-start md:justify-end">
            <span className="text-3xl sm:text-4xl font-black text-slate-900">
              {formatCurrency(hotel.priceFrom)}
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              {t('common.per_night')}
            </span>
          </div>
        </div>
      </div>

      {/* Photo Showcase Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[420px] rounded-3xl overflow-hidden shadow-lg border border-slate-200">
        <div className="md:col-span-2 h-full overflow-hidden bg-slate-100 relative">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute bottom-4 start-4 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs font-semibold">
            {isRTL ? 'إطلالة بانورامية شاملة' : 'Panoramic View'}
          </div>
        </div>
        <div className="hidden md:flex flex-col gap-4 h-full">
          {gallery.slice(1, 3).map((imgUrl, i) => (
            <div key={i} className="flex-1 overflow-hidden bg-slate-100 relative">
              <img
                src={imgUrl}
                alt={`${hotel.name} detail ${i}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
          {gallery.length <= 1 && (
            <div className="flex-1 overflow-hidden bg-slate-100 relative">
              <img
                src="https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px"
                alt="Suite interior"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Overview & Amenities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-3">
              {isRTL ? 'عن هذا الفندق' : 'About Property'}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {hotel.description}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900 mb-4">
              {t('hotels.amenities')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {hotel.amenities.map((amenity, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-sm"
                >
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AVAILABLE ROOMS */}
          <div className="pt-6 border-t border-slate-200">
            <div className="mb-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
                {t('hotels.available_rooms')}
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                {t('book.select_room')}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isRTL
                  ? 'الأسعار تشمل كافة الضرائب وخدمة الواي فاي فائق السرعة وتأكيد الحجز الفوري.'
                  : 'Rates include all taxes, high-speed Wi-Fi, and instant booking confirmation.'}
              </p>
            </div>

            <div className="space-y-6">
              {hotel.rooms.map((room) => (
                <div
                  key={room.id}
                  className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col md:flex-row gap-6 items-center"
                >
                  <div className="w-full md:w-56 h-44 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-3 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{room.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span>
                          {isRTL
                            ? `حتى ${room.maxPeople} ضيوف`
                            : `Up to ${room.maxPeople} Guests`}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      <strong>{isRTL ? 'فئة السرير:' : 'Bed Type:'}</strong> {room.bedSize}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {room.options.map((opt, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-800 text-[11px] font-semibold border border-amber-500/20"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <div>
                        <span className="text-2xl font-black text-slate-900">
                          {formatCurrency(room.price)}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          {' '}{t('common.per_night')}
                        </span>
                      </div>

                      <Link
                        href={`/book?type=hotel&id=${hotel.id}&roomId=${room.id}`}
                        className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition"
                      >
                        {isRTL ? 'احجز الغرفة الآن' : 'Book Room Now'}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info Card */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm sticky top-28 space-y-6">
            <h3 className="text-lg font-bold text-slate-900">
              {isRTL ? 'ملخص وضمانات الحجز' : 'Booking Summary & Guarantees'}
            </h3>

            <div className="p-4 rounded-2xl bg-slate-50 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>{isRTL ? 'موعد تسجيل الوصول:' : 'Check-in Time:'}</span>
                <span className="font-bold text-slate-800">
                  {isRTL ? '2:00 ظهراً' : '2:00 PM'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>{isRTL ? 'موعد تسجيل المغادرة:' : 'Check-out Time:'}</span>
                <span className="font-bold text-slate-800">
                  {isRTL ? '12:00 ظهراً' : '12:00 PM'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>{isRTL ? 'سياسة الإلغاء:' : 'Cancellation Policy:'}</span>
                <span className="font-bold text-emerald-600">
                  {isRTL ? 'مجاني حتى 24 ساعة قبل الموعد' : 'Free up to 24h before arrival'}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>
                  {isRTL
                    ? 'تأكيد فوري برمز QR وقسيمة حجز رسمية'
                    : 'Instant confirmation with official QR voucher'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>
                  {isRTL
                    ? 'مشروب ترحيبي فاخر وخدمة كونسيرج 24/7'
                    : 'Complimentary welcome drink & 24/7 concierge'}
                </span>
              </div>
            </div>

            <Link
              href={`/book?type=hotel&id=${hotel.id}`}
              className="w-full block text-center py-3.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg"
            >
              {isRTL
                ? `احجز الآن — تبدأ من ${formatCurrency(hotel.priceFrom)}`
                : `Book Now — From ${formatCurrency(hotel.priceFrom)}`}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
