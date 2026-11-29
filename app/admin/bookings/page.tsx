"use client";

import React, { useState, useEffect } from 'react';
import { Booking } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  Calendar, 
  Search, 
  CheckCircle2, 
  XCircle, 
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminBookingsPage() {
  const { t, isRTL } = useLanguage();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'pending' | 'cancelled'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'hotel' | 'car' | 'tour'>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/bookings');
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: 'confirmed' | 'cancelled') => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredBookings = bookings.filter(b => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (typeFilter !== 'all' && b.type !== typeFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        b.id.toLowerCase().includes(q) ||
        b.userName.toLowerCase().includes(q) ||
        b.itemName.toLowerCase().includes(q) ||
        b.userEmail.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {isRTL ? 'إدارة وتأكيد حجوزات النزلاء' : 'Guest Reservations Management'}
          </h2>
          <p className="text-xs text-slate-500">
            {isRTL ? `إجمالي ${bookings.length} حجز فندقي وسيارات ورحلات نيلية` : `Total of ${bookings.length} reservations across hotels, cars, and Nile tours`}
          </p>
        </div>

        <button
          onClick={fetchBookings}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-amber-500' : ''}`} />
          <span>{isRTL ? 'تحديث القائمة' : 'Refresh List'}</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isRTL ? 'ابحث باسم النزيل، البريد، رقم الحجز #ID، أو الفندق...' : 'Search by Guest name, email, booking #ID, or item...'}
              className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {[
              { key: 'all', labelEn: 'All', labelAr: 'الكل' },
              { key: 'confirmed', labelEn: 'Confirmed', labelAr: 'مؤكدة' },
              { key: 'pending', labelEn: 'Pending', labelAr: 'قيد الانتظار' },
              { key: 'cancelled', labelEn: 'Cancelled', labelAr: 'ملغاة' },
            ].map((s) => (
              <button
                key={s.key}
                onClick={() => setStatusFilter(s.key as any)}
                className={`
                  px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors whitespace-nowrap
                  ${statusFilter === s.key 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
                `}
              >
                {isRTL ? s.labelAr : s.labelEn}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1.5">
            <select
              value={typeFilter}
              onChange={(e: any) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white focus:outline-none focus:border-amber-500"
            >
              <option value="all">{isRTL ? 'جميع الخدمات' : 'All Types'}</option>
              <option value="hotel">{isRTL ? 'الفنادق فقط' : 'Hotels Only'}</option>
              <option value="car">{isRTL ? 'السيارات فقط' : 'Cars Only'}</option>
              <option value="tour">{isRTL ? 'الرحلات فقط' : 'Tours Only'}</option>
            </select>
          </div>

        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-xs font-bold text-slate-400">
            {t('common.loading')}
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد حجوزات تطابق عوامل التصفية الحالية.' : 'No bookings match your filter criteria.'}</p>
            <p className="text-xs text-slate-400">{isRTL ? 'جرب تعديل كلمات البحث أو الفلاتر المحددة.' : 'Try adjusting your search terms or filters.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-6 text-start">{isRTL ? 'رقم الحجز والنوع' : 'ID & Type'}</th>
                  <th className="py-3.5 px-6 text-start">{t('admin.client')}</th>
                  <th className="py-3.5 px-6 text-start">{isRTL ? 'الخدمة / الفندق' : 'Item Reserved'}</th>
                  <th className="py-3.5 px-6 text-start">{isRTL ? 'التواريخ والنزلاء' : 'Dates & Guests'}</th>
                  <th className="py-3.5 px-6 text-start">{t('book.total_amount')}</th>
                  <th className="py-3.5 px-6 text-start">{t('common.status')}</th>
                  <th className="py-3.5 px-6 text-end">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono text-[11px]">
                      <span className="font-bold text-slate-900">#{b.id.slice(-6)}</span>
                      <div className="capitalize text-[10px] text-amber-600 font-bold">{b.type}</div>
                      <div className="text-[10px] text-slate-400">{formatDate(b.createdAt)}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900">{b.userName}</div>
                      <div className="text-[11px] text-slate-500" dir="ltr">{b.userEmail}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900">{b.itemName}</div>
                      {b.details?.roomName && (
                        <div className="text-[10px] text-slate-500">{b.details.roomName}</div>
                      )}
                      {b.details?.carModel && (
                        <div className="text-[10px] text-slate-500">{b.details.carModel}</div>
                      )}
                      {b.details?.tourPackage && (
                        <div className="text-[10px] text-slate-500">{b.details.tourPackage}</div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <div>{isRTL ? 'وصول:' : 'In:'} <span className="font-semibold text-slate-800">{b.details?.startDate || formatDate(b.createdAt)}</span></div>
                      {b.details?.endDate && (
                        <div>{isRTL ? 'مغادرة:' : 'Out:'} <span className="font-semibold text-slate-800">{b.details.endDate}</span></div>
                      )}
                      <div className="text-[10px] text-slate-400">{b.details?.guests || 1} {isRTL ? 'ضيوف' : 'Guest(s)'}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-black text-sm text-slate-900">{formatCurrency(b.totalPrice)}</div>
                      <div className="text-[10px] text-emerald-600 font-bold capitalize">
                        {isRTL ? `مدفوع عبر ${b.paymentMethod || 'بطاقة'}` : `Paid via ${b.paymentMethod || 'card'}`}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`
                        inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider
                        ${b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 
                          b.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                          'bg-amber-100 text-amber-800'}
                      `}>
                        {b.status === 'confirmed' ? (isRTL ? 'مؤكد' : 'confirmed') :
                         b.status === 'cancelled' ? (isRTL ? 'ملغي' : 'cancelled') :
                         (isRTL ? 'قيد الانتظار' : 'pending')}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-end">
                      <div className="flex items-center justify-end gap-2">
                        {b.status !== 'confirmed' && (
                          <button
                            disabled={updatingId === b.id}
                            onClick={() => handleUpdateStatus(b.id, 'confirmed')}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] transition flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t('admin.confirm_action')}</span>
                          </button>
                        )}
                        {b.status !== 'cancelled' && (
                          <button
                            disabled={updatingId === b.id}
                            onClick={() => handleUpdateStatus(b.id, 'cancelled')}
                            className="px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-bold text-[11px] transition flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>{t('admin.cancel_action')}</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
