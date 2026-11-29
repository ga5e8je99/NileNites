"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Booking } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import AdminStatCard from '@/components/admin/AdminStatCard';
import { 
  DollarSign, 
  Users, 
  Hotel, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Car,
  Compass,
  ArrowRight,
  Clock,
  ExternalLink
} from 'lucide-react';

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<any>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [resStats, resBookings] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/bookings')
      ]);

      if (resStats.ok) {
        const data = await resStats.json();
        setStats(data.stats);
      }
      if (resBookings.ok) {
        const data = await resBookings.json();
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
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const recentBookings = bookings.slice(0, 5);

  return (
    <div className="space-y-8">
      
      {/* Top Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30 inline-block">
            Executive Summary
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Welcome to NileNites Admin Control
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Monitor real-time hospitality reservations, luxury fleet dispatch, Nile cruise bookings, and guest service metrics across Cairo, Luxor, Aswan, and Sharm El-Sheikh.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <AdminStatCard
          title="Total Gross Revenue"
          value={stats ? formatCurrency(stats.totalRevenue) : '$0'}
          subtitle="All confirmed and active bookings"
          icon={DollarSign}
          trend="+18.4% vs last period"
          color="emerald"
        />
        <AdminStatCard
          title="Total Reservations"
          value={stats?.totalBookings ?? bookings.length}
          subtitle={`${stats?.confirmedCount ?? 0} confirmed, ${stats?.pendingCount ?? 0} pending`}
          icon={Calendar}
          trend={`${stats?.confirmedCount ?? 0} confirmed`}
          color="amber"
        />
        <AdminStatCard
          title="Hotels & Suites"
          value={stats?.totalHotels ?? 8}
          subtitle="5-Star luxury properties"
          icon={Hotel}
          color="blue"
        />
        <AdminStatCard
          title="Fleet & Nile Cruises"
          value={(stats?.totalCars ?? 5) + (stats?.totalTours ?? 4)}
          subtitle="Luxury sedans & private cruise vessels"
          icon={Compass}
          color="purple"
        />
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Link
          href="/admin/bookings"
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-amber-400 transition group flex items-center justify-between"
        >
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition">
              Manage Bookings
            </h3>
            <p className="text-xs text-slate-500">Filter, confirm, or cancel reservations</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/hotels"
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-amber-400 transition group flex items-center justify-between"
        >
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition">
              Hotels & Suites Inventory
            </h3>
            <p className="text-xs text-slate-500">Inspect room categories, cities & rates</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/feedback"
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-amber-400 transition group flex items-center justify-between"
        >
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition">
              Reviews & Inquiries
            </h3>
            <p className="text-xs text-slate-500">Guest testimonials and contact messages</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-slate-900">Latest Guest Reservations</h3>
            <p className="text-xs text-slate-500">Most recent bookings across Egypt</p>
          </div>
          <Link
            href="/admin/bookings"
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition"
          >
            <span>View All ({bookings.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400">
            Loading reservations...
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">
            No bookings recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-6">ID & Type</th>
                  <th className="py-3 px-6">Guest</th>
                  <th className="py-3 px-6">Item Booked</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Amount</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-mono text-[11px] text-slate-500">
                      <span className="font-bold text-slate-900">#{b.id.slice(-6)}</span>
                      <div className="capitalize text-[10px] text-amber-600 font-bold">{b.type}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900">{b.userName}</div>
                      <div className="text-[10px] text-slate-400">{b.userEmail}</div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-900">
                      {b.itemName}
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {b.details?.startDate || formatDate(b.createdAt)}
                    </td>
                    <td className="py-4 px-6 font-black text-slate-900">
                      {formatCurrency(b.totalPrice)}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`
                        inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider
                        ${b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 
                          b.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                          'bg-amber-100 text-amber-800'}
                      `}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {b.status !== 'confirmed' && (
                          <button
                            disabled={updatingId === b.id}
                            onClick={() => handleUpdateStatus(b.id, 'confirmed')}
                            className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition"
                            title="Confirm Booking"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {b.status !== 'cancelled' && (
                          <button
                            disabled={updatingId === b.id}
                            onClick={() => handleUpdateStatus(b.id, 'cancelled')}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                            title="Cancel Booking"
                          >
                            <XCircle className="w-4 h-4" />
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
