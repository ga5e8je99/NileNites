"use client";

import React, { useState } from 'react';
import { Star, X, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReviewSubmitted?: () => void;
  hotelId?: string;
}

export default function ReviewModal({ isOpen, onClose, onReviewSubmitted, hotelId }: ReviewModalProps) {
  const { user } = useAuth();
  const { isRTL } = useLanguage();
  const [name, setName] = useState(user?.name || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: name || user?.name || (isRTL ? 'نزيل نايل نايتس' : 'NileNites Guest'),
          rating,
          comment,
          hotelId
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || (isRTL ? 'تعذر إرسال التقييم' : 'Failed to submit review'));
      }

      setSubmitted(true);
      setTimeout(() => {
        if (onReviewSubmitted) onReviewSubmitted();
        onClose();
        setSubmitted(false);
        setComment('');
      }, 1500);
    } catch (err: any) {
      setError(err.message || (isRTL ? 'حدث خطأ أثناء إرسال التقييم' : 'Error submitting review'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 end-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-slate-900">
              {isRTL ? 'تم نشر تقييمك بنجاح!' : 'Review Published!'}
            </h3>
            <p className="text-sm text-slate-500">
              {isRTL ? 'شكراً لمشاركة تجربتك الكريمة مع ضيوف ومسافري نايل نايتس.' : 'Thank you for sharing your experience with fellow travelers.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">
                {isRTL ? 'شاركنا تقييمك وتجربتك' : 'Share Your Experience'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isRTL ? 'ساعد النزلاء والمسافرين في تخطيط إقامتهم الملكية القادمة في مصر.' : 'Help other guests plan their dream stay across Egypt.'}
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                {error}
              </div>
            )}

            {/* Rating Stars */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {isRTL ? 'تقييمك العام' : 'Overall Rating'}
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 transition hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-slate-100 text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ms-2 text-xs font-bold text-slate-600">
                  {rating} {isRTL ? 'من 5 نجوم' : 'of 5 Stars'}
                </span>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isRTL ? 'اسمك الكريم' : 'Your Name'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isRTL ? 'أحمد جمال' : 'e.g. Karim Mansour'}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Review text */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isRTL ? 'نص التقييم والملاحظات' : 'Your Review'}
              </label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={isRTL ? 'ما الذي نال إعجابك في إقامتك الفندقية، سيارتك أو رحلتك النيلية؟' : 'What did you love about your stay, car rental or tour excursion?'}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition disabled:opacity-50"
            >
              {submitting ? (isRTL ? 'جاري الإرسال...' : 'Submitting...') : (isRTL ? 'نشر التقييم الموثق' : 'Post Verified Review')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
