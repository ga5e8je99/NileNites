"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Booking } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { 
  BookmarkCheck, 
  MapPin, 
  Ban, 
  Printer
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { t, isRTL } = useLanguage();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'hotel' | 'car' | 'tour'>('all');
  const [selectedBookingForVoucher, setSelectedBookingForVoucher] = useState<Booking | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, [user, isLoading]);

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);
      setLoadError('');
      const url = user ? `/api/bookings?userId=${user.id}` : '/api/bookings';
      const res = await fetch(url);
      if (!res.ok) throw new Error('load failed');
      const data = await res.json();
      setBookings(data.bookings);
    } catch (err) {
      console.error(err);
      setLoadError(isRTL ? 'تعذر تحميل الحجوزات. حاول مرة أخرى.' : 'Could not load your bookings. Please try again.');
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm(isRTL ? 'هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟' : 'Are you sure you want to cancel this reservation?')) {
      return;
    }
    setCancellingId(bookingId);

    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled' })
      });

      if (res.ok) {
        setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      } else {
        alert(isRTL ? 'تعذر إلغاء الحجز' : 'Could not cancel booking');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = bookings.filter(b => {
    if (activeTab === 'all') return true;
    return b.type === activeTab;
  });

  if (isLoading) {
    return (
      <div className="py-32 text-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  if (!user && bookings.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
          <BookmarkCheck className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">{t('auth.signin_title')}</h2>
        <p className="text-sm text-slate-500">
          {isRTL ? 'سجل دخولك الآن للوصول إلى قسائم حجوزاتك الفندقية وأسطول السيارات والرحلات النيلية.' : 'Sign in to access your confirmed hotel vouchers, car hire reservations, and private Nile cruise itineraries.'}
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md"
          >
            {t('nav.login')}
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider"
          >
            {t('hotels.explore_all')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Profile Header */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{user?.name || (isRTL ? 'نزيل مميز' : 'Valued Guest')}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-[10px] uppercase border border-amber-500/30">
                {user?.role === 'admin' ? (isRTL ? 'مدير نظام' : 'ADMIN') : (isRTL ? 'نزيل نايل نايتس' : 'Guest')}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">{user?.email || 'NileNites Traveler'}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-center">
          <div className="p-3 px-5 rounded-2xl bg-slate-800/80 border border-slate-700">
            <span className="text-xs text-slate-400 block">{t('dash.stats_total')}</span>
            <span className="text-xl font-black text-amber-400">{bookings.length}</span>
          </div>
          <div className="p-3 px-5 rounded-2xl bg-slate-800/80 border border-slate-700">
            <span className="text-xs text-slate-400 block">{t('dash.stats_active')}</span>
            <span className="text-xl font-black text-emerald-400">
              {bookings.filter(b => b.status === 'confirmed').length} {isRTL ? 'مؤكدة' : 'Confirmed'}
            </span>
          </div>
        </div>
      </div>

      {/* Bookings Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">{isRTL ? 'حجوزاتي ومسارات الرحلات' : 'My Itineraries & Bookings'}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{isRTL ? 'إدارة ومتابعة الحجوزات الحالية والسابقة وقسائم الإقامة.' : 'Manage your upcoming and past reservations.'}</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-slate-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'all' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('common.all')} ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab('hotel')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'hotel' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('search.tab_hotels')}
            </button>
            <button
              onClick={() => setActiveTab('car')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'car' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('search.tab_cars')}
            </button>
            <button
              onClick={() => setActiveTab('tour')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'tour' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('search.tab_tours')}
            </button>
          </div>
        </div>

        {/* Bookings List */}
        {loadError ? (
          <div role="alert" className="p-6 text-center rounded-3xl bg-red-50 border border-red-200 text-red-700 text-xs space-y-3">
            <p>{loadError}</p>
            <button onClick={fetchBookings} className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold">{isRTL ? 'إعادة المحاولة' : 'Try again'}</button>
          </div>
        ) : loadingBookings ? (
          <div className="py-16 text-center">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-xs text-slate-500">{t('common.loading')}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white border border-dashed border-slate-300 space-y-3">
            <BookmarkCheck className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">{t('dash.no_bookings')}</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {t('dash.book_first')}
            </p>
            <Link
              href="/"
              className="inline-block mt-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
            >
              {t('hotels.explore_all')}
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((b) => (
              <div
                key={b.id}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={b.itemImage}
                      alt={b.itemName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-amber-600 uppercase">
                        {b.id}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        b.status === 'confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : b.status === 'pending'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-red-50 text-red-600 border border-red-200'
                      }`}>
                        {b.status === 'confirmed' ? (isRTL ? 'مؤكد' : 'Confirmed') : b.status === 'pending' ? (isRTL ? 'قيد المراجعة' : 'Pending') : (isRTL ? 'ملغي' : 'Cancelled')}
                      </span>
                      {b.status !== 'cancelled' && (
                        <span className="text-[10px] font-bold text-slate-500">
                          {b.paymentStatus === 'paid' ? (isRTL ? 'تم الدفع' : 'Paid') : b.paymentStatus === 'failed' ? (isRTL ? 'الدفع مرفوض' : 'Payment rejected') : (isRTL ? 'الدفع لم يُؤكد بعد' : 'Payment not verified')}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{b.itemName}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      <span>{b.itemLocation}</span>
                    </p>

                    <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                      <span className="font-semibold text-slate-800">
                        {b.details.roomName || b.details.carModel || b.details.tourPackage}
                      </span>
                      <span>•</span>
                      <span>{b.details.startDate} {b.details.endDate ? `${isRTL ? 'إلى' : 'to'} ${b.details.endDate}` : ''}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Actions */}
                <div className="flex sm:flex-col md:flex-row items-center justify-between md:justify-end gap-4 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="text-start md:text-end">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{t('book.total_amount')}</span>
                    <span className="text-xl font-black text-slate-900">{formatCurrency(b.totalPrice)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedBookingForVoucher(b)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{t('dash.view_voucher')}</span>
                    </button>

                    {b.status !== 'cancelled' && (
                      <button
                        onClick={() => handleCancelBooking(b.id)}
                        disabled={cancellingId === b.id}
                        className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Ban className="w-3.5 h-3.5" />
                        <span>{cancellingId === b.id ? (isRTL ? 'جاري الإلغاء...' : 'Cancelling...') : t('common.cancel')}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Voucher Modal */}
      {selectedBookingForVoucher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl relative space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-black text-slate-950 text-sm">
                  NN
                </div>
                <h3 className="text-lg font-black text-slate-900">{selectedBookingForVoucher.status === 'confirmed' ? (isRTL ? 'قسيمة الحجز' : 'Booking Voucher') : (isRTL ? 'طلب حجز (غير مؤكد)' : 'Booking Request (not confirmed)')}</h3>
              </div>
              <button
                onClick={() => setSelectedBookingForVoucher(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                {t('common.close')}
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
                <span className="font-bold text-slate-600">{t('book.voucher_code')}:</span>
                <span className="font-mono font-black text-amber-600 text-sm">{selectedBookingForVoucher.id}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 font-bold uppercase block">{isRTL ? 'الخدمة / الفندق' : 'Property / Service'}</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedBookingForVoucher.itemName}</p>
                  <p className="text-slate-500">{selectedBookingForVoucher.itemLocation}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block">{isRTL ? 'النزيل الأساسي' : 'Primary Traveler'}</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedBookingForVoucher.userName}</p>
                  <p className="text-slate-500">{selectedBookingForVoucher.userEmail}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <span className="text-slate-400 font-bold uppercase block">{t('common.date')}</span>
                  <p className="font-semibold text-slate-800 mt-0.5">
                    {selectedBookingForVoucher.details.startDate} {selectedBookingForVoucher.details.endDate ? `${isRTL ? 'إلى' : 'to'} ${selectedBookingForVoucher.details.endDate}` : ''}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block">{t('book.total_amount')}</span>
                  <p className="font-black text-slate-900 text-base mt-0.5">
                    {formatCurrency(selectedBookingForVoucher.totalPrice)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>{t('book.print_btn')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
