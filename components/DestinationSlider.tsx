"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from 'lucide-react';

interface CitySlide {
  name: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  cityParam: string;
}

const cities: CitySlide[] = [
  {
    name: "Sharm El-Sheikh",
    title: "Sun-Kissed Red Sea Paradise",
    tagline: "Coral Reefs & Luxury Resorts",
    description: "Dive into crystal-clear waters, explore vibrant coral reefs, relax on pristine private beaches, and indulge in world-class water sports surrounded by Sinai mountain vistas.",
    image: "https://www.zubludiving.com/images/Egypt-Red-Sea/Sharm-North/Sharm-El-Sheikh-Hurghada-Dahab-banner.jpg",
    cityParam: "Sharm El Sheikh"
  },
  {
    name: "Cairo",
    title: "The Timeless Capital",
    tagline: "Historic Minarets & River Nile Vistas",
    description: "Immerse yourself in ancient wonders, wander through the historic Khan el-Khalili bazaar, and witness the majesty of the Nile from luxury five-star palaces.",
    image: "https://www.crossegyptchallenge.com/wp-content/uploads/2022/07/cairo01.jpg",
    cityParam: "Cairo"
  },
  {
    name: "Giza Plateau",
    title: "Ancient Wonder of the World",
    tagline: "Home of the Great Pyramids & Sphinx",
    description: "Witness the monumental legacy of Khufu, Khafre, and the enigmatic Sphinx. Enjoy private desert camel rides at sunset and luxury suites overlooking the monuments.",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80",
    cityParam: "Giza"
  },
  {
    name: "Alexandria",
    title: "The Mediterranean Gem",
    tagline: "Sea Breezes, Corniche & Ancient Library",
    description: "Stroll along the historic Mediterranean Corniche, explore the Catacombs and Citadel of Qaitbay, and savor world-famous fresh coastal seafood.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5qTSGCLtNA1N0glGkUaZs8Zr9rnftSsQ6Mg&s",
    cityParam: "Alexandria"
  },
  {
    name: "Luxor",
    title: "World's Greatest Open-Air Museum",
    tagline: "Valley of the Kings & Karnak Temple",
    description: "Step into the eternal realm of the Pharaohs. Witness the monumental grandeur of Karnak, fly over Luxor at sunrise in a hot air balloon, and embark on luxury Nile cruises.",
    image: "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg",
    cityParam: "Luxor"
  }
];

export default function DestinationSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev === 0 ? cities.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev === cities.length - 1 ? 0 : prev + 1));
  };

  const current = cities[currentIdx];

  return (
    <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
      {/* Background Image with Overlay */}
      <div className="relative h-[480px] sm:h-[540px] w-full overflow-hidden">
        <img
          src={current.image}
          alt={current.name}
          className="w-full h-full object-cover transition-all duration-700 brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent"></div>

        {/* Content Overlay */}
        <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3 backdrop-blur-md w-max">
            <MapPin className="w-3.5 h-3.5" />
            <span>Top Egyptian Destination</span>
          </div>

          <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
            {current.name}
          </h3>
          <p className="text-amber-400 font-semibold text-sm sm:text-base mt-1">
            {current.tagline}
          </p>

          <p className="mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
            {current.description}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <Link
              href={`/hotels?city=${encodeURIComponent(current.cityParam)}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/20"
            >
              <span>Explore {current.name} Hotels</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
          <button
            onClick={prevSlide}
            aria-label="Previous destination"
            className="w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white backdrop-blur-md border border-slate-700/80 flex items-center justify-center transition shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next destination"
            className="w-12 h-12 rounded-2xl bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white backdrop-blur-md border border-slate-700/80 flex items-center justify-center transition shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnails indicator */}
        <div className="absolute top-6 right-6 hidden md:flex items-center gap-2 z-10">
          {cities.map((city, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentIdx ? 'w-8 bg-amber-400' : 'w-2 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to ${city.name}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
