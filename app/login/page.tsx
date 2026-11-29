"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Lock, Mail, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { t, isRTL } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await login(email, password);
    if (!res.success) {
      setError(res.error || (isRTL ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid credentials'));
      setLoading(false);
    } else {
      router.push(res.user?.role === 'admin' ? '/admin' : '/dashboard');
    }
  };

  const handleQuickLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setLoading(true);
    setError('');

    const res = await login(demoEmail, demoPass);
    if (!res.success) {
      setError(res.error || (isRTL ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid credentials'));
      setLoading(false);
    } else {
      router.push(res.user?.role === 'admin' ? '/admin' : '/dashboard');
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      {/* Decorative luxury background shapes */}
      <div className="absolute top-0 end-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 start-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div 
        data-aos="zoom-in"
        data-aos-duration="600"
        className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-2xl relative z-10"
      >
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-slate-950 shadow-md">
              NN
            </div>
            <span className="font-extrabold text-2xl tracking-wide text-slate-900">{t('brand.name')}</span>
          </Link>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{t('auth.signin_title')}</h2>
          <p className="text-xs text-slate-500">{t('auth.signin_subtitle')}</p>
        </div>

        {/* Quick Demo Autofill */}
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-amber-900 mb-2">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>{t('auth.demo_access')}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('user@example.com', 'password123')}
              className="py-1.5 px-2 rounded-lg bg-white border border-amber-500/30 text-amber-950 font-bold hover:bg-amber-100 transition text-[11px] disabled:opacity-50"
            >
              {t('auth.demo_guest')}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('admin@nilenites.com', 'admin123')}
              className="py-1.5 px-2 rounded-lg bg-slate-900 text-amber-400 font-bold hover:bg-slate-800 transition text-[11px] disabled:opacity-50"
            >
              {t('auth.demo_admin')}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              {t('auth.email')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('auth.password')}
              </label>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-10 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-3.5 top-3 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? t('common.loading') : t('auth.signin_btn')}</span>
            <ArrowRight className="w-4 h-4 rtl-flip" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          {t('auth.no_account')}{' '}
          <Link href="/register" className="font-bold text-amber-600 hover:text-amber-700">
            {t('auth.create_account')}
          </Link>
        </div>

      </div>
    </div>
  );
}
