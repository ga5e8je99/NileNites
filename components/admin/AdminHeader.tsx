"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  ShieldCheck, 
  Globe
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void;
}

export default function AdminHeader({ onOpenMobileSidebar }: AdminHeaderProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { language, toggleLanguage, isRTL, t } = useLanguage();

  const getPageTitle = () => {
    if (pathname === '/admin') return isRTL ? 'نظرة عامة على الإدارة التنفيذية' : 'Executive Dashboard Overview';
    if (pathname?.includes('/admin/bookings')) return isRTL ? 'إدارة وتأكيد الحجوزات' : 'Reservations & Bookings Management';
    if (pathname?.includes('/admin/hotels')) return isRTL ? 'مخزون الفنادق والأجنحة الفاخرة' : 'Hotels & Luxury Suites Inventory';
    if (pathname?.includes('/admin/cars')) return isRTL ? 'أسطول السيارات الفارهة والليموزين' : 'Car Fleet & Limousines';
    if (pathname?.includes('/admin/tours')) return isRTL ? 'الرحلات النيلية والمزارات الفرعونية' : 'Nile Cruises & Excursions';
    if (pathname?.includes('/admin/feedback')) return isRTL ? 'استفسارات الضيوف وتقييماتهم' : 'Guest Inquiries & Reviews';
    return isRTL ? 'لوحة تحكم النظام' : 'Admin Console';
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
            {isRTL ? 'إدارة الإقامات الفندقية والسياحة الفاخرة في مصر' : 'NileNites Luxury Stays & Travel Management'}
          </p>
        </div>
      </div>

      {/* Right: Language Switcher, Status Pill & Profile */}
      <div className="flex items-center gap-3">
        
        {/* Language Switcher */}
        <button
          onClick={toggleLanguage}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
        >
          <Globe className="w-4 h-4 text-amber-500" />
          <span>{language === 'ar' ? 'English 🇬🇧' : 'العربية 🇪🇬'}</span>
        </button>

        {/* System Online Live Pulse */}
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t('admin.system_live')}</span>
        </div>

        {/* Admin Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span className="hidden md:inline">{user?.name || (isRTL ? 'مدير النظام' : 'Admin Manager')}</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 ms-1">
            {user?.role || 'ADMIN'}
          </span>
        </div>
      </div>
    </header>
  );
}
