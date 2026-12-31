'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useGarage } from '/context/GarageContext';
import PartUploadForm from '/components/PartUploadForm';
import { secondaryBtnCls } from '/lib/garage-data';

export default function UploadPartPage() {
  const router = useRouter();
  const { bikes, addPartToBike } = useGarage();
  const [savedBikeId, setSavedBikeId] = useState('');

  function handleAddPart(bikeId, newPart) {
    if (typeof addPartToBike !== 'function') return false;
    addPartToBike(bikeId, newPart);
    setSavedBikeId(bikeId);
    return true;
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Add Modification
          </span>
          <h1 className="m-0 mt-1 text-[clamp(30px,5vw,40px)] font-black text-accent">
            Upload Part.
          </h1>
          <p className="mt-1 text-sm text-muted">
            Tambahkan part baru ke build yang sudah ada kapan saja.
          </p>
        </div>

        <Link
          href="/upload"
          className={`inline-flex items-center justify-center !rounded-xl !px-4 !py-2.5 text-xs font-bold no-underline ${secondaryBtnCls}`}
        >
          Upload Build Baru
        </Link>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <PartUploadForm
          bikes={bikes}
          onSubmitPart={handleAddPart}
          submitLabel="Simpan ke Build"
        />

        {savedBikeId && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-ink">
            <span>Part berhasil ditambahkan.</span>
            <button
              type="button"
              onClick={() => router.push(`/build/${savedBikeId}`)}
              className="cursor-pointer font-bold text-accent underline"
            >
              Lihat Build
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
