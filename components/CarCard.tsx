"use client";

import React from 'react';
import Link from 'next/link';
import { Car } from '@/types';
import { Users, Gauge, Star, Fuel, ArrowRight } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

export default function CarCard({ car, delay = 0 }: { car: Car; delay?: number }) {
  const { t } = useLanguage();
  const baseModel = car.models[0];
  const lowestPrice = Math.min(...car.models.map(m => m.price));

  return (
    <div 
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
    >
      <Link href={`/cars/${car.id}`} className="block relative h-56 w-full overflow-hidden bg-slate-100 p-4">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-amber-400">
          {car.type}
        </div>
        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-slate-800">{car.ratingValue}</span>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <Link href={`/cars/${car.id}`}>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
              {car.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-slate-500 line-clamp-2">
            {car.description}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <Users className="w-4 h-4 text-slate-400" />
              <span>{baseModel?.maxPeople || 5} {t('cars.guests_unit')}</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <Gauge className="w-4 h-4 text-slate-400" />
              <span>{t('cars.unlimited_km')}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">{t('common.starting_from')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{formatCurrency(lowestPrice)}</span>
              <span className="text-xs text-slate-500 font-medium">{t('common.per_day')}</span>
            </div>
          </div>

          <Link
            href={`/book?type=car&id=${car.id}`}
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
