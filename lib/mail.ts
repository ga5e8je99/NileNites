import nodemailer from 'nodemailer';
import { Booking } from '@/types';

// Booking emails use plain SMTP. Set SMTP_HOST, SMTP_PORT, SMTP_USER,
// SMTP_PASS and MAIL_FROM (and optionally ADMIN_NOTIFY_EMAIL) in .env.
// If SMTP is not configured, emails are skipped and a line is logged.
// A mail failure never makes the booking fail.

export function isMailConfigured(): boolean {
  return !!(process.env.SMTP_HOST && process.env.MAIL_FROM);
}

function getTransport() {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || '' } : undefined,
  });
}

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

const methodLabel: Record<string, string> = {
  instapay: 'InstaPay',
  vodafone_cash: 'Vodafone Cash',
  cash_on_arrival: 'الدفع نقداً عند الوصول',
};

const statusText: Record<string, string> = {
  pending: 'قيد المراجعة: سنؤكد الحجز بعد التأكد من الدفع.',
  confirmed: 'تم تأكيد الحجز.',
  cancelled: 'تم إلغاء الحجز.',
};

function bookingHtml(b: Booking, headline: string): string {
  const d = b.details || ({} as Booking['details']);
  const option = d.roomName || d.carModel || d.tourPackage || '';
  const currency = process.env.NEXT_PUBLIC_CURRENCY || 'USD';
  return `<div dir="rtl" style="font-family:Arial,Tahoma,sans-serif;max-width:560px;margin:auto;color:#0f172a">
  <h2>${esc(headline)}</h2>
  <p>رقم الحجز: <b>${esc(b.id)}</b></p>
  <table style="width:100%;border-collapse:collapse" cellpadding="6">
    <tr><td>الخدمة</td><td><b>${esc(b.itemName)}</b> ${esc(option)}</td></tr>
    <tr><td>التاريخ</td><td>${esc(d.startDate)} ${d.endDate ? '→ ' + esc(d.endDate) : ''}</td></tr>
    <tr><td>الاسم</td><td>${esc(b.userName)}</td></tr>
    <tr><td>الهاتف</td><td dir="ltr">${esc(b.userPhone)}</td></tr>
    <tr><td>الإجمالي</td><td><b>${esc(b.totalPrice)} ${esc(currency)}</b></td></tr>
    <tr><td>طريقة الدفع</td><td>${esc(methodLabel[b.paymentMethod] || b.paymentMethod)}${b.paymentReference ? ' (المرجع: ' + esc(b.paymentReference) + ')' : ''}</td></tr>
  </table>
  <p>${esc(statusText[b.status] || '')}</p>
</div>`;
}

async function send(to: string, subject: string, html: string): Promise<void> {
  if (!to) return;
  if (!isMailConfigured()) {
    console.log(`[mail] SMTP not configured, skipped email "${subject}" to ${to}`);
    return;
  }
  try {
    await getTransport().sendMail({ from: process.env.MAIL_FROM, to, subject, html });
  } catch (err) {
    console.error('[mail] failed to send email:', err);
  }
}

export async function sendBookingReceived(b: Booking): Promise<void> {
  await send(b.userEmail, `استلمنا طلب الحجز ${b.id}`, bookingHtml(b, 'استلمنا طلب الحجز'));
  if (process.env.ADMIN_NOTIFY_EMAIL) {
    await send(process.env.ADMIN_NOTIFY_EMAIL, `طلب حجز جديد ${b.id}`, bookingHtml(b, 'طلب حجز جديد يحتاج مراجعة'));
  }
}

export async function sendBookingStatus(b: Booking): Promise<void> {
  const subject = b.status === 'confirmed' ? `تم تأكيد الحجز ${b.id}` : `تحديث الحجز ${b.id}`;
  await send(b.userEmail, subject, bookingHtml(b, subject));
}
