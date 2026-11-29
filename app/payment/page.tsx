"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { CreditCard, ShieldCheck, Lock, CheckCircle2, ArrowLeft, Printer } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PaymentPage() {
  const { t, isRTL } = useLanguage();
  const [bookingRef, setBookingRef] = useState('NN-BK-91204');
  const [amount, setAmount] = useState('360');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'fawry' | 'instapay'>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('442');
  const [nameOnCard, setNameOnCard] = useState('Ahmed Gamal');
  const [paid, setPaid] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaid(true);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4 rtl-flip" />
          <span>{isRTL ? 'العودة إلى لوحة التحكم' : 'Back to Dashboard'}</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>{isRTL ? 'دفع آمن مشفر بمعايير 256-Bit SSL' : '256-Bit SSL Encrypted Checkout'}</span>
        </div>
      </div>

      <div className="text-center space-y-2">
        <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 block">
          {isRTL ? 'بوابة الدفع الإلكتروني' : 'Payment Gateway'}
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {isRTL ? 'سداد مستحقات الحجز الفوري' : 'Complete Your Reservation Payment'}
        </h1>
        <p className="text-slate-500 text-sm">
          {isRTL ? 'ادفع بأمان لحجز إقامتك الفندقية، سيارتك الفارهة أو رحلتك النيلية الخاصة.' : 'Pay securely for your hotel booking, luxury rental car, or private pharaonic excursion.'}
        </p>
      </div>

      {paid ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200/80 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              {isRTL ? 'تمت معالجة الدفع بنجاح!' : 'Payment Processed Successfully!'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {isRTL ? 'رقم المعاملة البنكية:' : 'Transaction Ref:'} TXN-{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-sm mx-auto text-start space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">{isRTL ? 'رقم الحجز:' : 'Booking Reference:'}</span>
              <span className="font-bold text-slate-900">{bookingRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{isRTL ? 'المبلغ المدفوع:' : 'Amount Paid:'}</span>
              <span className="font-black text-amber-600">${amount} USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t('common.status')}:</span>
              <span className="font-bold text-emerald-600">{isRTL ? 'مؤكد ومضمون فندقياً' : 'Confirmed & Guaranteed'}</span>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition"
            >
              {t('book.go_dashboard')}
            </Link>
            <button
              onClick={() => window.print()}
              className="px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>{isRTL ? 'طباعة الإيصال' : 'Print Receipt'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Payment Method Selector & Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {isRTL ? 'اختر طريقة الدفع' : 'Select Payment Option'}
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-2xl border text-center transition ${
                    paymentMethod === 'card'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1 text-amber-500" />
                  <span className="text-xs block">{isRTL ? 'بطاقة بنكية' : 'Card'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('fawry')}
                  className={`p-3 rounded-2xl border text-center transition ${
                    paymentMethod === 'fawry'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-base font-black mx-auto mb-1 text-amber-600">فوري</div>
                  <span className="text-xs block">Fawry Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('instapay')}
                  className={`p-3 rounded-2xl border text-center transition ${
                    paymentMethod === 'instapay'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-700 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-base font-black mx-auto mb-1 text-purple-600">InstaPay</div>
                  <span className="text-xs block">{isRTL ? 'إنستاباي مصر' : 'Egypt Instant'}</span>
                </button>
              </div>
            </div>

            <form onSubmit={handlePay} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {isRTL ? 'رقم قسيمة الحجز' : 'Booking Voucher ID'}
                </label>
                <input
                  type="text"
                  required
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g. NN-BK-91204"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              {paymentMethod === 'card' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {isRTL ? 'رقم البطاقة' : 'Card Number'}
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 0000 0000 0000"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {isRTL ? 'تاريخ الانتهاء' : 'Expiration Date'}
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {isRTL ? 'رمز الأمان CVV' : 'Security CVV'}
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {isRTL ? 'الاسم على البطاقة' : 'Name on Card'}
                    </label>
                    <input
                      type="text"
                      required
                      value={nameOnCard}
                      onChange={(e) => setNameOnCard(e.target.value)}
                      placeholder={isRTL ? 'أحمد جمال' : 'Ahmed Gamal'}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </>
              )}

              {paymentMethod === 'fawry' && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                  <p className="font-bold">{isRTL ? 'كود الدفع المرجعي لفوري: 982-104-551' : 'Fawry Pay Reference Number: 982-104-551'}</p>
                  <p>{isRTL ? 'يمكنك السداد عبر أي ماكينة فوري أو عبر تطبيق myFawry خلال 24 ساعة.' : 'You can pay via any Fawry POS terminal or the myFawry mobile app within 24 hours.'}</p>
                </div>
              )}

              {paymentMethod === 'instapay' && (
                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs text-purple-900 space-y-2">
                  <p className="font-bold">InstaPay IPA: nilenites@instapay</p>
                  <p>{isRTL ? 'قم بالتحويل مباشرة من تطبيق البنك الأهلي، CIB، بنك مصر أو QNB مع إرفاق رقم الحجز.' : 'Transfer the amount from your National Bank of Egypt, CIB, Banque Misr or QNB app directly.'}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>{processing ? (isRTL ? 'جاري تفويض السداد...' : 'Authorizing Payment...') : `${isRTL ? 'تأكيد ودفع' : 'Confirm & Pay'} $${amount} USD`}</span>
              </button>
            </form>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold text-white">{isRTL ? 'ملخص الدفع' : 'Payment Summary'}</h3>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span>{t('book.subtotal')}</span>
                <span>${amount}.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span>{t('book.taxes')}</span>
                <span className="text-emerald-400">{isRTL ? 'مشمولة بالكامل' : 'Included ($0.00)'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span>{isRTL ? 'رسوم المعاملة الإلكترونية' : 'Processing Fee'}</span>
                <span className="text-emerald-400">{isRTL ? 'معفية مجاناً' : 'Waived ($0.00)'}</span>
              </div>
              <div className="flex justify-between text-base font-black text-white pt-2">
                <span>{t('book.total_amount')}</span>
                <span className="text-amber-400">${amount}.00 USD</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-white font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{isRTL ? 'حماية الحجز الفندقي المضمون' : 'Guaranteed Reservation Protection'}</span>
              </div>
              <p>{isRTL ? 'حجزك محفوظ مباشرة في قاعدة بيانات نايل نايتس مع إرسال فوري للقسيمة.' : 'Your booking is held securely in the NileNites database with instant voucher dispatch.'}</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
