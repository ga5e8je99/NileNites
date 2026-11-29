"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Hotel, Car, Tour, Booking } from '@/types';
import { formatCurrency, calculateNights } from '@/lib/utils';
import { 
  CheckCircle2, 
  CreditCard, 
  Banknote, 
  ShieldCheck, 
  MapPin, 
  ArrowLeft, 
  ArrowRight, 
  Printer, 
  QrCode,
  Lock
} from 'lucide-react';

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { t, isRTL } = useLanguage();

  const type = (searchParams.get('type') || 'hotel') as 'hotel' | 'car' | 'tour';
  const itemId = searchParams.get('id') || '';
  const initialRoomId = searchParams.get('roomId') || '';

  const [loadingItem, setLoadingItem] = useState(true);
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [car, setCar] = useState<Car | null>(null);
  const [tour, setTour] = useState<Tour | null>(null);

  // Flow Step: 1: Details & Dates, 2: Guest Info, 3: Payment, 4: Confirmed Voucher
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Reservation details
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId);
  const [selectedCarModelId, setSelectedCarModelId] = useState('');
  const [selectedTourPkgId, setSelectedTourPkgId] = useState('');

  // Default dates: tomorrow to +3 days
  const [startDate, setStartDate] = useState('2026-12-05');
  const [endDate, setEndDate] = useState('2026-12-08');
  const [guestsCount, setGuestsCount] = useState(2);

  // Guest details
  const [guestName, setGuestName] = useState(user?.name || '');
  const [guestEmail, setGuestEmail] = useState(user?.email || '');
  const [guestPhone, setGuestPhone] = useState('+20 100 000 0000');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment details
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'debit_card' | 'cash_on_arrival'>('credit_card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('10/28');
  const [cardCvv, setCardCvv] = useState('884');
  const [cardHolder, setCardHolder] = useState(user?.name || 'Ahmed Gamal');

  // Confirmation result
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      if (!guestName) setGuestName(user.name);
      if (!guestEmail) setGuestEmail(user.email);
    }
  }, [user]);

  useEffect(() => {
    fetchTargetItem();
  }, [type, itemId]);

  const fetchTargetItem = async () => {
    if (!itemId) {
      try {
        setLoadingItem(true);
        const res = await fetch('/api/hotels/cairo-pyramids-view');
        const data = await res.json();
        if (data.hotel) {
          setHotel(data.hotel);
          if (data.hotel.rooms?.length > 0) {
            setSelectedRoomId(data.hotel.rooms[0].id);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingItem(false);
      }
      return;
    }
    try {
      setLoadingItem(true);
      if (type === 'hotel') {
        const res = await fetch(`/api/hotels/${itemId}`);
        const data = await res.json();
        if (data.hotel) {
          setHotel(data.hotel);
          if (!selectedRoomId && data.hotel.rooms?.length > 0) {
            setSelectedRoomId(data.hotel.rooms[0].id);
          }
        }
      } else if (type === 'car') {
        const res = await fetch(`/api/cars/${itemId}`);
        const data = await res.json();
        if (data.car) {
          setCar(data.car);
          if (data.car.models?.length > 0) {
            setSelectedCarModelId(data.car.models[0].id);
          }
        }
      } else if (type === 'tour') {
        const res = await fetch(`/api/tours/${itemId}`);
        const data = await res.json();
        if (data.tour) {
          setTour(data.tour);
          if (data.tour.packages?.length > 0) {
            setSelectedTourPkgId(data.tour.packages[0].id);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingItem(false);
    }
  };

  const calculatePricing = () => {
    if (type === 'hotel' && hotel) {
      const selectedRoom = hotel.rooms.find(r => r.id === selectedRoomId) || hotel.rooms[0];
      const rate = selectedRoom ? selectedRoom.price : hotel.priceFrom;
      const nights = calculateNights(startDate, endDate);
      const subtotal = rate * nights;
      const taxes = Math.round(subtotal * 0.12);
      const total = subtotal + taxes;
      return { itemName: hotel.name, itemImage: hotel.image, location: hotel.location, unitName: selectedRoom?.name || (isRTL ? 'غرفة ديلوكس فاخرة' : 'Deluxe Room'), rate, unitsCount: nights, unitLabel: isRTL ? 'ليالي' : 'Nights', subtotal, taxes, total };
    }

    if (type === 'car' && car) {
      const selectedModel = car.models.find(m => m.id === selectedCarModelId) || car.models[0];
      const rate = selectedModel ? selectedModel.price : 45;
      const days = calculateNights(startDate, endDate);
      const subtotal = rate * days;
      const taxes = Math.round(subtotal * 0.10);
      const total = subtotal + taxes;
      return { itemName: car.name, itemImage: car.image, location: car.location, unitName: selectedModel?.type || (isRTL ? 'سيدان فاخرة' : 'Sedan'), rate, unitsCount: days, unitLabel: isRTL ? 'أيام' : 'Days', subtotal, taxes, total };
    }

    if (type === 'tour' && tour) {
      const selectedPkg = tour.packages.find(p => p.id === selectedTourPkgId) || tour.packages[0];
      const rate = selectedPkg ? selectedPkg.price : 65;
      const subtotal = rate * guestsCount;
      const taxes = 0;
      const total = subtotal;
      return { itemName: tour.name, itemImage: tour.image, location: tour.location, unitName: selectedPkg?.type || (isRTL ? 'الباقة المميزة' : 'Standard Package'), rate, unitsCount: guestsCount, unitLabel: isRTL ? 'أفراد' : 'Guests', subtotal, taxes, total };
    }

    return { itemName: isRTL ? 'حجز مصري فاخر' : 'Luxury Egyptian Reservation', itemImage: '/img/Icon.png', location: 'Cairo, Egypt', unitName: isRTL ? 'باقة قياسية' : 'Standard', rate: 100, unitsCount: 1, unitLabel: isRTL ? 'وحدة' : 'Unit', subtotal: 100, taxes: 10, total: 110 };
  };

  const pricing = calculatePricing();

  const handleConfirmReservation = async () => {
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        type,
        itemId: itemId || (hotel?.id || car?.id || tour?.id || 'res-1'),
        itemName: pricing.itemName,
        itemImage: pricing.itemImage,
        itemLocation: pricing.location,
        totalPrice: pricing.total,
        paymentMethod,
        userName: guestName || (isRTL ? 'نزيل نايل نايتس' : 'Guest Traveler'),
        userEmail: guestEmail,
        userPhone: guestPhone,
        details: {
          roomName: type === 'hotel' ? pricing.unitName : undefined,
          carModel: type === 'car' ? pricing.unitName : undefined,
          tourPackage: type === 'tour' ? pricing.unitName : undefined,
          startDate,
          endDate: type !== 'tour' ? endDate : undefined,
          nights: type === 'hotel' ? pricing.unitsCount : undefined,
          days: type === 'car' ? pricing.unitsCount : undefined,
          guests: guestsCount,
          specialRequests
        }
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || (isRTL ? 'فشل إتمام الحجز' : 'Failed to complete booking'));
      }

      setConfirmedBooking(data.booking);
      setStep(4);
    } catch (err: any) {
      setErrorMsg(err.message || (isRTL ? 'حدث خطأ أثناء معالجة الحجز' : 'Error processing reservation'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingItem) {
    return (
      <div className="py-32 text-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Step Indicator Header (unless confirmed) */}
      {step !== 4 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => step > 1 ? setStep((step - 1) as any) : router.back()}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
            >
              <ArrowLeft className="w-4 h-4 rtl-flip" />
              <span>{step === 1 ? t('common.back') : (isRTL ? 'الخطوة السابقة' : 'Previous Step')}</span>
            </button>
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              {isRTL ? `الخطوة ${step} من 3` : `Step ${step} of 3`}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className={`h-2 rounded-full transition-all ${step >= 1 ? 'bg-amber-500' : 'bg-slate-200'}`} />
            <div className={`h-2 rounded-full transition-all ${step >= 2 ? 'bg-amber-500' : 'bg-slate-200'}`} />
            <div className={`h-2 rounded-full transition-all ${step >= 3 ? 'bg-amber-500' : 'bg-slate-200'}`} />
          </div>
        </div>
      )}

      {/* Main Grid: Form Left, Summary Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE STEP */}
        <div className={`${step === 4 ? 'lg:col-span-12' : 'lg:col-span-7'} space-y-6`}>
          
          {/* STEP 1: RESERVATION DETAILS & DATES */}
          {step === 1 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
                  {isRTL ? 'الخطوة الأولى' : 'Step 1'}
                </span>
                <h2 className="text-2xl font-black text-slate-900">{t('book.step1')}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {isRTL ? 'اختر فئة الغرفة والتواريخ المطلوبة وعدد الضيوف.' : 'Select your preferred dates, unit type, and guest occupancy.'}
                </p>
              </div>

              {/* Unit Selection */}
              {type === 'hotel' && hotel && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {t('book.select_room')}
                  </label>
                  <div className="space-y-2">
                    {hotel.rooms.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => setSelectedRoomId(r.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          selectedRoomId === r.id
                            ? 'border-amber-500 bg-amber-500/5 ring-1 ring-amber-500'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{r.name}</h4>
                          <p className="text-xs text-slate-500">{r.bedSize} • {isRTL ? `حتى ${r.maxPeople} ضيوف` : `Up to ${r.maxPeople} guests`}</p>
                        </div>
                        <span className="text-sm font-black text-slate-900">{formatCurrency(r.price)} {t('common.per_night')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {type === 'car' && car && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {t('cars.trims')}
                  </label>
                  <div className="space-y-2">
                    {car.models.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => setSelectedCarModelId(m.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          selectedCarModelId === m.id
                            ? 'border-amber-500 bg-amber-500/5 ring-1 ring-amber-500'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{m.type}</h4>
                          <p className="text-xs text-slate-500">{m.features}</p>
                        </div>
                        <span className="text-sm font-black text-slate-900">{formatCurrency(m.price)} {t('common.per_day')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {type === 'tour' && tour && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {t('tours.packages')}
                  </label>
                  <div className="space-y-2">
                    {tour.packages.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setSelectedTourPkgId(p.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          selectedTourPkgId === p.id
                            ? 'border-amber-500 bg-amber-500/5 ring-1 ring-amber-500'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{p.type}</h4>
                          <p className="text-xs text-slate-500">{p.duration} • {p.highlights}</p>
                        </div>
                        <span className="text-sm font-black text-slate-900">{formatCurrency(p.price)} {t('common.per_package')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dates & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {type === 'tour' ? (isRTL ? 'تاريخ انطلاق الرحلة' : 'Tour Date') : t('book.checkin_date')}
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                  />
                </div>

                {type !== 'tour' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {t('book.checkout_date')}
                    </label>
                    <input
                      type="date"
                      required
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t('book.guests_count')}
                  </label>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                  >
                    <option value={1}>{isRTL ? 'ضيف واحد' : '1 Person'}</option>
                    <option value={2}>{isRTL ? 'ضيفان (2)' : '2 Persons'}</option>
                    <option value={3}>{isRTL ? '3 ضيوف' : '3 Persons'}</option>
                    <option value={4}>{isRTL ? '4 ضيوف' : '4 Persons'}</option>
                    <option value={5}>{isRTL ? '5 ضيوف فأكثر' : '5+ Persons'}</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{isRTL ? 'المتابعة إلى بيانات النزيل' : 'Continue to Guest Details'}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </button>
            </div>
          )}

          {/* STEP 2: GUEST & CONTACT INFORMATION */}
          {step === 2 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
                  {isRTL ? 'الخطوة الثانية' : 'Step 2'}
                </span>
                <h2 className="text-2xl font-black text-slate-900">{t('book.guest_info')}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {isRTL ? 'سيتم إرسال قسيمة وتأكيد الحجز الفوري إلى بريدك الإلكتروني.' : 'We will transmit your voucher confirmation to this email.'}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('book.full_name')}</label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={isRTL ? 'أحمد جمال' : 'Ahmed Gamal'}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('book.email_address')}</label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="ahmed@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('book.phone_number')}</label>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+20 100 234 5678"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('book.special_requests')}</label>
                  <textarea
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder={isRTL ? 'طابق مرتفع، سرير إضافي، استقبال في المطار، إطلالة خاصة...' : 'High floor, early check-in, dietary restrictions, airport pickup details...'}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!guestName || !guestEmail) {
                    alert(isRTL ? 'يرجى إدخال الاسم والبريد الإلكتروني.' : 'Please provide your name and email address.');
                    return;
                  }
                  setStep(3);
                }}
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{isRTL ? 'المتابعة إلى الدفع الآمن' : 'Proceed to Secure Checkout'}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </button>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {step === 3 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1">
                  {isRTL ? 'الخطوة الثالثة' : 'Step 3'}
                </span>
                <h2 className="text-2xl font-black text-slate-900">{t('book.payment_method')}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {isRTL ? 'اختر طريقة الدفع المناسبة. اتصال مشفر بمعايير بنكية 256-bit SSL.' : 'Choose your preferred payment method. Encrypted with 256-bit SSL.'}
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                    paymentMethod === 'credit_card'
                      ? 'border-amber-500 bg-amber-500/5 ring-1 ring-amber-500'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-500" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t('book.credit_card')}</h4>
                    <p className="text-[10px] text-slate-400">Visa, Mastercard, Amex</p>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('cash_on_arrival')}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                    paymentMethod === 'cash_on_arrival'
                      ? 'border-amber-500 bg-amber-500/5 ring-1 ring-amber-500'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-emerald-500" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t('book.cash_on_arrival')}</h4>
                    <p className="text-[10px] text-slate-400">{isRTL ? 'مضمون بتأكيد فوري' : 'Guaranteed with phone check'}</p>
                  </div>
                </div>
              </div>

              {paymentMethod === 'credit_card' && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {isRTL ? 'اسم حامل البطاقة' : 'Cardholder Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder={isRTL ? 'أحمد جمال' : 'Ahmed Gamal'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {isRTL ? 'رقم البطاقة البنكية' : 'Card Number'}
                    </label>
                    <div className="relative">
                      <CreditCard className="w-4 h-4 absolute start-3 top-3 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4532 •••• •••• 8892"
                        className="w-full ps-9 pe-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {isRTL ? 'رمز الأمان (CVV)' : 'CVV / CVC'}
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  {isRTL ? 'بيانات الدفع مشفرة ومؤمنة بالكامل وفق أعلى المعايير البنكية العالمية.' : 'Your payment data is securely handled with end-to-end bank standard encryption.'}
                </span>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmReservation}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider transition shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {isSubmitting ? t('book.processing') : `${isRTL ? 'تأكيد الحجز والدفع' : 'Confirm & Pay'} ${formatCurrency(pricing.total)}`}
                </span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 4: CONFIRMED BOOKING VOUCHER (PRINTABLE) */}
          {step === 4 && confirmedBooking && (
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-2xl space-y-8 print:border-none print:shadow-none">
              
              <div className="flex flex-col sm:flex-row items-center justify-between pb-8 border-b border-slate-200 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center font-black text-xl text-slate-950 shadow-md">
                    NN
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                      {isRTL ? 'قسيمة حجز نايل نايتس الملكية' : 'NileNites Luxury Voucher'}
                    </h2>
                    <p className="text-xs text-slate-400">
                      {isRTL ? 'وثيقة الحجز السياحي المعتمدة في مصر' : 'Official Pharaonic Travel Confirmation'}
                    </p>
                  </div>
                </div>

                <div className="text-center sm:text-end">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isRTL ? 'تم تأكيد الحجز بنجاح' : 'Booking Confirmed'}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mt-1 font-bold">
                    {t('book.voucher_code')}: <span className="text-slate-900">{confirmedBooking.id}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {isRTL ? 'تفاصيل الخدمة أو الفندق' : 'Reserved Property / Service'}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 mt-1">{confirmedBooking.itemName}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      <span>{confirmedBooking.itemLocation}</span>
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{isRTL ? 'الفئة المختارة:' : 'Reserved Option:'}</span>
                      <span className="font-bold text-slate-800">
                        {confirmedBooking.details.roomName || confirmedBooking.details.carModel || confirmedBooking.details.tourPackage}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t('common.date')}:</span>
                      <span className="font-bold text-slate-800">
                        {confirmedBooking.details.startDate} {confirmedBooking.details.endDate ? `${isRTL ? 'إلى' : 'to'} ${confirmedBooking.details.endDate}` : ''}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{isRTL ? 'عدد الضيوف:' : 'Guests / Travelers:'}</span>
                      <span className="font-bold text-slate-800">{confirmedBooking.details.guests || 2} {isRTL ? 'أفراد' : 'Persons'}</span>
                    </div>
                    {confirmedBooking.details.specialRequests && (
                      <div className="pt-2 border-t border-slate-200 text-slate-600">
                        <strong>{isRTL ? 'ملاحظات خاصة:' : 'Notes:'}</strong> {confirmedBooking.details.specialRequests}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t('book.guest_info')}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-1">{confirmedBooking.userName}</h4>
                    <p className="text-xs text-slate-500">{confirmedBooking.userEmail}</p>
                    <p className="text-xs text-slate-500" dir="ltr">{confirmedBooking.userPhone}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-amber-900 font-bold block">{t('book.total_amount')}</span>
                      <span className="text-2xl font-black text-slate-950">{formatCurrency(confirmedBooking.totalPrice)}</span>
                    </div>
                    <div className="p-2 bg-white rounded-xl shadow-sm text-center">
                      <QrCode className="w-12 h-12 text-slate-900" />
                      <span className="text-[9px] font-mono font-bold text-slate-600">
                        {isRTL ? 'مسح في الاستقبال' : 'SCAN AT DESK'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-2 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t('book.print_btn')}</span>
                </button>

                <div className="flex items-center gap-3">
                  <Link
                    href="/dashboard"
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition shadow-md"
                  >
                    {t('book.go_dashboard')}
                  </Link>
                  <Link
                    href="/"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-md"
                  >
                    {t('nav.home')}
                  </Link>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* RIGHT COLUMN: PRICE & PROPERTY SUMMARY */}
        {step !== 4 && (
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-lg font-black text-slate-900">{t('book.order_summary')}</h3>

              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={pricing.itemImage}
                    alt={pricing.itemName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{pricing.itemName}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{pricing.location}</span>
                  </p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
                    {pricing.unitName}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{isRTL ? 'السعر الأساسي:' : 'Base Rate:'}</span>
                  <span>{formatCurrency(pricing.rate)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{isRTL ? 'المدة / الكمية:' : 'Duration / Quantity:'}</span>
                  <span>{pricing.unitsCount} {pricing.unitLabel}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{t('book.subtotal')}:</span>
                  <span>{formatCurrency(pricing.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{t('book.taxes')}:</span>
                  <span>{pricing.taxes > 0 ? formatCurrency(pricing.taxes) : (isRTL ? 'مشمولة' : 'Included')}</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-black text-slate-900">{t('book.total_amount')}</span>
                  <span className="text-2xl font-black text-amber-600">{formatCurrency(pricing.total)}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  {isRTL ? 'لا توجد أي رسوم حجز إضافية! إلغاء مجاني حتى 24 ساعة قبل موعد الوصول.' : 'No booking fee! Free cancellation up to 24 hours before check-in or pickup.'}
                </span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="py-32 text-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500">Loading reservation portal...</p>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}
