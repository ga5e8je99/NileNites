"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Car } from '@/types';
import CarCard from '@/components/CarCard';
import { Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

function CarsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialType = searchParams.get('type') || 'All';
  const { t, isRTL } = useLanguage();

  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(initialType);
  const [searchTerm, setSearchTerm] = useState(initialQuery);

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

  const types = [
    { key: 'All', labelEn: 'All', labelAr: 'الكل' },
    { key: 'Sedan', labelEn: 'Sedan', labelAr: 'سيدان فاخرة' },
    { key: 'Electric', labelEn: 'Electric', labelAr: 'كهربائية (EV)' },
    { key: 'Sports', labelEn: 'Sports', labelAr: 'رياضية كابورليه' },
    { key: 'SUV', labelEn: 'SUV', labelAr: 'دفع رباعي 4x4' }
  ];

  const filteredCars = cars.filter(c => {
    if (selectedType !== 'All' && !c.type.toLowerCase().includes(selectedType.toLowerCase())) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const match = c.name.toLowerCase().includes(q) || c.type.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center sm:text-start">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
          {t('cars.travel_comfort')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('cars.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl">
          {t('cars.subtitle')}
        </p>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full sm:w-auto">
          {types.map((item) => (
            <button
              key={item.key}
              onClick={() => setSelectedType(item.key)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
                selectedType === item.key
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {isRTL ? item.labelAr : item.labelEn}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'ابحث في أسطول السيارات...' : 'Filter car fleet...'}
            className="w-full ps-10 pe-4 py-2 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Fleet Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-500">{t('common.loading')}</p>
        </div>
      ) : filteredCars.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8">
          <p className="text-slate-500 text-sm">{isRTL ? 'لا توجد سيارات تطابق معايير البحث.' : 'No vehicles match your search criteria.'}</p>
          <button
            onClick={() => { setSelectedType('All'); setSearchTerm(''); }}
            className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            {isRTL ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCars.map((car, index) => (
            <CarCard key={car.id} car={car} delay={index * 100} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CarsPage() {
  const { t } = useLanguage();
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">{t('common.loading')}</div>}>
      <CarsContent />
    </Suspense>
  );
}
