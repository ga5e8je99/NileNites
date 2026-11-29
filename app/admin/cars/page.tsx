"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Car } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { 
  Car as CarIcon, 
  Search, 
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminCarsPage() {
  const { t, isRTL } = useLanguage();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/cars');
      if (res.ok) {
        const data = await res.json();
        setCars(data.cars);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCars = cars.filter(c => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.models.some(m => m.type.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t('admin.cars')}
          </h2>
          <p className="text-xs text-slate-500">
            {isRTL ? `${cars.length} فئات وسيارات فاخرة متاحة للتنقلات الملكية والتأجير` : `${cars.length} premium vehicle series available for VIP transfers and rentals`}
          </p>
        </div>

        <Link
          href="/cars"
          target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-amber-400 text-xs font-bold hover:bg-slate-800 transition shadow-sm self-start sm:self-auto"
        >
          <span>{isRTL ? 'معاينة أسطول السيارات العام' : 'View Public Fleet'}</span>
          <ExternalLink className="w-3.5 h-3.5 rtl-flip" />
        </Link>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'ابحث في أسطول السيارات (تيسلا، بي إم دبليو، مرسيدس، بورش...)' : 'Search cars by brand (Tesla, BMW, Mercedes, Porsche...)'}
            className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Cars Grid */}
      {loading ? (
        <div className="p-16 text-center text-xs font-bold text-slate-400">
          {t('common.loading')}
        </div>
      ) : filteredCars.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-2">
          <CarIcon className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد سيارات مطابقة لبحثك.' : 'No vehicles match your search.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => {
            const lowestPrice = Math.min(...car.models.map(m => m.price));
            return (
              <div
                key={car.id}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition group flex flex-col"
              >
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 start-3 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-bold text-amber-400 border border-amber-500/30">
                    {car.name}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition">
                      {car.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {car.description}
                    </p>
                  </div>

                  {/* Available Models */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400">{t('cars.trims')}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {car.models.map((m) => (
                        <span key={m.type} className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-700">
                          {m.type} ({formatCurrency(m.price)} {t('common.per_day')})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{t('common.starting_from')}</span>
                      <div className="text-lg font-black text-slate-900">
                        {formatCurrency(lowestPrice)}
                        <span className="text-[11px] font-medium text-slate-400"> {t('common.per_day')}</span>
                      </div>
                    </div>

                    <Link
                      href={`/cars/${car.id}`}
                      target="_blank"
                      className="p-2 px-3 rounded-xl bg-slate-100 hover:bg-amber-500 hover:text-slate-950 text-slate-600 font-bold transition flex items-center gap-1 text-xs"
                    >
                      <span>{t('common.inspect')}</span>
                      <ExternalLink className="w-3.5 h-3.5 rtl-flip" />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
