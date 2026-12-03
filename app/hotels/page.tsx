"use client";

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Hotel } from '@/types';
import HotelCard from '@/components/HotelCard';
import { Search, SlidersHorizontal, MapPin, Star, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

function HotelsContent() {
  const searchParams = useSearchParams();
  const initialCity = searchParams.get('city') || 'All';
  const initialQuery = searchParams.get('q') || '';
  const { t, isRTL } = useLanguage();

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating'>('recommended');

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

  const citiesList = useMemo(() => {
    const list = Array.from(new Set(hotels.map(h => h.city))).filter(Boolean);
    return ['All', ...list];
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    return hotels
      .filter((h) => {
        // City match
        if (selectedCity !== 'All' && h.city.toLowerCase() !== selectedCity.toLowerCase()) {
          return false;
        }
        // Search query match
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const match =
            h.name.toLowerCase().includes(q) ||
            h.location.toLowerCase().includes(q) ||
            h.description.toLowerCase().includes(q);
          if (!match) return false;
        }
        // Rating match
        if (selectedRating > 0 && h.ratingValue < selectedRating) {
          return false;
        }
        // Price match
        if (h.priceFrom > maxPrice) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceFrom - b.priceFrom;
        if (sortBy === 'price-desc') return b.priceFrom - a.priceFrom;
        if (sortBy === 'rating') return b.ratingValue - a.ratingValue;
        return 0; // recommended
      });
  }, [hotels, selectedCity, searchTerm, selectedRating, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCity('All');
    setSelectedRating(0);
    setMaxPrice(500);
    setSortBy('recommended');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-10 text-center sm:text-start">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
          {t('hotels.curated')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('hotels.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl">
          {t('hotels.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-black text-slate-900 text-base">
                <SlidersHorizontal className="w-5 h-5 text-amber-500" />
                <span>{isRTL ? 'تصفية الفنادق' : 'Filter Stays'}</span>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-slate-400 hover:text-amber-600 flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3.5 h-3.5 rtl-flip" />
                <span>{isRTL ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {isRTL ? 'اسم الفندق أو المنطقة' : 'Hotel Name or Area'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute start-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isRTL ? 'مثل: الأهرامات، الزمالك...' : 'e.g. Pyramids, Zamalek...'}
                  className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* City Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t('hotels.filter_city')}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {citiesList.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCity(c)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedCity === c
                        ? 'bg-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {c === 'All' ? (isRTL ? 'الكل' : 'All') : c}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Star Rating */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {isRTL ? 'الحد الأدنى للتقييم' : 'Minimum Rating'}
              </label>
              <div className="space-y-1.5">
                {[
                  { label: isRTL ? 'جميع التقييمات' : 'All Ratings', value: 0 },
                  { label: isRTL ? '4.8+ نجوم (استثنائي)' : '4.8+ Stars (Superb)', value: 4.8 },
                  { label: isRTL ? '4.5+ نجوم (رائع جداً)' : '4.5+ Stars (Very Good)', value: 4.5 },
                  { label: isRTL ? '4.0+ نجوم (جيد جداً)' : '4.0+ Stars (Good)', value: 4.0 },
                ].map((item) => (
                  <label key={item.value} className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer hover:text-slate-900">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === item.value}
                      onChange={() => setSelectedRating(item.value)}
                      className="accent-amber-500"
                    />
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{item.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                <span>{isRTL ? 'الحد الأقصى للسعر' : 'Max Price'}</span>
                <span className="text-amber-600">${maxPrice} {t('common.per_night')}</span>
              </div>
              <input
                type="range"
                min="80"
                max="500"
                step="20"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>$80</span>
                <span>$250</span>
                <span>$500+</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Hotels Results Grid */}
        <main className="lg:col-span-3 space-y-6">
          {/* Results Bar */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm font-bold text-slate-700">
              {isRTL ? `عرض ${filteredHotels.length} فندق ومنتجع` : `Showing ${filteredHotels.length} accommodations`}
            </span>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-semibold">{isRTL ? 'ترتيب حسب:' : 'Sort by:'}</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="recommended">{isRTL ? 'الموصى به' : 'Recommended'}</option>
                <option value="price-asc">{isRTL ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price-desc">{isRTL ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="rating">{isRTL ? 'الأعلى تقييماً' : 'Highest Rating'}</option>
              </select>
            </div>
          </div>

          {/* Cards List / Grid */}
          {loading ? (
            <div className="py-24 text-center">
              <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm text-slate-500">{t('common.loading')}</p>
            </div>
          ) : filteredHotels.length === 0 ? (
            <div className="py-20 text-center rounded-3xl bg-white border border-dashed border-slate-300 p-8 space-y-3">
              <MapPin className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">{t('hotels.no_results')}</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {isRTL ? 'جرب توسيع نطاق السعر، أو البحث عن مدينة أخرى، أو إعادة تعيين عوامل التصفية.' : 'Try expanding your price range, searching for another city, or resetting your filters.'}
              </p>
              <button
                onClick={resetFilters}
                className="mt-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
              >
                {isRTL ? 'إعادة تعيين الفلاتر' : 'Reset All Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredHotels.map((hotel, index) => (
                <HotelCard key={hotel.id} hotel={hotel} delay={index * 100} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function HotelsPage() {
  const { t } = useLanguage();
  return (
    <Suspense fallback={
      <div className="py-32 text-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500">{t('common.loading')}</p>
      </div>
    }>
      <HotelsContent />
    </Suspense>
  );
}
