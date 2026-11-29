"use client";

import React, { useState, useEffect } from 'react';
import { Review, ContactMessage } from '@/types';
import { formatDate } from '@/lib/utils';
import { 
  Mail, 
  Star, 
  Search, 
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminFeedbackPage() {
  const { t, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<'reviews' | 'messages'>('reviews');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resRev, resMsg] = await Promise.all([
        fetch('/api/feedback'),
        fetch('/api/contact')
      ]);

      if (resRev.ok) {
        const data = await resRev.json();
        setReviews(data.reviews || []);
      }
      if (resMsg.ok) {
        const data = await resMsg.json();
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = reviews.filter(r => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return r.userName.toLowerCase().includes(q) || r.comment.toLowerCase().includes(q);
  });

  const filteredMessages = messages.filter(m => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t('admin.feedback')}
          </h2>
          <p className="text-xs text-slate-500">
            {isRTL 
              ? `${reviews.length} تقييم منشور و ${messages.length} رسالة استفسار كونسيرج مباشرة`
              : `${reviews.length} public guest reviews and ${messages.length} direct contact messages`}
          </p>
        </div>

        <button
          onClick={fetchData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-amber-500' : ''}`} />
          <span>{isRTL ? 'تحديث البيانات' : 'Refresh'}</span>
        </button>
      </div>

      {/* Tabs and Search */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('reviews')}
            className={`
              px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2
              ${activeTab === 'reviews' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
            `}
          >
            <Star className="w-3.5 h-3.5 text-amber-400" />
            <span>{isRTL ? `تقييمات النزلاء (${reviews.length})` : `Guest Reviews (${reviews.length})`}</span>
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`
              px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2
              ${activeTab === 'messages' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
            `}
          >
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>{isRTL ? `استفسارات الكونسيرج (${messages.length})` : `Contact Inquiries (${messages.length})`}</span>
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute start-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'ابحث بالاسم أو البريد أو الكلمات المفتاحية...' : 'Search feedback by name, keyword, or email...'}
            className="w-full ps-10 pe-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Content Section */}
      {loading ? (
        <div className="p-16 text-center text-xs font-bold text-slate-400">
          {t('common.loading')}
        </div>
      ) : activeTab === 'reviews' ? (
        filteredReviews.length === 0 ? (
          <div className="p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-2">
            <Star className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد تقييمات مطابقة.' : 'No reviews found.'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">{rev.createdAt}</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    &quot;{rev.comment}&quot;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-600 font-black text-xs flex items-center justify-center">
                    {rev.userName[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{rev.userName}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{rev.userRole || t('reviews.verified')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        filteredMessages.length === 0 ? (
          <div className="p-16 text-center bg-white rounded-3xl border border-slate-200/80 space-y-2">
            <Mail className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">{isRTL ? 'لا توجد رسائل واردة مطابقة.' : 'No messages found.'}</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden divide-y divide-slate-100">
            {filteredMessages.map((msg) => (
              <div key={msg.id} className="p-6 space-y-2 hover:bg-slate-50/60 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">{msg.name}</span>
                    <span className="text-xs text-slate-400" dir="ltr">({msg.email})</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>

                <div className="font-bold text-xs text-amber-600">
                  {isRTL ? 'الموضوع:' : 'Subject:'} {msg.subject}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )
      )}

    </div>
  );
}
