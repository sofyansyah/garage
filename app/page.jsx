'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useGarage } from '../context/GarageContext';
import BuildCard from '../components/BuildCard';
import {
  categories,
  inputCls,
  primaryBtnCls,
} from '../lib/garage-data';

/* =========================================
   ICONS
========================================= */

function SearchIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function PlusIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function CloseIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function FilterIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 7h16M7 12h10m-7 5h4" />
    </svg>
  );
}

function BikeIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="18.5" cy="17.5" r="3.5" />
      <path d="M5.5 17.5 9 10h4l5.5 7.5" />
      <path d="M9 10 7.5 7H5" />
      <path d="M13 10l2-4h2" />
      <path d="M10 17.5h8.5" />
      <path d="m12 6 3 4" />
    </svg>
  );
}

function GridIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function AlertIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4m0 4h.01" />
    </svg>
  );
}

/* =========================================
   LOADING SKELETON
========================================= */

function BuildCardSkeleton() {
  return (
    <div
      className="
        overflow-hidden rounded-2xl
        border border-line bg-surface
      "
    >
      {/* Image */}
      <div className="aspect-[4/3] animate-pulse bg-surface-2" />

      {/* Content */}
      <div className="grid gap-3 p-4">
        <div className="h-3 w-16 animate-pulse rounded-md bg-surface-2" />

        <div className="h-5 w-4/5 animate-pulse rounded-md bg-surface-2" />

        <div className="h-3 w-3/5 animate-pulse rounded-md bg-surface-2" />

        <div className="mt-2 h-px bg-line" />

        <div className="flex items-center justify-between">
          <div className="h-4 w-16 animate-pulse rounded-md bg-surface-2" />

          <div className="h-8 w-14 animate-pulse rounded-lg bg-surface-2" />
        </div>
      </div>
    </div>
  );
}

function ExploreSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat build"
      className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2
        lg:grid-cols-3
      "
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <BuildCardSkeleton key={index} />
      ))}

      <span className="sr-only">
        Memuat garasi...
      </span>
    </div>
  );
}

/* =========================================
   EMPTY STATE
========================================= */

function ExploreEmptyState({
  hasFilter,
  onReset,
}) {
  return (
    <div
      className="
        flex min-h-[300px] flex-col
        items-center justify-center gap-4
        rounded-2xl border border-dashed
        border-line bg-surface/50
        px-5 py-10 text-center
      "
    >
      {/* Icon */}

      <div
        className="
          grid h-16 w-16 place-items-center
          rounded-2xl border border-line
          bg-surface-2 text-accent
        "
      >
        {hasFilter ? (
          <SearchIcon className="h-7 w-7" />
        ) : (
          <BikeIcon className="h-8 w-8" />
        )}
      </div>

      {/* Text */}

      <div className="grid max-w-sm gap-1.5">
        <h3 className="m-0 text-lg font-bold text-ink">
          {hasFilter
            ? 'Build tidak ditemukan'
            : 'Belum ada build'}
        </h3>

        <p className="m-0 text-sm leading-relaxed text-muted">
          {hasFilter
            ? 'Coba gunakan kata kunci atau kategori lain untuk menemukan build yang kamu cari.'
            : 'Jadilah bagian pertama dari komunitas dengan membagikan hasil modifikasi motormu.'}
        </p>
      </div>

      {/* Action */}

      {hasFilter ? (
        <button
          type="button"
          onClick={onReset}
          className="
            inline-flex items-center gap-2
            rounded-xl border border-line
            bg-surface px-4 py-2.5
            text-sm font-semibold text-ink
            transition hover:border-line-strong
            hover:bg-surface-2
            active:scale-[0.98]
          "
        >
          <CloseIcon />
          Reset pencarian
        </button>
      ) : (
        <Link
          href="/upload"
          className={`
            ${primaryBtnCls}
            inline-flex items-center gap-2
            rounded-xl no-underline
          `}
        >
          <PlusIcon />
          Upload Build Pertama
        </Link>
      )}
    </div>
  );
}

/* =========================================
   MAIN PAGE
========================================= */

