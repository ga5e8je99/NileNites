"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CitySlide {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  cityParam: string;
}

const cities: CitySlide[] = [
  {
    nameEn: "Sharm El-Sheikh",
    nameAr: "شرم الشيخ",
    titleEn: "Sun-Kissed Red Sea Paradise",
    titleAr: "فردوس البحر الأحمر المشمس",
    taglineEn: "Coral Reefs & Luxury Resorts",
    taglineAr: "الشعاب المرجانية والمنتجعات الفاخرة",
    descriptionEn: "Dive into crystal-clear waters, explore vibrant coral reefs, relax on pristine private beaches, and indulge in world-class water sports surrounded by Sinai mountain vistas.",
    descriptionAr: "استمتع بالمياه الفيروزية الصافية، واستكشف الشعاب المرجانية النابضة بالحياة، واسترخِ على شواطئ المنتجعات الخاصة المحاطة بسحر جبال سيناء.",
    image: "https://www.zubludiving.com/images/Egypt-Red-Sea/Sharm-North/Sharm-El-Sheikh-Hurghada-Dahab-banner.jpg",
    cityParam: "Sharm El Sheikh"
  },
  {
    nameEn: "Cairo",
    nameAr: "القاهرة",
    titleEn: "The Timeless Capital",
    titleAr: "العاصمة الخالدة وأصالة التاريخ",
    taglineEn: "Historic Minarets & River Nile Vistas",
    taglineAr: "مآذن التاريخ العريق وإطلالات النيل الساحرة",
    descriptionEn: "Immerse yourself in ancient wonders, wander through the historic Khan el-Khalili bazaar, and witness the majesty of the Nile from luxury five-star palaces.",
    descriptionAr: "عش أصالة التاريخ بين أسواق خان الخليلي التاريخية، وشاهد عظمة نهر النيل الخالد من شرفات القصور والفنادق الـ 5 نجوم الفاخرة.",
    image: "https://www.crossegyptchallenge.com/wp-content/uploads/2022/07/cairo01.jpg",
    cityParam: "Cairo"
  },
  {
    nameEn: "Giza Plateau",
    nameAr: "هضبة الجيزة والأهرامات",
    titleEn: "Ancient Wonder of the World",
    titleAr: "عجيبة العالم القديمة الخالدة",
    taglineEn: "Home of the Great Pyramids & Sphinx",
    taglineAr: "موطن الأهرامات العظيمة وأبو الهول الأسطوري",
    descriptionEn: "Witness the monumental legacy of Khufu, Khafre, and the enigmatic Sphinx. Enjoy private desert camel rides at sunset and luxury suites overlooking the monuments.",
    descriptionAr: "شاهد الإرث الأسطوري لأهرامات خوفو وخفرع، واستمتع بجولات الخيول الصحراوية عند الغروب مع إقامة ملكية في أجنحة تطل مباشرة على الأهرامات.",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80",
    cityParam: "Giza"
  },
  {
    nameEn: "Alexandria",
    nameAr: "الإسكندرية",
    titleEn: "The Mediterranean Gem",
    titleAr: "عروس البحر الأبيض المتوسط",
    taglineEn: "Sea Breezes, Corniche & Ancient Library",
    taglineAr: "نسيم البحر، الكورنيش ومكتبة الإسكندرية",
    descriptionEn: "Stroll along the historic Mediterranean Corniche, explore the Catacombs and Citadel of Qaitbay, and savor world-famous fresh coastal seafood.",
    descriptionAr: "تنزه على كورنيش البحر الأبيض المتوسط، واستكشف قلعة قايتباي ومكتبة الإسكندرية العريقة، وتذوق أشهى المأكولات البحرية الطازجة.",
    image: "https://encrypted-tbn0.gstatic.com/images/ANd9GcT5qTSGCLtNA1N0glGkUaZs8Zr9rnftSsQ6Mg&s",
    cityParam: "Alexandria"
  },
  {
    nameEn: "Luxor",
    nameAr: "الأقصر",
    titleEn: "World's Greatest Open-Air Museum",
    titleAr: "أعظم متحف مفتوح في العالم",
    taglineEn: "Valley of the Kings & Karnak Temple",
    taglineAr: "وادي الملوك ومعابد الكرنك العظيمة",
    descriptionEn: "Step into the eternal realm of the Pharaohs. Witness the monumental grandeur of Karnak, fly over Luxor at sunrise in a hot air balloon, and embark on luxury Nile cruises.",
    descriptionAr: "انطلق إلى عالم الفراعنة الخالد، وعش متعة ركوب المنطاد الهوائي الساخن عند شروق الشمس، وأبحر في رحلات كروز النيل الفاخرة بين الأقصر وأسوان.",
    image: "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg",
    cityParam: "Luxor"
  }
];

