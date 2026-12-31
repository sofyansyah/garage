'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useGarage } from '/context/GarageContext';
import ImageUpload from '/components/ImageUpload';
import {
  blankBuild,
  categories,
  inputCls,
  primaryBtnCls,
  secondaryBtnCls,
} from '/lib/garage-data';

export default function UploadPage() {
  const router = useRouter();
  const { addBike, error, setError } = useGarage();
  const [form, setForm] = useState({ ...blankBuild, parts: [] });

  function patch(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setError('');
  }

  function submit(e) {
    e.preventDefault();
    setError('');

    if (
      !form.name.trim() ||
      !form.owner.trim() ||
      !form.city.trim() ||
      !form.story.trim()
    ) {
      setError('Lengkapi semua informasi utama build.');
      return;
    }

    if (!form.image) {
      setError('Upload foto utama motor terlebih dahulu.');
      return;
    }

    const created = addBike({ ...form, parts: [] });

    if (created) {
      router.push(`/build/${created.id}`);
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Page Header */}
      <section className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-1.5 w-7 rounded-full bg-accent" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Create Your Build
          </span>
        </div>

        <h1 className="m-0 text-[clamp(32px,5vw,44px)] font-black leading-tight tracking-tight text-accent">
          Upload Build.
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Publikasikan motor dan ceritanya terlebih dahulu. Part modifikasi bisa
          diupload kapan saja dari halaman build atau menu upload part.
        </p>
      </section>

      <form onSubmit={submit} className="grid gap-6">
        {/* Section 01 - Basic Information */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-sm font-black text-accent">
                01
              </span>
              <div>
                <h2 className="m-0 text-base font-bold text-ink">Informasi Motor</h2>
                <p className="m-0 mt-0.5 text-xs text-muted">
                  Informasi dasar motor dan builder.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <label className="grid gap-1.5 text-sm font-semibold text-ink">
              Nama motor <span className="text-danger">*</span>
              <input
                required
                placeholder="Contoh: Yamaha XSR 155"
                value={form.name}
                onChange={(e) => patch('name', e.target.value)}
                className={inputCls}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-ink">
              Nama builder <span className="text-danger">*</span>
              <input
                required
                placeholder="Nama pemilik atau builder"
                value={form.owner}
                onChange={(e) => patch('owner', e.target.value)}
                className={inputCls}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-ink">
              Kota <span className="text-danger">*</span>
              <input
                required
                placeholder="Contoh: Jakarta"
                value={form.city}
                onChange={(e) => patch('city', e.target.value)}
                className={inputCls}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-ink">
              Aliran modifikasi
              <select
                value={form.type}
                onChange={(e) => patch('type', e.target.value)}
                className={inputCls}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* Section 02 - Build Story */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-sm font-black text-accent">
                02
              </span>
              <div>
                <h2 className="m-0 text-base font-bold text-ink">Cerita Build</h2>
                <p className="m-0 mt-0.5 text-xs text-muted">
                  Ceritakan konsep dan perjalanan modifikasi motor.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <label className="grid gap-1.5 text-sm font-semibold text-ink">
              Cerita build <span className="text-danger">*</span>
              <textarea
                required
                placeholder="Ceritakan inspirasi, konsep, proses modifikasi, dan hal menarik dari motor kamu..."
                value={form.story}
                onChange={(e) => patch('story', e.target.value)}
                className={`${inputCls} min-h-[150px] resize-y`}
              />
            </label>
          </div>
        </section>

        {/* Section 03 - Main Image */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-sm font-black text-accent">
                03
              </span>
              <div>
                <h2 className="m-0 text-base font-bold text-ink">Foto Utama Motor</h2>
                <p className="m-0 mt-0.5 text-xs text-muted">
                  Pilih foto terbaik sebagai cover build kamu.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <ImageUpload
              label="Upload foto utama motor *"
              images={form.image ? [form.image] : []}
              max={1}
              onChange={(a) => patch('image', a[0] || null)}
            />
          </div>
        </section>

        {/* Info Part Terpisah */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surface-2 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="m-0 text-sm font-bold text-ink">
              Upload part modifikasi terpisah
            </p>
            <p className="m-0 mt-0.5 text-xs text-muted">
              Setelah build terpublikasi, kamu bisa menambah atau mengupdate part kapan saja.
            </p>
          </div>

          <Link
            href="/upload/part"
            className={`inline-flex shrink-0 items-center justify-center !rounded-xl !px-4 !py-2.5 text-xs font-bold no-underline ${secondaryBtnCls}`}
          >
            Upload Part Saja
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            <p className="m-0">{error}</p>
          </div>
        )}

        {/* Submit */}
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className={`inline-flex items-center justify-center !rounded-xl !px-5 !py-3 text-sm font-semibold no-underline ${secondaryBtnCls}`}
          >
            Batal
          </Link>

          <button
            type="submit"
            className={`inline-flex cursor-pointer items-center justify-center gap-2 !rounded-xl !px-6 !py-3 text-sm font-bold ${primaryBtnCls}`}
          >
            Publikasikan Build
          </button>
        </div>
      </form>
    </div>
  );
}
