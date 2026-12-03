"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Hotel, 
  Car, 
  Compass, 
  MessageSquare, 
  Phone, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck, 
  BookmarkCheck,
  Search,
  Bed,
  Globe
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: t('nav.home'), href: '/', icon: Hotel },
    { name: t('nav.hotels'), href: '/hotels', icon: Hotel },
    { name: t('nav.rooms'), href: '/rooms', icon: Bed },
    { name: t('nav.cars'), href: '/cars', icon: Car },
    { name: t('nav.tours'), href: '/tours', icon: Compass },
    { name: t('nav.reviews'), href: '/feedback', icon: MessageSquare },
    { name: t('nav.contact'), href: '/contact', icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-slate-800/80 shadow-lg text-white">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between gap-4 xl:gap-6 h-20">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
              <span className="text-navy-950 font-black text-xl tracking-tighter">NN</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-wide bg-gradient-to-r from-white via-slate-100 to-amber-400 bg-clip-text text-transparent whitespace-nowrap">
                {t('brand.name')}
              </span>
              <span className="hidden 2xl:block text-[10px] uppercase tracking-wider text-amber-400 font-semibold -mt-0.5 whitespace-nowrap">
                {t('brand.tagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center justify-center gap-1.5 2xl:gap-3 flex-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-2.5 2xl:px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <link.icon className="hidden 2xl:block w-4 h-4 opacity-80 shrink-0" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher + User Auth Controls */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-xs font-bold text-amber-400 border border-slate-700/80 flex items-center gap-2 transition shadow-sm whitespace-nowrap shrink-0"
              title="تغيير اللغة / Change Language"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t('nav.switch_lang')}</span>
            </button>

            {user ? (
              <div className="relative shrink-0">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700/80 transition shadow-inner whitespace-nowrap"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-navy-950 font-bold flex items-center justify-center text-xs shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-slate-200 max-w-[150px] truncate">
                    {user.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl py-2 z-50 text-slate-200 animate-in fade-in slide-in-from-top-2 duration-150"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400">{user.name}</p>
                      <p className="text-sm font-bold text-white truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold uppercase rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        {user.role}
                      </span>
                    </div>

                    <Link
                      href="/dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-slate-800 hover:text-amber-400 transition"
                    >
                      <BookmarkCheck className="w-4 h-4 text-amber-400" />
                      {t('nav.my_bookings')}
                    </Link>

                    {user.role === 'admin' && (
                      <Link
                        href="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-slate-800 hover:text-amber-400 transition"
                      >
                        <BookmarkCheck className="w-4 h-4 text-amber-400" />
                        {t('nav.admin_panel')}
                      </Link>
                    )}

                    <div className="border-t border-slate-800 my-1"></div>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="flex items-center gap-2.5 w-full text-left rtl:text-right px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
                    >
                      <LogOut className="w-4 h-4" />
                      {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition whitespace-nowrap"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] whitespace-nowrap"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex xl:hidden items-center shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-slate-900/98 px-4 pt-3 pb-6 space-y-2">
          
          {/* Mobile Language Switcher */}
          <div className="pb-2 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs text-slate-400 font-bold">{t('nav.language_label')}</span>
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-amber-400 border border-slate-700 flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{t('nav.switch_lang')}</span>
            </button>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-amber-400"
            >
              <link.icon className="w-5 h-5 text-amber-400" />
              {link.name}
            </Link>
          ))}

          <div className="border-t border-slate-800 pt-4 mt-2">
            {user ? (
              <div className="space-y-2">
                <div className="px-4 py-2 text-sm text-slate-400">
                  {user.name}
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-amber-400"
                >
                  <BookmarkCheck className="w-5 h-5 text-amber-400" />
                  {t('nav.my_bookings')}
                </Link>
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-amber-400"
                  >
                    <BookmarkCheck className="w-5 h-5 text-amber-400" />
                    {t('nav.admin_panel')}
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-medium text-red-400 hover:bg-red-500/10 text-left rtl:text-right"
                >
                  <LogOut className="w-5 h-5" />
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-white hover:bg-slate-700"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
