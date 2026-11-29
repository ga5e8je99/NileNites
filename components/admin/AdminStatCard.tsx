"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface AdminStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  color?: 'amber' | 'emerald' | 'blue' | 'purple';
}

export default function AdminStatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'amber'
}: AdminStatCardProps) {
  const colorMap = {
    amber: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-600',
      border: 'border-amber-200/80',
      iconBg: 'bg-amber-500 text-slate-950'
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-600',
      border: 'border-emerald-200/80',
      iconBg: 'bg-emerald-500 text-white'
    },
    blue: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-600',
      border: 'border-blue-200/80',
      iconBg: 'bg-blue-500 text-white'
    },
    purple: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-600',
      border: 'border-purple-200/80',
      iconBg: 'bg-purple-500 text-white'
    }
  };

  const scheme = colorMap[color];

  return (
    <div className={`p-6 rounded-2xl bg-white border ${scheme.border} shadow-sm hover:shadow-md transition-shadow relative overflow-hidden`}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{value}</p>
          {subtitle && (
            <p className="text-xs text-slate-400 font-medium">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${scheme.iconBg} shadow-sm`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-600">
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}
