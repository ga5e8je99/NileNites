"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Booking, Hotel, Car, Tour } from '@/types';
import { formatCurrency } from '@/lib/utils';
import AdminCatalog from '@/components/AdminCatalog';

type Tab = 'bookings' | 'hotels' | 'cars' | 'tours' | 'messages';
type Msg = { id: string; name: string; email: string; subject: string; message: string; createdAt: string };

const statusStyle: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
};

export default function AdminPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { isRTL } = useLanguage();
  const L = (ar: string, en: string) => (isRTL ? ar : en);

  const [tab, setTab] = useState<Tab>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('pending');
  const [busyId, setBusyId] = useState('');
  const [proof, setProof] = useState<Booking | null>(null);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) router.replace('/login?redirect=/admin');
  }, [user, isLoading, router]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [b, m] = await Promise.all([fetch('/api/admin/bookings'), fetch('/api/contact')]);
      if (!b.ok) throw new Error('bookings');
      setBookings((await b.json()).bookings);
      if (m.ok) setMessages((await m.json()).messages);
    } catch {
      setError(L('تعذر تحميل البيانات. تأكد من الاتصال بقاعدة البيانات.', 'Could not load data. Check the database connection.'));
    } finally {
      setLoading(false);
    }
  }, [isRTL]);

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user, load]);

  const update = async (id: string, patch: { status?: string; paymentStatus?: string }) => {
    setBusyId(id);
    setError('');
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'failed');
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...data.booking, hasPaymentProof: b.hasPaymentProof } : b)));
    } catch (e: any) {
      setError(e.message || L('فشل التحديث', 'Update failed'));
    } finally {
      setBusyId('');
    }
  };

  const openProof = async (b: Booking) => {
    setProof({ ...b, paymentProof: undefined });
    try {
      const res = await fetch(`/api/admin/bookings/${b.id}`);
      const data = await res.json();
      if (res.ok) setProof(data.booking);
    } catch { /* keep modal without image */ }
  };

  const counts = useMemo(() => ({
    all: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  }), [bookings]);
  const shown = bookings.filter((b) => filter === 'all' || b.status === filter);

  if (isLoading || !user || user.role !== 'admin') {
    return <div className="py-32 text-center text-sm text-slate-500">{L('جاري التحميل...', 'Loading...')}</div>;
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'bookings', label: `${L('الحجوزات', 'Bookings')}${counts.pending ? ` (${counts.pending})` : ''}` },
    { id: 'hotels', label: L('الفنادق', 'Hotels') },
    { id: 'cars', label: L('السيارات', 'Cars') },
    { id: 'tours', label: L('الرحلات', 'Tours') },
    { id: 'messages', label: `${L('الرسائل', 'Messages')} (${messages.length})` },
  ];

  const methodLabel = (m: string) => (m === 'instapay' ? 'InstaPay' : m === 'vodafone_cash' ? 'Vodafone Cash' : L('نقداً عند الوصول', 'Cash on arrival'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">{L('لوحة الإدارة', 'Admin panel')}</h1>
          <p className="text-xs text-slate-500">{L('راجع الدفع ثم أكّد الحجز، وأدر الفنادق والسيارات والرحلات.', 'Check payments, confirm bookings, and manage hotels, cars and tours.')}</p>
        </div>
        <button onClick={load} className="self-start px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold">
          {L('تحديث', 'Refresh')}
        </button>
      </div>

      <div className="flex gap-1.5 p-1 rounded-2xl bg-white border border-slate-200 overflow-x-auto" role="tablist">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            role="tab"
            aria-selected={tab === tb.id}
            onClick={() => setTab(tb.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${tab === tb.id ? 'bg-amber-500 text-slate-950' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">{error}</div>
      )}

      {tab === 'bookings' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['pending', 'confirmed', 'cancelled', 'all'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${filter === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                {f === 'pending' ? L('قيد المراجعة', 'Pending') : f === 'confirmed' ? L('مؤكدة', 'Confirmed') : f === 'cancelled' ? L('ملغية', 'Cancelled') : L('الكل', 'All')} ({counts[f]})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-xs text-slate-500">{L('جاري التحميل...', 'Loading...')}</div>
          ) : shown.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white border border-dashed border-slate-300 text-sm text-slate-500">
              {L('لا توجد حجوزات هنا.', 'No bookings here.')}
            </div>
          ) : (
            <div className="space-y-3">
              {shown.map((b) => (
                <div key={b.id} className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-amber-600">{b.id}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${statusStyle[b.status]}`}>
                        {b.status === 'pending' ? L('قيد المراجعة', 'Pending') : b.status === 'confirmed' ? L('مؤكد', 'Confirmed') : L('ملغي', 'Cancelled')}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">
                        {b.paymentStatus === 'paid' ? L('تم الدفع', 'Paid') : b.paymentStatus === 'failed' ? L('الدفع مرفوض', 'Payment rejected') : L('الدفع لم يُؤكد', 'Payment not verified')}
                      </span>
                    </div>
                    <span className="text-lg font-black text-slate-900">{formatCurrency(b.totalPrice)}</span>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 text-xs text-slate-600">
                    <div>
                      <p className="font-bold text-slate-900">{b.itemName}</p>
                      <p>{b.details.roomName || b.details.carModel || b.details.tourPackage}</p>
                      <p>{b.details.startDate}{b.details.endDate ? ` → ${b.details.endDate}` : ''}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{b.userName}</p>
                      <p dir="ltr" className="text-start">{b.userPhone}</p>
                      <p className="break-all">{b.userEmail}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{methodLabel(b.paymentMethod)}</p>
                      {b.paymentReference && <p dir="ltr" className="text-start font-mono">{b.paymentReference}</p>}
                      {b.hasPaymentProof && (
                        <button onClick={() => openProof(b)} className="text-amber-600 font-bold underline">{L('عرض صورة التحويل', 'View screenshot')}</button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {b.status !== 'confirmed' && (
                      <button disabled={busyId === b.id} onClick={() => update(b.id, { status: 'confirmed' })} className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50">
                        {b.paymentMethod === 'cash_on_arrival' ? L('تأكيد الحجز', 'Confirm booking') : L('تأكيد الدفع والحجز', 'Confirm payment & booking')}
                      </button>
                    )}
                    {b.paymentMethod !== 'cash_on_arrival' && b.paymentStatus !== 'failed' && b.status !== 'cancelled' && (
                      <button disabled={busyId === b.id} onClick={() => update(b.id, { paymentStatus: 'failed' })} className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold disabled:opacity-50">
                        {L('الدفع غير صحيح', 'Payment not received')}
                      </button>
                    )}
                    {b.status !== 'cancelled' && (
                      <button
                        disabled={busyId === b.id}
                        onClick={() => { if (confirm(L('إلغاء هذا الحجز؟', 'Cancel this booking?'))) update(b.id, { status: 'cancelled' }); }}
                        className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold disabled:opacity-50"
                      >
                        {L('إلغاء الحجز', 'Cancel booking')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'hotels' && <AdminCatalog kind="hotels" />}
      {tab === 'cars' && <AdminCatalog kind="cars" />}
      {tab === 'tours' && <AdminCatalog kind="tours" />}

      {tab === 'messages' && (
        <div className="space-y-3">
          {messages.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white border border-dashed border-slate-300 text-sm text-slate-500">{L('لا توجد رسائل.', 'No messages.')}</div>
          ) : messages.map((m) => (
            <div key={m.id} className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between gap-2"><b className="text-slate-900">{m.name}</b><span className="text-slate-400">{new Date(m.createdAt).toLocaleString()}</span></div>
              <p className="text-slate-500 break-all">{m.email} · {m.subject}</p>
              <p className="text-slate-700 whitespace-pre-wrap">{m.message}</p>
            </div>
          ))}
        </div>
      )}

      {proof && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" role="dialog" aria-modal="true" onClick={() => setProof(null)}>
          <div className="w-full max-w-md rounded-3xl bg-white p-5 space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <b className="text-sm">{proof.id}</b>
              <button onClick={() => setProof(null)} className="text-xs font-bold text-slate-500">{L('إغلاق', 'Close')}</button>
            </div>
            {proof.paymentProof ? (
              <img src={proof.paymentProof} alt="" className="w-full max-h-[70vh] object-contain rounded-xl border" />
            ) : (
              <p className="text-xs text-slate-500 py-10 text-center">{L('جاري تحميل الصورة...', 'Loading image...')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
