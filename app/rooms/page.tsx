"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { initialHotels } from '@/lib/seedData';
import { Hotel, Room } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { 
  Bed, 
  Users, 
  Check, 
  MapPin, 
  Hotel as HotelIcon
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface RoomWithHotel extends Room {
  hotel: Hotel;
}

export default function RoomsPage() {
  const { t, isRTL } = useLanguage();
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedBedType, setSelectedBedType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(400);

  // Flatten all rooms across all hotels
  const allRooms: RoomWithHotel[] = useMemo(() => {
    const list: RoomWithHotel[] = [];
    initialHotels.forEach(hotel => {
      hotel.rooms.forEach(room => {
        list.push({
          ...room,
          hotel
        });
      });
    });
    return list;
  }, []);

  const cities = [
    { key: 'All', labelEn: 'All', labelAr: 'الكل' },
    { key: 'Cairo', labelEn: 'Cairo', labelAr: 'القاهرة' },
    { key: 'Alexandria', labelEn: 'Alexandria', labelAr: 'الإسكندرية' },
    { key: 'Giza', labelEn: 'Giza', labelAr: 'الجيزة والأهرامات' },
    { key: 'Sharm El Sheikh', labelEn: 'Sharm El Sheikh', labelAr: 'شرم الشيخ' }
  ];

  const bedTypes = [
    { key: 'All', labelEn: 'All', labelAr: 'الكل' },
    { key: 'King', labelEn: 'King Bed', labelAr: 'سرير كينج ملكي' },
    { key: 'Queen', labelEn: 'Queen Bed', labelAr: 'سرير كوين مريح' },
    { key: 'Suite', labelEn: 'Royal Suite', labelAr: 'جناح ملكي فاخر' }
  ];

  const filteredRooms = useMemo(() => {
    return allRooms.filter(item => {
      if (selectedCity !== 'All' && item.hotel.city !== selectedCity) return false;
      if (selectedBedType !== 'All' && !item.bedSize.toLowerCase().includes(selectedBedType.toLowerCase()) && !item.name.toLowerCase().includes(selectedBedType.toLowerCase())) return false;
      if (item.price > maxPrice) return false;
      return true;
    });
  }, [allRooms, selectedCity, selectedBedType, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center sm:text-start">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
          {isRTL ? 'إقامات وغرف مختارة بعناية' : 'Handpicked Accommodations'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('hotels.available_rooms')}
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl">
          {isRTL 
            ? 'تصفح أجنحة النيل الملكية، وغرف المنتجعات الشاطئية، والأجنحة البانورامية المطلة على الأهرامات مع تأكيد فوري.'
            : 'Browse luxury rooms, Nile-view suites, and beachfront penthouses across Egypt with guaranteed best rates.'}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* City Filter */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">{t('hotels.filter_city')}</label>
          <div className="flex flex-wrap gap-2">
            {cities.map(c => (
              <button
                key={c.key}
                onClick={() => setSelectedCity(c.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCity === c.key
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {isRTL ? c.labelAr : c.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Bed Type Filter */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">{isRTL ? 'فئة السرير / الجناح' : 'Bed Configuration'}</label>
          <div className="flex flex-wrap gap-2">
            {bedTypes.map(bed => (
              <button
                key={bed.key}
                onClick={() => setSelectedBedType(bed.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedBedType === bed.key
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {isRTL ? bed.labelAr : bed.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Max Price Slider */}
        <div className="space-y-1.5 min-w-[200px]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">{isRTL ? 'الحد الأقصى للميزانية' : 'Max Budget'}</span>
            <span className="font-black text-amber-600">${maxPrice} {t('common.per_night')}</span>
          </div>
          <input
            type="range"
            min={80}
            max={400}
            step={20}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRooms.map((item, idx) => (
          <div 
            key={`${item.hotel.id}-${item.id}`}
            data-aos="fade-up"
            data-aos-delay={(idx % 6) * 100}
            className="group rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Room Image */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 start-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white flex items-center gap-1.5">
                  <HotelIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>{item.hotel.name}</span>
                </div>
                <div className="absolute bottom-3 end-3 bg-amber-500 text-slate-950 font-black text-xs px-3 py-1.5 rounded-xl shadow-lg">
                  {formatCurrency(item.price)} <span className="font-normal text-[10px]"> {t('common.per_night')}</span>
                </div>
              </div>

              {/* Room Details */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{item.hotel.city}{isRTL ? '، ' : ', '}{t('common.egypt')}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-600 transition">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600 border-y border-slate-100 py-3">
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-amber-500" />
                    <span>{item.bedSize}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-amber-500" />
                    <span>{isRTL ? `حتى ${item.maxPeople} ضيوف` : `Up to ${item.maxPeople} Guests`}</span>
                  </div>
                </div>

                {/* Amenities Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {item.options.slice(0, 3).map((opt, i) => (
                    <span 
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-[10px] font-medium text-slate-600"
                    >
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>{opt}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 pt-0 flex items-center gap-2">
              <Link
                href={`/hotels/${item.hotel.id}`}
                className="flex-1 py-2.5 text-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                {isRTL ? 'معاينة الفندق' : 'View Hotel'}
              </Link>
              <Link
                href={`/book?type=hotel&id=${item.hotel.id}&roomId=${item.id}`}
                className="flex-1 py-2.5 text-center rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow-md shadow-amber-500/20"
              >
                {t('common.book_now')}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="py-20 text-center space-y-4">
          <p className="text-slate-500 text-sm">{isRTL ? 'لا توجد غرف تطابق معايير التصفية الحالية.' : 'No rooms match your filter criteria.'}</p>
          <button
            onClick={() => { setSelectedCity('All'); setSelectedBedType('All'); setMaxPrice(400); }}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            {isRTL ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
          </button>
        </div>
      )}

      {/* Interactive Egyptian Map Section */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900">{isRTL ? 'مواقع الفنادق في جمهورية مصر العربية' : 'Hotel Locations Across Egypt'}</h3>
            <p className="text-xs text-slate-500">{isRTL ? 'جميع المنشآت تقع في مواقع حيوية بالقرب من النيل والمطارات والمعالم الأثرية.' : 'All properties are centrally located near major landmarks and airports.'}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-bold">
            {isRTL ? 'خريطة تفاعلية' : 'Live Coordinates'}
          </span>
        </div>

        <div className="rounded-2xl overflow-hidden h-[340px] border border-slate-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.60389542013!2d31.188423!3d30.0594838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296e8423bba!2sCairo%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            title="Cairo Luxury Hotel Cluster"
          />
        </div>
      </div>

    </div>
  );
}
