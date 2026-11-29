"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Tour } from '@/types';
import TourCard from '@/components/TourCard';
import { Search } from 'lucide-react';

function ToursContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCity = searchParams.get('city') || 'All';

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

  const cities = ['All', 'Giza', 'Luxor', 'Aswan'];

  const filteredTours = tours.filter((t) => {
    if (selectedCity !== 'All' && !t.city.toLowerCase().includes(selectedCity.toLowerCase()) && !t.location.toLowerCase().includes(selectedCity.toLowerCase())) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const match = t.name.toLowerCase().includes(q) || t.location.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center sm:text-left">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
          Pharaonic Wonders
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Private Guided Tours &amp; Nile Cruises
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl">
          Walk in the footsteps of ancient Pharaohs. Expert Egyptologist guides, private luxury transport, and 5-star Nile River cruise liners.
        </p>
      </div>

      {/* Destination Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full sm:w-auto">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCity(c)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
                selectedCity === c
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tours & cruises..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Tours Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-500">Loading pharaonic expeditions...</p>
        </div>
      ) : filteredTours.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8">
          <p className="text-slate-500 text-sm">No excursions match your search criteria.</p>
          <button
            onClick={() => { setSelectedCity('All'); setSearchTerm(''); }}
            className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Reset Filters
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
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">Loading tours...</div>}>
      <ToursContent />
    </Suspense>
  );
}
