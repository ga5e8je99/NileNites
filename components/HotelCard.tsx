"use client";

import React from 'react';
import Link from 'next/link';
import { Hotel } from '@/types';
import { MapPin, Star, ArrowRight, Wifi } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

export default function HotelCard({ hotel, delay = 0 }: { hotel: Hotel; delay?: number }) {
  const { t } = useLanguage();

  return (
    <div 
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Image Container with Badges */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-slate-700/50">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-white text-xs font-bold">{hotel.ratingValue}</span>
          <span className="text-slate-400 text-[10px]">({hotel.reviewCount})</span>
        </div>

        {/* Location Tag */}
        <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 flex items-center gap-1.5 text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>{hotel.location}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
            {hotel.name}
          </h3>
          <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {hotel.description}
          </p>

          {/* Amenities Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-slate-100 text-slate-600 border border-slate-200"
              >
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="px-2 py-1 text-[11px] font-semibold text-slate-400">
                +{hotel.amenities.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">{t('common.starting_from')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{formatCurrency(hotel.priceFrom)}</span>
              <span className="text-xs text-slate-500 font-medium">{t('common.per_night')}</span>
            </div>
          </div>

          <Link
            href={`/hotels/${hotel.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white text-xs font-bold transition shadow-md shadow-slate-900/10 group-hover:shadow-amber-500/20"
          >
            <span>{t('common.view_details')}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
