"use client";

import React, { useState, useEffect } from 'react';
import { Review } from '@/types';
import ReviewModal from '@/components/ReviewModal';
import { Star, MessageSquarePlus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function FeedbackPage() {
  const { t, isRTL } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState<number>(0);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/feedback');
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = reviews.filter(r => {
    if (selectedRating === 0) return true;
    return r.rating === selectedRating;
  });

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block mb-1">
            {isRTL ? 'آراء موثقة من ضيوفنا' : 'Verified Guest Voices'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {t('reviews.title')}
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl">
            {t('reviews.subtitle')}
          </p>
        </div>

        <button
          onClick={() => setReviewModalOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition self-start md:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{t('reviews.leave_review')}</span>
        </button>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-black text-2xl">
            ★
          </div>
          <div>
            <span className="text-3xl font-black text-slate-900">{averageRating} / 5</span>
            <span className="text-xs text-slate-400 block mt-0.5">{isRTL ? 'معدل رضى النزلاء العام' : 'Overall Satisfaction Score'}</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-black text-xl">
            98%
          </div>
          <div>
            <span className="text-3xl font-black text-slate-900">{isRTL ? 'يوصون بنا' : 'Recommended'}</span>
            <span className="text-xs text-slate-400 block mt-0.5">{isRTL ? 'يحجزون مجدداً مع نايل نايتس' : 'Would book with NileNites again'}</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-black text-xl">
            100%
          </div>
          <div>
            <span className="text-3xl font-black text-slate-900">{isRTL ? 'إقامات موثقة' : 'Verified Stays'}</span>
            <span className="text-xs text-slate-400 block mt-0.5">{isRTL ? 'بقسائم حجز فندقي مؤكدة' : 'Confirmed reservation vouchers'}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider me-2">
          {isRTL ? 'تصفية بالنجوم:' : 'Filter Stars:'}
        </span>
        {[0, 5, 4, 3].map((star) => (
          <button
            key={star}
            onClick={() => setSelectedRating(star)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
              selectedRating === star
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {star === 0 ? (isRTL ? 'جميع التقييمات' : 'All Ratings') : `${star} ${isRTL ? 'نجوم' : 'Stars'} (${reviews.filter(r => r.rating === star).length})`}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-500">{t('common.loading')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              data-aos="fade-up"
              className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-slate-100 text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-slate-700 text-sm italic leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rev.userName}</h4>
                  <span className="text-[10px] text-slate-400">{rev.userRole || t('reviews.verified')}</span>
                </div>
                <span className="text-[10px] text-slate-400">{rev.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onReviewSubmitted={fetchReviews}
      />

    </div>
  );
}
