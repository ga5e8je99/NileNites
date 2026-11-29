"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Hotel } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { 
  Hotel as HotelIcon, 
  MapPin, 
  Star, 
  Search, 
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminHotelsPage() {
  const { t, isRTL } = useLanguage();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('All');

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/hotels');
      if (res.ok) {
        const data = await res.json();
        setHotels(data.hotels);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cities = ['All', ...Array.from(new Set(hotels.map(h => h.city)))];

  const filteredHotels = hotels.filter(h => {
    if (cityFilter !== 'All' && h.city !== cityFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        h.name.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t('admin.hotels')}
          </h2>
          <p className="text-xs text-slate-500">
            {isRTL ? `${hotels.length} فندق ومنتجع 5 نجوم معتمد في مصر` : `${hotels.length} verified 5-star properties across Egypt`}
          </p>
        </div>

        <Link
          href="/hotels"
          target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-amber-400 text-xs font-bold hover:bg-slate-800 transition shadow-sm self-start sm:self-auto"
        >
          <span>{isRTL ? 'معاينة دليل الفنادق العام' : 'View Public Directory'}</span>
          <ExternalLink className="w-3.5 h-3.5 rtl-flip" />
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'ابحث عن فندق بالاسم أو الموقع أو المدينة...' : 'Search hotels by name, location, or city...'}
            className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setCityFilter(city)}
              className={`
                px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap
                ${cityFilter === city 
                  ? 'bg-amber-500 text-slate-950 shadow-sm' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
              `}
            >
              {city === 'All' ? (isRTL ? 'الكل' : 'All') : city}
            </button>
          ))}
        </div>
      </div>

      {/* Hotels Grid */}
      {loading ? (
        <div className="p-16 text-center text-xs font-bold text-slate-400">
          {t('common.loading')}
        </div>
      ) : filteredHotels.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-2">
          <HotelIcon className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد فنادق مطابقة لمعايير البحث.' : 'No hotels match your search.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition group flex flex-col"
            >
              {/* Hotel Image */}
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 end-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-black text-amber-400 border border-amber-500/30 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{hotel.ratingValue}</span>
                </div>
                <div className="absolute bottom-3 start-3 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-bold text-white flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span>{hotel.city}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition line-clamp-1">
                    {hotel.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {hotel.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">{t('common.starting_from')}</span>
                    <div className="text-lg font-black text-slate-900">
                      {formatCurrency(hotel.priceFrom)}
                      <span className="text-[11px] font-medium text-slate-400"> {t('common.per_night')}</span>
                    </div>
                  </div>

                  <Link
                    href={`/hotels/${hotel.id}`}
                    target="_blank"
                    className="p-2 px-3 rounded-xl bg-slate-100 hover:bg-amber-500 hover:text-slate-950 text-slate-600 font-bold transition flex items-center gap-1 text-xs"
                    title="View Hotel Page"
                  >
                    <span>{t('common.inspect')}</span>
                    <ExternalLink className="w-3.5 h-3.5 rtl-flip" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
