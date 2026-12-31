
'use client';

import { useState } from 'react';
import { ALLOWED_TYPES, LIMIT } from '/lib/garage-data';

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () =>
      resolve({
        id: crypto.randomUUID(),
        name: file.name,
        src: reader.result,
      });

    reader.onerror = () => reject(new Error('READ_FAILED'));

    reader.readAsDataURL(file);
  });
}

export default function ImageUpload({
  label,
  images = [],
  onChange,
  max = 5,
}) {
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  async function processFiles(fileList) {
    const files = Array.from(fileList || []);

    if (!files.length) return;

    if (images.length + files.length > max) {
      setError(`Maksimal ${max} foto.`);
      return;
    }

    const invalid = files.some(
      (f) =>
        !ALLOWED_TYPES.includes(f.type) ||
        f.size > LIMIT
    );

    if (invalid) {
      setError('Gunakan JPG, PNG, atau WebP, maksimal 2 MB per foto.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const added = await Promise.all(
        files.map(readFileAsDataURL)
      );

      onChange([...images, ...added]);
    } catch {
      setError('Foto gagal dibaca. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  function pick(e) {
    const files = e.target.files;
    e.target.value = '';
    processFiles(files);
  }

  function removeImage(id) {
    onChange(images.filter((img) => img.id !== id));
    setError('');
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);

    processFiles(e.dataTransfer.files);
  }

  const remaining = max - images.length;

  return (
    <div className="min-w-0">

      {/* Label */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-ink">
          {label}
        </span>

        <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-muted">
          {images.length}/{max} Foto
        </span>
      </div>

      {/* Upload Area */}
      {images.length < max && (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`
            group flex min-h-[170px]
            cursor-pointer flex-col items-center
            justify-center rounded-xl border-2
            border-dashed px-4 py-7 text-center
            transition-all duration-200
            ${
              dragging
                ? 'border-accent bg-accent/10'
                : 'border-line-strong bg-surface-2 hover:border-accent hover:bg-accent/5'
            }
            ${loading ? 'pointer-events-none opacity-60' : ''}
          `}
        >
          <input
            type="file"
            accept={ALLOWED_TYPES.join(',')}
            multiple={max > 1}
            onChange={pick}
            disabled={loading}
            className="sr-only"
          />

          <div className="
            mb-3 grid h-12 w-12 place-items-center
            rounded-xl border border-line
            bg-surface text-accent
            transition-transform duration-200
            group-hover:scale-105
          ">
            {loading ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6 animate-spin"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  strokeOpacity=".25"
                />
                <path d="M21 12a9 9 0 0 0-9-9" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M12 16V4m-5 5 5-5 5 5" />
                <path d="M20 16v4H4v-4" />
              </svg>
            )}
          </div>

          <p className="m-0 text-sm font-bold text-ink">
            {loading ? 'Memproses foto...' : 'Pilih foto untuk diupload'}
          </p>

          <p className="mb-3 mt-1 text-xs text-muted">
            Drag & drop foto ke sini atau pilih dari perangkat.
          </p>

          <span className="
            rounded-lg border border-line
            bg-surface px-4 py-2
            text-xs font-bold text-accent
            transition group-hover:border-accent
          ">
            Pilih Foto
          </span>

          <p className="mb-0 mt-3 text-[10px] text-muted">
            JPG, PNG, WebP · Maks. 2 MB per foto
          </p>
        </label>
      )}

      {/* Preview */}
      {images.length > 0 && (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="m-0 text-xs font-semibold text-muted">
              Foto yang dipilih
            </p>

            {remaining > 0 && (
              <p className="m-0 text-[11px] text-muted">
                Bisa tambah {remaining} foto lagi
              </p>
            )}
          </div>

          <div className="
            grid grid-cols-2 gap-3
            sm:grid-cols-3 lg:grid-cols-4
          ">
            {images.map((img, index) => (
              <div
                key={img.id}
                className="
                  group relative aspect-[4/3]
                  overflow-hidden rounded-xl
                  border border-line bg-surface-2
                "
              >
                <img
                  src={img.src}
                  alt={img.name}
                  className="
                    h-full w-full object-cover
                    transition-transform duration-300
                    group-hover:scale-105
                  "
                />

                {/* Image number */}
                <span className="
                  absolute bottom-2 left-2
                  rounded-md bg-black/65
                  px-2 py-1 text-[10px]
                  font-bold text-white
                  backdrop-blur-sm
                ">
                  Foto {index + 1}
                </span>

                {/* Remove */}
                <button
                  type="button"
                  aria-label={`Hapus ${img.name}`}
                  onClick={() => removeImage(img.id)}
                  className="
                    absolute right-2 top-2
                    grid h-8 w-8 cursor-pointer
                    place-items-center rounded-lg
                    border border-white/20
                    bg-black/65 text-white
                    backdrop-blur-sm
                    transition hover:bg-danger
                    active:scale-90
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="
            mt-3 flex items-start gap-2.5
            rounded-xl border border-danger/30
            bg-danger/10 px-3 py-2.5
            text-sm text-danger
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 h-4 w-4 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4m0 4h.01" />
          </svg>

          <p className="m-0">{error}</p>
        </div>
      )}

    </div>
  );
}
