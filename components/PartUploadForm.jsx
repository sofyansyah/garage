'use client';

import { useState } from 'react';
import ImageUpload from '/components/ImageUpload';
import { inputCls, makePart, primaryBtnCls } from '/lib/garage-data';

export default function PartUploadForm({
  bikeId,
  bikes = [],
  onSubmitPart,
  submitLabel = 'Upload Part',
}) {
  const [selectedBikeId, setSelectedBikeId] = useState(
    bikeId || bikes[0]?.id || ''
  );
  const [part, setPart] = useState(() => makePart());
  const [localError, setLocalError] = useState('');

  const targetBikeId = bikeId || selectedBikeId;

  function patchPart(key, value) {
    setPart((prev) => ({ ...prev, [key]: value }));
    setLocalError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLocalError('');

    if (!targetBikeId) {
      setLocalError('Pilih build motor tujuan terlebih dahulu.');
      return;
    }

    if (!part.name.trim()) {
      setLocalError('Nama part wajib diisi.');
      return;
    }

    if (!part.images.length) {
      setLocalError('Upload minimal 1 foto part.');
      return;
    }

    const ok = onSubmitPart?.(targetBikeId, {
      ...part,
      id: crypto.randomUUID(),
      name: part.name.trim(),
      description: part.description.trim(),
    });

    if (ok !== false) {
      setPart(makePart());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {!bikeId && (
        <label className="grid gap-1.5 text-sm font-semibold text-ink">
          Pilih build motor <span className="text-danger">*</span>
          <select
            value={selectedBikeId}
            onChange={(e) => {
              setSelectedBikeId(e.target.value);
              setLocalError('');
            }}
            className={inputCls}
          >
            {bikes.length === 0 && (
              <option value="">Belum ada build tersedia</option>
            )}
            {bikes.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} — {b.owner} ({b.city})
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Nama part <span className="text-danger">*</span>
        <input
          required
          placeholder="Contoh: Knalpot custom"
          value={part.name}
          onChange={(e) => patchPart('name', e.target.value)}
          className={inputCls}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Deskripsi
        <textarea
          placeholder="Detail modifikasi, bahan, brand, atau alasan memilih part ini..."
          value={part.description}
          onChange={(e) => patchPart('description', e.target.value)}
          className={`${inputCls} min-h-[100px] resize-y`}
        />
      </label>

      <ImageUpload
        label="Upload foto part *"
        images={part.images}
        onChange={(imgs) => patchPart('images', imgs)}
      />

      {localError && (
        <div
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {localError}
        </div>
      )}

      <button
        type="submit"
        disabled={!targetBikeId}
        className={`inline-flex w-fit cursor-pointer items-center justify-center !rounded-xl !px-5 !py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 ${primaryBtnCls}`}
      >
        {submitLabel}
      </button>
    </form>
  );
}
