"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Hotel, Car, Compass, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function HeroSearch() {
  const router = useRouter();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'hotels' | 'cars' | 'tours'>('hotels');
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();

    if (activeTab === 'hotels') {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      router.push(`/hotels${q ? `?${params.toString()}` : ''}`);
    } else if (activeTab === 'cars') {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      router.push(`/cars${q ? `?${params.toString()}` : ''}`);
    } else if (activeTab === 'tours') {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      router.push(`/tours${q ? `?${params.toString()}` : ''}`);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Form Box with integrated tabs */}
      <div className="bg-white/95 backdrop-blur-xl p-4 sm:p-6 rounded-3xl shadow-2xl border border-white/50">
        
        {/* Navigation Tabs - Inside the form */}
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              setActiveTab('hotels');
              setQuery('');
            }}
            className={`flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'hotels'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 font-black'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Hotel className="w-4 h-4" />
            <span>{t('search.tab_hotels')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('cars');
              setQuery('');
            }}
            className={`flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'cars'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 font-black'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>{t('search.tab_cars')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('tours');
              setQuery('');
            }}
            className={`flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'tours'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 font-black'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{t('search.tab_tours')}</span>
          </button>
        </div>

        {/* Clean Unified Search Bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 sm:py-3.5 focus-within:border-amber-500 focus-within:bg-white transition-all">
            <Search className="w-5 h-5 text-slate-400 ms-1 me-3 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'hotels'
                  ? t('search.placeholder_hotels')
                  : activeTab === 'cars'
                  ? t('search.placeholder_cars')
                  : t('search.placeholder_tours')
              }
              className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center gap-2 flex-shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>
              {activeTab === 'hotels' ? t('search.btn_hotels') : activeTab === 'cars' ? t('search.btn_cars') : t('search.btn_tours')}
            </span>
          </button>
        </form>

      </div>
    </div>
  );
}
