'use client';

import Link from 'next/link';

export default function BuildCard({
  bike,
  isLiked,
  onToggleLike,
}) {
  const partsCount = bike.parts?.length ?? 0;
  const likesCount = bike.likes ?? 0;
  const ownerName = bike.owner || 'Anonymous';
  const cityName = bike.city || 'Unknown City';

  return (
    <article
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-line bg-surface
        transition-all duration-300
        hover:-translate-y-1
        hover:border-accent/50
        hover:shadow-xl hover:shadow-black/10
      "
    >
      {/* Image */}
      <Link
        href={`/build/${bike.id}`}
        className="
          relative block aspect-[4/3]
          overflow-hidden bg-surface-2
          text-ink no-underline
        "
      >
        {bike.image?.src ? (
          <img
            src={bike.image.src}
            alt={bike.name}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div
            className="
              grid h-full w-full place-items-center
              bg-surface-2
            "
          >
            <div className="flex flex-col items-center gap-3 text-muted">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-12 w-12 opacity-40"
              >
                <circle cx="6" cy="17" r="3" />
                <circle cx="18" cy="17" r="3" />
                <path d="M9 17h6M6 14l2-6h5l3 6M8 8 6 5H4m9 3 3-3h3m-3 9 2 3" />
              </svg>

              <span className="text-sm font-black tracking-[0.3em] text-accent">
                GARASI.
              </span>
            </div>
          </div>
        )}

        {/* Image gradient */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t from-black/30 via-transparent to-transparent
            opacity-60 transition-opacity
            group-hover:opacity-100
          "
        />

        {/* Modified parts badge */}
        <div
          className="
            absolute bottom-3 left-3
            flex items-center gap-1.5
            rounded-lg border border-white/10
            bg-black/65 px-2.5 py-1.5
            text-[11px] font-semibold text-white
            backdrop-blur-md
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="M14.7 6.3a4 4 0 0 0-5.5 5.5l-5.5 5.5a2 2 0 1 0 3 3l5.5-5.5a4 4 0 0 0 5.5-5.5l-2.5 2.5-3-3 2.5-2.5Z" />
          </svg>

          <span>{partsCount} Parts</span>
        </div>

        {/* Open build icon */}
        <div
          className="
            absolute right-3 top-3
            grid h-9 w-9 place-items-center
            rounded-full bg-black/50 text-white
            backdrop-blur-md
            transition-all duration-300
            md:translate-y-1 md:opacity-0
            md:group-hover:translate-y-0
            md:group-hover:opacity-100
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
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Bike name */}
        <Link
          href={`/build/${bike.id}`}
          className="text-ink no-underline"
        >
          <h2
            className="
              m-0 line-clamp-2
              text-base font-bold leading-snug
              transition-colors duration-200
              hover:text-accent sm:text-lg
            "
          >
            {bike.name}
          </h2>
        </Link>

        {/* Owner */}
        <div className="mt-3 flex items-center gap-2.5">
          <div
            className="
              grid h-8 w-8 shrink-0 place-items-center
              overflow-hidden rounded-full
              border border-line bg-surface-2
              text-xs font-bold text-accent
            "
          >
            {bike.ownerAvatar?.src ? (
              <img
                src={bike.ownerAvatar.src}
                alt={ownerName}
                className="h-full w-full object-cover"
              />
            ) : (
              ownerName.charAt(0).toUpperCase()
            )}
          </div>

          <div className="min-w-0">
            <p className="m-0 truncate text-[13px] font-semibold text-ink">
              {ownerName}
            </p>

            <p className="m-0 mt-0.5 truncate text-[11px] text-muted">
              {cityName}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            mt-4 flex items-center justify-between
            gap-3 border-t border-line pt-3
          "
        >
          <Link
            href={`/build/${bike.id}`}
            className="
              flex items-center gap-1.5
              text-xs font-semibold text-muted
              no-underline transition
              hover:text-accent
            "
          >
            View Build

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            >
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </Link>

          {/* Like */}
          <button
            type="button"
            aria-label={isLiked ? 'Unlike build' : 'Like build'}
            aria-pressed={Boolean(isLiked)}
            onClick={() => onToggleLike(bike.id)}
            className={`
              flex cursor-pointer items-center gap-1.5
              rounded-lg border px-3 py-1.5
              text-xs font-bold
              transition-all duration-200
              active:scale-90
              ${
                isLiked
                  ? 'border-red-500/20 bg-red-500/10 text-red-500'
                  : 'border-line bg-surface-2 text-muted hover:border-red-500/30 hover:text-red-500'
              }
            `}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isLiked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`
                h-4 w-4 transition-transform
                ${isLiked ? 'scale-110' : ''}
              `}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
            </svg>

            <span>{likesCount}</span>
          </button>
        </div>
      </div>
    </article>
  );
}