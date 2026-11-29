"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, isLoading } = useAuth();
  const { t, isRTL } = useLanguage();

  // If loading, show a clean luxury spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-slate-950 mx-auto animate-pulse">
            NN
          </div>
          <p className="text-xs font-bold text-amber-400 tracking-wider uppercase">
            {isRTL ? 'جاري تحميل لوحة تحكم إدارة نايل نايتس...' : 'Loading NileNites Admin Console...'}
          </p>
        </div>
      </div>
    );
  }

  // If not admin, provide access notice with 1-click admin login option
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white tracking-tight">
              {isRTL ? 'يتطلب صلاحيات مدير النظام' : 'Admin Access Required'}
            </h2>
            <p className="text-xs text-slate-400">
              {isRTL ? 'هذه المنطقة مخصصة فقط لإدارة نايل نايتس وفريق العمليات المعتمد.' : 'This area is restricted to authorized NileNites management and operations staff.'}
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <Link
              href="/login?redirect=/admin"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2"
            >
              <span>{isRTL ? 'تسجيل الدخول كمسؤول نظام' : 'Sign In as Administrator'}</span>
              <ArrowRight className="w-4 h-4 rtl-flip" />
            </Link>

            <Link
              href="/"
              className="block text-xs font-bold text-slate-400 hover:text-white transition"
            >
              {isRTL ? 'العودة إلى موقع نايل نايتس العام' : 'Return to NileNites Main Site'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Persistent / Responsive Sidebar */}
      <AdminSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="lg:ps-72 flex flex-col min-h-screen">
        <AdminHeader
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