export default function ExplorePage() {
  const {
    bikes,
    liked,
    ready,
    error,
    toggleLike,
  } = useGarage();

  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('Semua');

  /* =========================================
     SEARCH & FILTER
  ========================================= */

  const visibleBikes = useMemo(() => {
    const q = search.trim().toLowerCase();

    return bikes.filter((bike) => {
      const matchCat =
        cat === 'Semua' || bike.type === cat;

      const searchableText = [
        bike.name,
        bike.owner,
        bike.city,
        bike.type,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return matchCat && searchableText.includes(q);
    });
  }, [bikes, cat, search]);

  const hasFilter =
    Boolean(search.trim()) || cat !== 'Semua';

  const categoryList = [
    'Semua',
    ...categories.filter(
      (category) => category !== 'Semua'
    ),
  ];

  function resetFilters() {
    setSearch('');
    setCat('Semua');
  }

  /* =========================================
     RENDER
  ========================================= */

  return (
    <main
      className="
        mx-auto grid max-w-[1100px]
        gap-6 pb-8
        sm:gap-7 sm:pb-12
      "
    >
      {/* =================================
          HEADER
      ================================= */}

      <header
        className="
          flex flex-col gap-4
          sm:flex-row sm:items-end
          sm:justify-between
        "
      >
        {/* Heading */}

        <div className="grid gap-2">
          {/* Eyebrow */}

          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-accent" />

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-accent
              "
            >
              Garage Community
            </span>
          </div>

          {/* Title */}

          <h1
            className="
              m-0 font-display
              text-[clamp(32px,5vw,46px)]
              font-extrabold leading-[1.08]
              tracking-tight text-ink
            "
          >
            Discover
            <span className="text-accent">
              {' '}Builds.
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              m-0 max-w-lg
              text-sm leading-relaxed
              text-muted sm:text-[15px]
            "
          >
            Temukan inspirasi modifikasi, eksplorasi
            berbagai build, dan lihat detail part dari
            komunitas motor.
          </p>
        </div>

        {/* Upload Button */}

        <Link
          href="/upload"
          className={`
            ${primaryBtnCls}
            inline-flex shrink-0
            items-center justify-center gap-2
            self-start rounded-xl px-4
            no-underline
            transition active:scale-[0.98]
            sm:self-auto
          `}
        >
          <PlusIcon className="h-5 w-5" />

          <span>Upload Build</span>
        </Link>
      </header>

      {/* =================================
          ERROR MESSAGE
      ================================= */}

      {error && (
        <div
          role="alert"
          className="
            flex items-start gap-3
            rounded-xl border border-danger/30
            bg-danger/10 px-4 py-3
            text-danger
          "
        >
          <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />

          <div className="grid gap-1">
            <span className="text-sm font-semibold">
              Gagal memuat build
            </span>

            <span className="text-xs leading-relaxed">
              {error}
            </span>
          </div>
        </div>
      )}

      {/* =================================
          SEARCH & FILTER PANEL
      ================================= */}

      <section
        aria-label="Pencarian dan filter build"
        className="
          grid gap-4 rounded-2xl
          border border-line bg-surface
          p-3 sm:gap-4 sm:p-4
        "
      >
        {/* Search Header */}

        <div className="flex items-center gap-2">
          <SearchIcon className="h-4 w-4 text-accent" />

          <h2 className="m-0 text-sm font-bold text-ink">
            Temukan Build
          </h2>

          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="
                ml-auto inline-flex items-center
                gap-1 text-xs font-medium
                text-muted transition
                hover:text-accent
              "
            >
              <CloseIcon className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>

        {/* Search Input */}

        <div className="relative">
          <label
            htmlFor="build-search"
            className="sr-only"
          >
            Cari motor, kota, atau builder
          </label>

          <span
            className="
              pointer-events-none absolute
              left-3.5 top-1/2 z-10
              -translate-y-1/2 text-muted
            "
          >
            <SearchIcon className="h-4 w-4" />
          </span>

          <input
            id="build-search"
            type="search"
            placeholder="Cari motor, kota, builder..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className={`
              ${inputCls}
              w-full rounded-xl
              !pl-10 !pr-10
              [&::-webkit-search-cancel-button]:hidden
            `}
          />

          {/* Clear Search */}

          {search && (
            <button
              type="button"
              aria-label="Hapus pencarian"
              onClick={() => setSearch('')}
              className="
                absolute right-2 top-1/2
                grid h-8 w-8
                -translate-y-1/2 place-items-center
                rounded-lg text-muted
                transition hover:bg-surface-2
                hover:text-ink
              "
            >
              <CloseIcon />
            </button>
          )}
        </div>

        {/* Divider */}

        <div className="h-px bg-line" />

        {/* Category Header */}

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FilterIcon className="h-4 w-4 text-muted" />

            <span
              className="
                text-[11px] font-semibold
                uppercase tracking-[0.12em]
                text-muted
              "
            >
              Kategori
            </span>
          </div>

          {cat !== 'Semua' && (
            <span
              className="
                rounded-md bg-accent/10
                px-2 py-1 text-[10px]
                font-semibold text-accent
              "
            >
              {cat}
            </span>
          )}
        </div>

        {/* Categories */}

        <div
          className="
            flex flex-wrap gap-2
          "
        >
          {categoryList.map((category) => {
            const active = cat === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(category)}
                className={`
                  cursor-pointer rounded-lg
                  border px-3.5 py-2
                  text-xs font-semibold
                  transition duration-200
                  active:scale-[0.96]
                  sm:text-sm
                  ${
                    active
                      ? `
                        border-accent bg-accent
                        text-on-accent
                      `
                      : `
                        border-line bg-surface
                        text-muted
                        hover:border-line-strong
                        hover:bg-surface-2
                        hover:text-ink
                      `
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================
          BUILD COLLECTION
      ================================= */}

      <section
        aria-label="Daftar build"
        className="grid gap-4 sm:gap-5"
      >
        {/* Collection Header */}

        <div className="flex items-end justify-between gap-3">
          <div className="grid gap-1">
            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-muted
              "
            >
              {hasFilter
                ? 'Search Results'
                : 'Community Showcase'}
            </span>

            <div className="flex items-center gap-2">
              <GridIcon className="h-5 w-5 text-accent" />

              <h2
                className="
                  m-0 font-display
                  text-lg font-bold
                  tracking-tight text-ink
                  sm:text-xl
                "
              >
                {hasFilter
                  ? 'Hasil Pencarian'
                  : 'Explore Builds'}
              </h2>
            </div>
          </div>

          {/* Build Counter */}

          {ready && (
            <div
              className="
                flex shrink-0 items-center gap-2
                rounded-lg border border-line
                bg-surface px-2.5 py-1.5
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />

              <span
                className="
                  font-mono text-[10px]
                  font-semibold uppercase
                  tracking-wider text-muted
                  sm:text-xs
                "
              >
                {String(
                  visibleBikes.length
                ).padStart(2, '0')}{' '}
                Builds
              </span>
            </div>
          )}
        </div>

        {/* Active Search Summary */}

        {hasFilter && ready && (
          <div
            className="
              flex flex-wrap items-center
              gap-2 text-xs text-muted
            "
          >
            <span>Filter aktif:</span>

            {search.trim() && (
              <span
                className="
                  rounded-md border border-line
                  bg-surface px-2 py-1
                  text-ink
                "
              >
                "{search.trim()}"
              </span>
            )}

            {cat !== 'Semua' && (
              <span
                className="
                  rounded-md border border-line
                  bg-surface px-2 py-1
                  text-ink
                "
              >
                {cat}
              </span>
            )}
          </div>
        )}

        {/* Loading */}

        {!ready ? (
          <ExploreSkeleton />
        ) : visibleBikes.length === 0 ? (
          /* Empty State */

          <ExploreEmptyState
            hasFilter={hasFilter}
            onReset={resetFilters}
          />
        ) : (
          /* Build Grid */

          <div
            className="
              grid grid-cols-1
              items-stretch gap-4
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {visibleBikes.map((bike) => (
              <div
                key={bike.id}
                className="
                  min-w-0 transition
                  duration-300
                  hover:-translate-y-1
                "
              >
                <BuildCard
                  bike={bike}
                  isLiked={liked.includes(bike.id)}
                  onToggleLike={toggleLike}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =================================
          FOOTER
      ================================= */}

      <footer
        className="
          flex flex-wrap items-center
          justify-between gap-3
          border-t border-line pt-5
        "
      >
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />

          <span className="text-xs text-muted">
            Dibangun oleh komunitas, untuk komunitas.
          </span>
        </div>

        <span
          className="
            font-mono text-[10px]
            uppercase tracking-[0.15em]
            text-muted
          "
        >
          Built by the community.
        </span>
      </footer>
    </main>
  );
}