"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Tour } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { 
  Compass, 
  Search, 
  ExternalLink,
  MapPin
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminToursPage() {
  const { t, isRTL } = useLanguage();
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tours');
      if (res.ok) {
        const data = await res.json();
        setTours(data.tours);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTours = tours.filter(tour => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      tour.name.toLowerCase().includes(q) ||
      tour.location.toLowerCase().includes(q) ||
      tour.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t('admin.tours')}
          </h2>
          <p className="text-xs text-slate-500">
            {isRTL ? `${tours.length} برامج سياحية وبواخر نيلية فاخرة في الأقصر وأسوان والقاهرة` : `${tours.length} curated cultural expeditions and luxury private cruises`}
          </p>
        </div>

        <Link
          href="/tours"
          target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-amber-400 text-xs font-bold hover:bg-slate-800 transition shadow-sm self-start sm:self-auto"
        >
          <span>{isRTL ? 'معاينة دليل الرحلات العام' : 'View Public Tours'}</span>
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
            placeholder={isRTL ? 'ابحث عن رحلة (كروز النيل، الأقصر، الأهرامات، أسوان...)' : 'Search tours by destination or title (Nile Cruise, Luxor, Pyramids...)'}
            className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Tours Grid */}
      {loading ? (
        <div className="p-16 text-center text-xs font-bold text-slate-400">
          {t('common.loading')}
        </div>
      ) : filteredTours.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-2">
          <Compass className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد رحلات مطابقة لمعايير البحث.' : 'No tours match your search.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTours.map((tour) => {
            const lowestPrice = Math.min(...tour.packages.map(p => p.price));
            return (
              <div
                key={tour.id}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition group flex flex-col sm:flex-row"
              >
                <div className="relative h-48 sm:h-auto sm:w-2/5 bg-slate-100 overflow-hidden shrink-0">
                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 start-3 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-bold text-white flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{tour.location}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition line-clamp-1">
                      {tour.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {tour.description}
                    </p>
                  </div>

                  {/* Highlights from packages */}
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">{t('tours.packages')}</span>
                    <div className="flex flex-wrap gap-1">
                      {tour.packages.slice(0, 3).map((pkg) => (
                        <span key={pkg.id} className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-900 text-[10px] font-medium border border-amber-500/20">
                          {pkg.type} ({pkg.duration})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{t('common.starting_from')}</span>
                      <div className="text-lg font-black text-slate-900">
                        {formatCurrency(lowestPrice)}
                        <span className="text-[11px] font-medium text-slate-400"> {t('common.per_package')}</span>
                      </div>
                    </div>

                    <Link
                      href={`/tours/${tour.id}`}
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
