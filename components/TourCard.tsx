"use client";

import React from 'react';
import Link from 'next/link';
import { Tour } from '@/types';
import { MapPin, Clock, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

export default function TourCard({ tour, delay = 0 }: { tour: Tour; delay?: number }) {
  const { t } = useLanguage();
  const lowestPrice = Math.min(...tour.packages.map(p => p.price));
  const basePackage = tour.packages[0];

  return (
    <div 
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
    >
      <Link href={`/tours/${tour.id}`} className="block relative h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-white text-xs font-bold">{tour.ratingValue}</span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
          <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            {tour.location}
          </span>
          <span className="flex items-center gap-1 bg-amber-500/90 text-slate-950 font-bold px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            {basePackage?.duration}
          </span>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <Link href={`/tours/${tour.id}`}>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
              {tour.name}
            </h3>
          </Link>
          <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {tour.description}
          </p>

          <div className="mt-4 p-3 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>{t('tours.pharaonic_highlight')}</span>
            </div>
            <p className="mt-1 text-slate-600 line-clamp-1">{basePackage?.highlights}</p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">{t('common.starting_from')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{formatCurrency(lowestPrice)}</span>
              <span className="text-xs text-slate-500 font-medium">{t('common.per_package')}</span>
            </div>
          </div>

          <Link
            href={`/book?type=tour&id=${tour.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white text-xs font-bold transition shadow-md shadow-slate-900/10"
          >
            <span>{t('common.book_now')}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