const AUTO_SLIDE_MS = 4500;

export default function DestinationSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { language, t, isRTL } = useLanguage();

  const prevSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev === 0 ? cities.length - 1 : prev - 1));
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev === cities.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <div
      className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sliding Carousel Track */}
      <div className="relative h-[480px] sm:h-[540px] w-full overflow-hidden">
        <div className="h-full w-full overflow-hidden" dir="ltr">
          <div
            className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translateX(-${currentIdx * 100}%)` }}
          >
            {cities.map((slide, idx) => {
              const isActive = idx === currentIdx;
              const cityName = language === 'ar' ? slide.nameAr : slide.nameEn;
              const cityTagline = language === 'ar' ? slide.taglineAr : slide.taglineEn;
              const cityDesc = language === 'ar' ? slide.descriptionAr : slide.descriptionEn;

              return (
                <div
                  key={slide.cityParam}
                  dir={isRTL ? 'rtl' : 'ltr'}
                  className="relative w-full h-full shrink-0 overflow-hidden"
                >
                  <img
                    src={slide.image}
                    alt={cityName}
                    className={`w-full h-full object-cover brightness-75 transition-transform duration-[4500ms] ease-out ${
                      isActive ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-slate-950/80 via-slate-950/20 to-transparent" />

                  {/* Content Overlay with Staggered Entrance Animation */}
                  <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end max-w-2xl">
                    <div
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3 backdrop-blur-md w-max transition-all duration-700 delay-100 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{t('dest.badge')}</span>
                    </div>

                    <h3
                      className={`text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md transition-all duration-700 delay-150 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                      }`}
                    >
                      {cityName}
                    </h3>

                    <p
                      className={`text-amber-400 font-semibold text-sm sm:text-base mt-1 transition-all duration-700 delay-200 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                      }`}
                    >
                      {cityTagline}
                    </p>

                    <p
                      className={`mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl transition-all duration-700 delay-300 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                      }`}
                    >
                      {cityDesc}
                    </p>

                    <div
                      className={`mt-6 flex items-center gap-4 transition-all duration-700 delay-[350ms] ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                      }`}
                    >
                      <Link
                        href={`/hotels?city=${encodeURIComponent(slide.cityParam)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/20 hover:scale-[1.02]"
                      >
                        <span>{t('dest.explore_hotels')} ({cityName})</span>
                        <ArrowRight className="w-4 h-4 rtl-flip" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 end-6 flex items-center gap-2 z-10">
          <button
            onClick={isRTL ? nextSlide : prevSlide}
            aria-label="Previous destination"
            className="w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white backdrop-blur-md border border-slate-700/80 flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 rtl-flip" />
          </button>
          <button
            onClick={isRTL ? prevSlide : nextSlide}
            aria-label="Next destination"
            className="w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white backdrop-blur-md border border-slate-700/80 flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <ChevronRight className="w-6 h-6 rtl-flip" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute top-6 end-6 hidden md:flex items-center gap-2 z-10">
          {cities.map((city, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${
                idx === currentIdx ? 'w-9 bg-amber-400 shadow-sm shadow-amber-400/50' : 'w-2 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to ${city.nameEn}`}
            />
          ))}
        </div>

        {/* Animated Auto-play Progress Bar */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10 z-20">
          <div
            key={`${currentIdx}-${isPaused}`}
            className="h-full bg-gradient-to-r from-amber-500 to-amber-300 origin-left"
            style={{
              animation: isPaused ? 'none' : `destProgress ${AUTO_SLIDE_MS}ms linear forwards`,
              width: isPaused ? '0%' : undefined,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes destProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
