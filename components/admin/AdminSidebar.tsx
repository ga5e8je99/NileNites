"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { 
  LayoutDashboard, 
  CalendarCheck2, 
  Hotel, 
  Car, 
  Compass, 
  MessageSquare, 
  ExternalLink, 
  LogOut, 
  ChevronRight,
  X
} from 'lucide-react';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function AdminSidebar({ mobileOpen = false, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { isRTL, t } = useLanguage();

  const navItems = [
    {
      name: 'Overview',
      nameAr: 'نظرة عامة',
      href: '/admin',
      icon: LayoutDashboard,
      exact: true
    },
    {
      name: 'Bookings',
      nameAr: 'إدارة الحجوزات',
      href: '/admin/bookings',
      icon: CalendarCheck2,
      exact: false
    },
    {
      name: 'Hotels & Suites',
      nameAr: 'الفنادق والأجنحة',
      href: '/admin/hotels',
      icon: Hotel,
      exact: false
    },
    {
      name: 'Car Rentals',
      nameAr: 'أسطول السيارات',
      href: '/admin/cars',
      icon: Car,
      exact: false
    },
    {
      name: 'Tours & Cruises',
      nameAr: 'الرحلات النيلية',
      href: '/admin/tours',
      icon: Compass,
      exact: false
    },
    {
      name: 'Messages & Reviews',
      nameAr: 'الرسائل والتقييمات',
      href: '/admin/feedback',
      icon: MessageSquare,
      exact: false
    }
  ];

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const isActive = (href: string, exact: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 start-0 z-50 w-72 bg-slate-900 border-e border-slate-800 flex flex-col text-white transition-transform duration-300 ease-in-out
        ${mobileOpen 
          ? 'translate-x-0' 
          : (isRTL ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0')
        }
      `}>
        
        {/* Brand Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-slate-950 shadow-lg shadow-amber-500/20">
              NN
            </div>
            <div>
              <div className="font-extrabold text-base tracking-wide text-white flex items-center gap-1.5">
                <span>{isRTL ? 'نايل نايتس' : 'NileNites'}</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {isRTL ? 'الإدارة' : 'Admin'}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">{isRTL ? 'مركز التحكم التنفيذي' : 'Executive Control Center'}</p>
            </div>
          </Link>

          {/* Mobile Close Button */}
          {onCloseMobile && (
            <button 
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          <div className="px-3 mb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
            {isRTL ? 'الإدارة الرئيسية' : 'Main Management'}
          </div>

          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const Icon = item.icon;
            const label = isRTL ? item.nameAr : item.name;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`
                  flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 group
                  ${active 
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${active ? 'text-slate-950' : 'text-slate-400 group-hover:text-amber-400'}`} />
                  <span>{label}</span>
                </div>
                {active && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-950 rtl-flip" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Section: Website Link & User Info */}
        <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-950/40">
          
          {/* Back to Live Site Button */}
          <Link
            href="/"
            className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/60 transition"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-amber-400 rtl-flip" />
              <span>{t('admin.view_website')}</span>
            </div>
            <span className="text-[10px] text-slate-400">{isRTL ? 'عام' : 'Public'}</span>
          </Link>

          {/* User Profile Card */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-xs shrink-0">
                {user?.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user?.name || (isRTL ? 'مدير النظام' : 'Admin Manager')}</p>
                <p className="text-[10px] text-slate-400 truncate" dir="ltr">{user?.email || 'admin@nilenites.com'}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title={t('nav.logout')}
              className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition shrink-0"
            >
              <LogOut className="w-4 h-4 rtl-flip" />
            </button>
          </div>
        </div>

      </aside>
    </>
  );
}
