
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useGarage } from '/context/GarageContext';
import BuildCard from '/components/BuildCard';
import { primaryBtnCls } from '/lib/garage-data';

export default function GarasiSayaPage() {
  const { bikes, liked, ready, error, toggleLike } = useGarage();

  const myBikes = useMemo(
    () => bikes.filter((b) => b.mine),
    [bikes]
  );

  const totalParts = useMemo(
    () => myBikes.reduce((total, bike) => total + (bike.parts?.length ?? 0), 0),
    [myBikes]
  );

  return (
    <div className="mx-auto w-full max-w-7xl">

      {/* Header */}
      <section className="mb-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-7 rounded-full bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Personal Garage
              </span>
            </div>

            <h1 className="
              m-0 text-[clamp(32px,5vw,44px)]
              font-black leading-tight tracking-tight
              text-accent
            ">
              Garasi Saya.
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Semua motor dan hasil modifikasi yang kamu bangun,
              kumpulkan, dan bagikan dalam satu garasi.
            </p>
          </div>

          <Link
            href="/upload"
            className={`
              inline-flex w-full items-center justify-center
              gap-2 !rounded-xl !px-5 !py-3
              text-sm font-bold no-underline
              sm:w-auto
              ${primaryBtnCls}
            `}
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
              <path d="M12 5v14M5 12h14" />
            </svg>
            Upload Build
          </Link>

        </div>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="
            mb-5 flex items-start gap-3
            rounded-xl border border-danger/30
            bg-danger/10 p-4 text-sm text-danger
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 h-5 w-5 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4m0 4h.01" />
          </svg>

          <p className="m-0">{error}</p>
        </div>
      )}

      {/* Statistics */}
      {ready && (
        <section className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">

          <div className="
            rounded-xl border border-line
            bg-surface p-4 sm:p-5
          ">
            <div className="mb-3 flex items-center gap-2 text-muted">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <circle cx="6" cy="17" r="3" />
                <circle cx="18" cy="17" r="3" />
                <path d="M9 17h6M6 14l2-6h5l3 6" />
              </svg>
              <span className="text-xs font-semibold">
                Total Builds
              </span>
            </div>

            <p className="m-0 text-2xl font-black text-ink">
              {myBikes.length}
            </p>
          </div>

          <div className="
            rounded-xl border border-line
            bg-surface p-4 sm:p-5
          ">
            <div className="mb-3 flex items-center gap-2 text-muted">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M14.7 6.3a4 4 0 0 0-5.5 5.5l-5.5 5.5a2 2 0 1 0 3 3l5.5-5.5a4 4 0 0 0 5.5-5.5l-2.5 2.5-3-3 2.5-2.5Z" />
              </svg>
              <span className="text-xs font-semibold">
                Modified Parts
              </span>
            </div>

            <p className="m-0 text-2xl font-black text-ink">
              {totalParts}
            </p>
          </div>

          <div className="
            col-span-2 rounded-xl border border-line
            bg-surface p-4 sm:col-span-1 sm:p-5
          ">
            <div className="mb-3 flex items-center gap-2 text-muted">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              <span className="text-xs font-semibold">
                Liked Builds
              </span>
            </div>

            <p className="m-0 text-2xl font-black text-ink">
              {myBikes.filter((b) => liked.includes(b.id)).length}
            </p>
          </div>

        </section>
      )}

      {/* Section Heading */}
      <section>
        <div className="
          mb-4 flex flex-wrap items-center
          justify-between gap-3
        ">
          <div>
            <h2 className="m-0 text-lg font-bold text-ink">
              Koleksi Build
            </h2>
            <p className="m-0 mt-1 text-xs text-muted">
              {ready
                ? `${myBikes.length} build tersimpan di garasi kamu`
                : 'Memuat koleksi build...'}
            </p>
          </div>
        </div>

        {/* Loading */}
        {!ready ? (
          <div className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
          ">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="
                  overflow-hidden rounded-2xl
                  border border-line bg-surface
                "
              >
                <div className="aspect-[4/3] animate-pulse bg-surface-2" />

                <div className="space-y-3 p-4">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-surface-2" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-surface-2" />
                  <div className="h-9 animate-pulse rounded bg-surface-2" />
                </div>
              </div>
            ))}
          </div>
        ) : myBikes.length === 0 ? (

          /* Empty State */
          <div className="
            flex flex-col items-center
            justify-center rounded-2xl
            border border-dashed border-line-strong
            bg-surface px-5 py-14 text-center
          ">
            <div className="
              mb-5 grid h-16 w-16 place-items-center
              rounded-2xl border border-line
              bg-surface-2 text-accent
            ">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8"
              >
                <circle cx="6" cy="17" r="3" />
                <circle cx="18" cy="17" r="3" />
                <path d="M9 17h6M6 14l2-6h5l3 6M8 8 6 5H4" />
              </svg>
            </div>

            <h3 className="m-0 text-xl font-bold text-ink">
              Garasi Masih Kosong
            </h3>

            <p className="
              mb-6 mt-2 max-w-sm
              text-sm leading-relaxed text-muted
            ">
              Belum ada build di garasi kamu.
              Mulai dokumentasikan motor dan modifikasi
              pertamamu sekarang.
            </p>

            <Link
              href="/upload"
              className={`
                inline-flex items-center justify-center
                gap-2 !rounded-xl !px-5 !py-3
                text-sm font-bold no-underline
                ${primaryBtnCls}
              `}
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
                <path d="M12 5v14M5 12h14" />
              </svg>
              Buat Build Pertama
            </Link>
          </div>

        ) : (

          /* Build Grid */
          <div className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
          ">
            {myBikes.map((bike) => (
              <BuildCard
                key={bike.id}
                bike={bike}
                isLiked={liked.includes(bike.id)}
                onToggleLike={toggleLike}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
