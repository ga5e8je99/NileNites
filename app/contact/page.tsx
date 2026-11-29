"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t, isRTL } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || (isRTL ? 'فشل إرسال الرسالة' : 'Failed to transmit message'));
      }

      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setError(err.message || (isRTL ? 'حدث خطأ أثناء إرسال الرسالة' : 'Error transmitting message'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block">
          {isRTL ? 'كونسيرج VIP وخدمة الضيوف 24/7' : '24/7 VIP Concierge & Support'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('contact.title')}
        </h1>
        <p className="text-slate-500 text-sm">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact Info Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-8 shadow-xl">
            <div>
              <h3 className="text-xl font-bold text-white">{isRTL ? 'المقر الرئيسي لنايل نايتس' : 'NileNites Headquarters'}</h3>
              <p className="text-xs text-slate-400 mt-1">{isRTL ? 'فريق الضيافة المصرية الملكي' : 'Direct Egyptian Hospitality Team'}</p>
            </div>

            <div className="space-y-6 text-sm text-slate-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">{isRTL ? 'عنوان المقر' : 'Office Location'}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {isRTL ? '26 شارع 26 يوليو، جزيرة الزمالك، القاهرة، جمهورية مصر العربية' : '26 July Street, Zamalek Island, Cairo, Egypt'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">{t('contact.direct_phone')}</h4>
                  <p className="text-xs text-slate-400 mt-1" dir="ltr">+20 (2) 2738 9000</p>
                  <p className="text-xs text-amber-400 mt-0.5 font-bold" dir="ltr">+20 100 000 1234 (WhatsApp 24/7)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">{t('contact.email_direct')}</h4>
                  <p className="text-xs text-slate-400 mt-1">vip-concierge@nilenites.com</p>
                  <p className="text-xs text-slate-400">reservations@nilenites.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">{isRTL ? 'ساعات العمل' : 'Operating Hours'}</h4>
                  <p className="text-xs text-slate-400 mt-1">{isRTL ? 'على مدار الساعة / 7 أيام في الأسبوع' : '24 Hours / 7 Days a Week'}</p>
                  <p className="text-[11px] text-emerald-400 mt-0.5">{isRTL ? 'فريق الدعم الفوري متصل الآن' : 'Instant online support active'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl font-black text-slate-900">{isRTL ? 'إرسال استفسار مباشر للكونسيرج' : 'Send an Inquiry'}</h2>
          <p className="text-xs text-slate-500">
            {isRTL ? 'املأ تفاصيل طلبك بالأسفل وسيقوم فريق العلاقات الملكية بالرد خلال لحظات.' : 'Fill in your details below and our team will get in touch within 2 hours.'}
          </p>

          {success ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900">{isRTL ? 'تم إرسال رسالتك بنجاح!' : 'Message Delivered!'}</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {isRTL ? 'شكراً لتواصلك معنا. سيقوم مسؤول الكونسيرج بمراجعة طلبك والاتصال بك فوراً.' : 'Thank you for reaching out. A dedicated VIP concierge agent will review your request and get back to you immediately.'}
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
              >
                {isRTL ? 'إرسال رسالة أخرى' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t('contact.name_label')}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('contact.name_ph')}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t('contact.email_label')}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('contact.email_ph')}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t('contact.subject_label')}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t('contact.subject_ph')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t('contact.message_label')}
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('contact.message_ph')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4 rtl-flip" />
                <span>{loading ? t('contact.sending') : t('contact.send_btn')}</span>
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Embedded Map */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-black text-slate-900">
          {isRTL ? 'موقع المقر الرئيسي بجزيرة الزمالك، القاهرة' : 'Zamalek Island Headquarters, Cairo'}
        </h3>
        <div className="rounded-2xl overflow-hidden h-[350px] border border-slate-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13813.882191599818!2d31.2185207!3d30.0606774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145840e676104bc1%3A0xc4f5c90b6a71ab18!2sZamalek%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            title="NileNites Headquarters"
          />
        </div>
      </div>

    </div>
  );
}
