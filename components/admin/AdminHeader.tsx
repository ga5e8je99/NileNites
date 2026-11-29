"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  ShieldCheck, 
  Clock, 
  Activity, 
  Search
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void;
}

export default function AdminHeader({ onOpenMobileSidebar }: AdminHeaderProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const getPageTitle = () => {
    if (pathname === '/admin') return 'Executive Dashboard Overview';
    if (pathname?.includes('/admin/bookings')) return 'Reservations & Bookings Management';
    if (pathname?.includes('/admin/hotels')) return 'Hotels & Luxury Suites Inventory';
    if (pathname?.includes('/admin/cars')) return 'Car Fleet & Limousines';
    if (pathname?.includes('/admin/tours')) return 'Nile Cruises & Excursions';
    if (pathname?.includes('/admin/feedback')) return 'Guest Inquiries & Reviews';
    return 'Admin Console';
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8">
      {/* Left: Mobile Menu + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobileSidebar}
          className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden transition"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>{getPageTitle()}</span>
          </h1>
          <p className="text-[11px] text-slate-500 hidden sm:block">
            NileNites Luxury Stays & Travel Management
          </p>
        </div>
      </div>

      {/* Right: Status Pill & Profile */}
      <div className="flex items-center gap-3">
        {/* System Online Live Pulse */}
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>System Live</span>
        </div>

        {/* Admin Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span className="hidden md:inline">{user?.name || 'Admin Manager'}</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 ml-1">
            {user?.role || 'ADMIN'}
          </span>
        </div>
      </div>
    </header>
  );
}
