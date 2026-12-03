"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Tour } from '@/types';
import TourCard from '@/components/TourCard';
import { Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

function ToursContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCity = searchParams.get('city') || 'All';
  const { t, isRTL } = useLanguage();

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [searchTerm, setSearchTerm] = useState(initialQuery);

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

  const cities = [
    { key: 'All', labelEn: 'All', labelAr: 'الكل' },
    { key: 'Giza', labelEn: 'Giza & Pyramids', labelAr: 'الجيزة والأهرامات' },
    { key: 'Luxor', labelEn: 'Luxor', labelAr: 'الأقصر' },
    { key: 'Aswan', labelEn: 'Aswan', labelAr: 'أسوان' }
  ];

  const filteredTours = tours.filter((tour) => {
    if (selectedCity !== 'All' && !tour.city.toLowerCase().includes(selectedCity.toLowerCase()) && !tour.location.toLowerCase().includes(selectedCity.toLowerCase())) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const match = tour.name.toLowerCase().includes(q) || tour.location.toLowerCase().includes(q) || tour.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center sm:text-start">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
          {t('tours.memories')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('tours.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl">
          {t('tours.subtitle')}
        </p>
      </div>

      {/* Destination Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full sm:w-auto">
          {cities.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedCity(c.key)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
                selectedCity === c.key
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {isRTL ? c.labelAr : c.labelEn}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'ابحث عن رحلات، كروز، مزارات...' : 'Search tours & cruises...'}
            className="w-full ps-10 pe-4 py-2 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Tours Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-500">{t('common.loading')}</p>
        </div>
      ) : filteredTours.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8">
          <p className="text-slate-500 text-sm">{isRTL ? 'لا توجد رحلات تطابق معايير البحث.' : 'No excursions match your search criteria.'}</p>
          <button
            onClick={() => { setSelectedCity('All'); setSearchTerm(''); }}
            className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            {isRTL ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} delay={index * 150} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ToursPage() {
  const { t } = useLanguage();
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">{t('common.loading')}</div>}>
      <ToursContent />
    </Suspense>
  );
}
