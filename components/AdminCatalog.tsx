"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { formatCurrency } from '@/lib/utils';

type Kind = 'hotels' | 'cars' | 'tours';
type Field = { key: string; ar: string; en: string; type?: 'text' | 'number' | 'textarea' | 'list' | 'bool'; wide?: boolean };
type Config = { base: Field[]; childKey: string; childAr: string; childEn: string; child: Field[]; titleKey: string; priceOf: (item: any) => number };

// What the admin can edit for each kind. Image fields take a URL
// (for example /img/room1.jpg or a full https link).
const CONFIG: Record<Kind, Config> = {
  hotels: {
    titleKey: 'name',
    priceOf: (h) => h.priceFrom,
    base: [
      { key: 'name', ar: 'اسم الفندق', en: 'Hotel name' },
      { key: 'city', ar: 'المدينة', en: 'City' },
      { key: 'location', ar: 'الموقع', en: 'Location' },
      { key: 'address', ar: 'العنوان', en: 'Address' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL', wide: true },
      { key: 'description', ar: 'الوصف', en: 'Description', type: 'textarea', wide: true },
      { key: 'amenities', ar: 'المرافق (مفصولة بفاصلة)', en: 'Amenities (comma separated)', type: 'list', wide: true },
    ],
    childKey: 'rooms', childAr: 'الغرف (السعر لليلة)', childEn: 'Rooms (price per night)',
    child: [
      { key: 'name', ar: 'اسم الغرفة', en: 'Room name' },
      { key: 'bedSize', ar: 'نوع السرير', en: 'Bed' },
      { key: 'maxPeople', ar: 'أقصى عدد', en: 'Max guests' },
      { key: 'price', ar: 'السعر', en: 'Price', type: 'number' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL' },
      { key: 'available', ar: 'متاحة', en: 'Available', type: 'bool' },
    ],
  },
  cars: {
    titleKey: 'name',
    priceOf: (c) => Math.min(...(c.models || []).map((m: any) => m.price), Infinity),
    base: [
      { key: 'name', ar: 'اسم الشركة / السيارة', en: 'Car / company name' },
      { key: 'type', ar: 'النوع', en: 'Type' },
      { key: 'location', ar: 'الموقع', en: 'Location' },
      { key: 'availability', ar: 'عدد السيارات المتاحة', en: 'Cars available', type: 'number' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL', wide: true },
      { key: 'description', ar: 'الوصف', en: 'Description', type: 'textarea', wide: true },
    ],
    childKey: 'models', childAr: 'الموديلات (السعر لليوم)', childEn: 'Models (price per day)',
    child: [
      { key: 'type', ar: 'الموديل', en: 'Model' },
      { key: 'maxPeople', ar: 'عدد الركاب', en: 'Seats', type: 'number' },
      { key: 'price', ar: 'السعر', en: 'Price', type: 'number' },
      { key: 'features', ar: 'المميزات', en: 'Features' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL' },
    ],
  },
  tours: {
    titleKey: 'name',
    priceOf: (t) => Math.min(...(t.packages || []).map((p: any) => p.price), Infinity),
    base: [
      { key: 'name', ar: 'اسم الرحلة', en: 'Tour name' },
      { key: 'city', ar: 'المدينة', en: 'City' },
      { key: 'location', ar: 'الموقع', en: 'Location' },
      { key: 'spotsAvailable', ar: 'الأماكن المتاحة', en: 'Spots available', type: 'number' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL', wide: true },
      { key: 'description', ar: 'الوصف', en: 'Description', type: 'textarea', wide: true },
    ],
    childKey: 'packages', childAr: 'الباقات (السعر للفرد)', childEn: 'Packages (price per person)',
    child: [
      { key: 'type', ar: 'اسم الباقة', en: 'Package' },
      { key: 'duration', ar: 'المدة', en: 'Duration' },
      { key: 'price', ar: 'السعر', en: 'Price', type: 'number' },
      { key: 'highlights', ar: 'ما تشمله', en: 'Highlights' },
      { key: 'image', ar: 'رابط الصورة', en: 'Image URL' },
    ],
  },
};

const inputCls = 'w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-500';

export default function AdminCatalog({ kind }: { kind: Kind }) {
  const { isRTL } = useLanguage();
  const L = (ar: string, en: string) => (isRTL ? ar : en);
  const cfg = CONFIG[kind];

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/admin/${kind}`);
      if (!res.ok) throw new Error();
      setItems((await res.json()).items);
    } catch {
      setError(L('تعذر تحميل القائمة.', 'Could not load the list.'));
    } finally {
      setLoading(false);
    }
  }, [kind, isRTL]);

  useEffect(() => { setEditing(null); load(); }, [kind]);

  const blankChild = () => Object.fromEntries(cfg.child.map((f) => [f.key, f.type === 'bool' ? true : f.type === 'number' ? 0 : '']));
  const startNew = () => setEditing({ __new: true, [cfg.childKey]: [blankChild()] });
  const startEdit = (item: any) => setEditing(JSON.parse(JSON.stringify(item)));

  const save = async () => {
    if (!editing?.name?.trim()) { setError(L('الاسم مطلوب.', 'Name is required.')); return; }
    setSaving(true);
    setError('');
    try {
      const { __new, ...body } = editing;
      const res = await fetch(__new ? `/api/admin/${kind}` : `/api/admin/${kind}/${editing.id}`, {
        method: __new ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'failed');
      setEditing(null);
      load();
    } catch (e: any) {
      setError(e.message || L('فشل الحفظ', 'Save failed'));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: any) => {
    if (!confirm(L(`حذف "${item.name}"؟ لا يمكن التراجع.`, `Delete "${item.name}"? This cannot be undone.`))) return;
    const res = await fetch(`/api/admin/${kind}/${item.id}`, { method: 'DELETE' });
    if (!res.ok) { setError(L('فشل الحذف', 'Delete failed')); return; }
    load();
  };

  const setBase = (key: string, value: any) => setEditing((e: any) => ({ ...e, [key]: value }));
  const setChild = (i: number, key: string, value: any) =>
    setEditing((e: any) => ({ ...e, [cfg.childKey]: e[cfg.childKey].map((c: any, idx: number) => (idx === i ? { ...c, [key]: value } : c)) }));

  const renderInput = (f: Field, value: any, onChange: (v: any) => void) => {
    if (f.type === 'bool') {
      return (
        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 pt-5">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          {L(f.ar, f.en)}
        </label>
      );
    }
    const common = { className: inputCls, 'aria-label': L(f.ar, f.en) };
    return (
      <label className={`block ${f.wide ? 'sm:col-span-2' : ''}`}>
        <span className="block text-[11px] font-bold text-slate-600 mb-1">{L(f.ar, f.en)}</span>
        {f.type === 'textarea' ? (
          <textarea rows={3} {...common} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        ) : f.type === 'list' ? (
          <input {...common} value={(value || []).join(', ')} onChange={(e) => onChange(e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} />
        ) : f.type === 'number' ? (
          <input type="number" min={0} {...common} value={value ?? 0} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />
        ) : (
          <input {...common} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        )}
      </label>
    );
  };

  if (editing) {
    return (
      <div className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 space-y-5">
        <h2 className="text-lg font-black text-slate-900">{editing.__new ? L('إضافة جديد', 'Add new') : L('تعديل', 'Edit')}</h2>
        {error && <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">{error}</div>}
        <div className="grid sm:grid-cols-2 gap-3">
          {cfg.base.map((f) => <React.Fragment key={f.key}>{renderInput(f, editing[f.key], (v) => setBase(f.key, v))}</React.Fragment>)}
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-900">{L(cfg.childAr, cfg.childEn)}</h3>
          {(editing[cfg.childKey] || []).map((c: any, i: number) => (
            <div key={c.id || i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="grid sm:grid-cols-3 gap-2">
                {cfg.child.map((f) => <React.Fragment key={f.key}>{renderInput(f, c[f.key], (v) => setChild(i, f.key, v))}</React.Fragment>)}
              </div>
              <button type="button" onClick={() => setEditing((e: any) => ({ ...e, [cfg.childKey]: e[cfg.childKey].filter((_: any, idx: number) => idx !== i) }))} className="text-[11px] font-bold text-red-600">
                {L('حذف هذا الصف', 'Remove this row')}
              </button>
            </div>
          ))}
          <button type="button" onClick={() => setEditing((e: any) => ({ ...e, [cfg.childKey]: [...(e[cfg.childKey] || []), blankChild()] }))} className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold">
            + {L('إضافة صف', 'Add row')}
          </button>
        </div>

        <div className="flex gap-2 pt-2">
          <button disabled={saving} onClick={save} className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold disabled:opacity-50">
            {saving ? L('جاري الحفظ...', 'Saving...') : L('حفظ', 'Save')}
          </button>
          <button onClick={() => { setEditing(null); setError(''); }} className="px-5 py-2.5 rounded-xl bg-slate-100 text-xs font-bold">{L('إلغاء', 'Cancel')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button onClick={startNew} className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">+ {L('إضافة', 'Add')}</button>
      </div>
      {error && <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">{error}</div>}
      {loading ? (
        <div className="py-16 text-center text-xs text-slate-500">{L('جاري التحميل...', 'Loading...')}</div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white border border-dashed border-slate-300 text-sm text-slate-500">
          {L('القائمة فارغة. اضغط إضافة.', 'The list is empty. Press Add.')}
        </div>
      ) : items.map((it) => {
        const price = cfg.priceOf(it);
        return (
          <div key={it.id} className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-bold text-slate-900 truncate">{it.name}</p>
              <p className="text-xs text-slate-500">{it.city || it.location}{Number.isFinite(price) ? ` · ${L('من', 'from')} ${formatCurrency(price)}` : ''}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(it)} className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold">{L('تعديل', 'Edit')}</button>
              <button onClick={() => remove(it)} className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold">{L('حذف', 'Delete')}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
