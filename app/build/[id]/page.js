'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useGarage } from '/context/GarageContext';
import ImageUpload from '/components/ImageUpload';
import {
  inputCls,
  makePart,
  primaryBtnCls,
  secondaryBtnCls,
} from '/lib/garage-data';

/* =========================================
   ICONS
========================================= */

function ArrowLeftIcon({ className = 'h-4 w-4' }) {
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
      <path d="m12 19-7-7 7-7" />
      <path d="M5 12h14" />
    </svg>
  );
}

function HeartIcon({
  filled = false,
  className = 'h-5 w-5',
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

function WrenchIcon({ className = 'h-4 w-4' }) {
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
      <path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L3 18l3 3 6.5-6.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-3-3Z" />
      <path d="m15 6 3-3" />
    </svg>
  );
}

function MessageIcon({ className = 'h-4 w-4' }) {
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
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
    </svg>
  );
}

function ImageIcon({ className = 'h-5 w-5' }) {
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
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

function MapPinIcon({ className = 'h-4 w-4' }) {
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
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CloseIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function ZoomIcon({ className = 'h-4 w-4' }) {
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
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

function ChevronLeftIcon({ className = 'h-5 w-5' }) {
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
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className = 'h-5 w-5' }) {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/* =========================================
   HELPERS
========================================= */

function formatNumber(value = 0) {
  return String(Number(value) || 0).padStart(2, '0');
}

function getInitial(name = '') {
  return String(name).trim().charAt(0).toUpperCase() || '?';
}

function getImageSrc(image) {
  if (typeof image === 'string') return image;
  return image?.src || '';
}

function getImageName(image, fallback = 'Foto modifikasi') {
  if (typeof image === 'string') return fallback;
  return image?.name || fallback;
}

/* =========================================
   IMAGE COMPONENT
========================================= */

function BuildImage({
  src,
  alt,
  className = '',
  onClick,
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`grid place-items-center bg-surface-2 text-muted ${className}`}
      >
        <div className="flex flex-col items-center gap-3">
          <ImageIcon className="h-8 w-8 opacity-40" />

          <span className="font-display text-lg font-bold tracking-[0.25em] text-accent">
            GARASI.
          </span>

          <span className="text-xs opacity-60">
            Foto tidak tersedia
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onClick={onClick}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}

/* =========================================
   LOADING SKELETON
========================================= */

function BuildDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat detail build"
      className="mx-auto grid max-w-[1100px] animate-pulse gap-7 sm:gap-9"
    >
      <div className="h-10 w-44 rounded-xl bg-surface-2" />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="aspect-[4/3] rounded-2xl bg-surface-2 lg:col-span-7" />

        <div className="grid content-start gap-4 lg:col-span-5">
          <div className="h-5 w-24 rounded-md bg-surface-2" />
          <div className="h-10 w-4/5 rounded-lg bg-surface-2" />
          <div className="h-4 w-3/5 rounded-md bg-surface-2" />
          <div className="h-16 rounded-xl bg-surface-2" />
          <div className="h-24 rounded-xl bg-surface-2" />
        </div>
      </div>

      <div className="h-px bg-line" />

      <div className="h-8 w-48 rounded-md bg-surface-2" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-72 rounded-2xl bg-surface-2" />
        <div className="h-72 rounded-2xl bg-surface-2" />
      </div>

      <span className="sr-only">Memuat detail build...</span>
    </div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  count,
  countLabel,
  icon,
}) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div className="grid gap-1">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </span>

        <div className="flex items-center gap-2.5">
          <span className="text-accent">{icon}</span>

          <h2 className="m-0 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {title}
          </h2>
        </div>
      </div>

      <span className="shrink-0 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted sm:text-xs">
        {formatNumber(count)} {countLabel}
      </span>
    </div>
  );
}

/* =========================================
   PART CARD
========================================= */

function PartCard({
  part,
  index,
  onOpenImage,
  onCommentPart,
  onRemovePart,
}) {
  const images = Array.isArray(part.images)
    ? part.images
    : [];

  const partName = part.name || 'Unnamed Part';

  return (
    <article
      className="
        group flex min-w-0 flex-col gap-4
        rounded-2xl border border-line bg-surface p-3
        transition duration-300
        hover:border-line-strong hover:bg-surface-2/30
        sm:p-4
      "
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="
            grid h-10 w-10 shrink-0 place-items-center
            rounded-xl border border-line bg-surface-2
            font-mono text-xs font-bold text-accent
            sm:h-11 sm:w-11
          "
        >
          {formatNumber(index + 1)}
        </div>

        <div className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Modified Part
          </span>

          <h3 className="m-0 mt-1 break-words text-base font-bold leading-snug text-ink sm:text-lg">
            {partName}
          </h3>
        </div>

        {images.length > 0 && (
          <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-surface-2 px-2 py-1.5 text-xs text-muted">
            <ImageIcon className="h-3.5 w-3.5" />
            <span>{images.length}</span>
          </div>
        )}
      </div>

      {/* Description */}
      {part.description && (
        <p className="m-0 whitespace-pre-line break-words text-sm leading-relaxed text-muted">
          {part.description}
        </p>
      )}

      {/* Images */}
      {images.length > 0 ? (
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1 sm:gap-3">
          {images.map((image, imageIndex) => {
            const src = getImageSrc(image);

            if (!src) return null;

            return (
              <button
                key={
                  image?.id ||
                  `${part.id || index}-${imageIndex}`
                }
                type="button"
                aria-label={`Perbesar foto ${partName} ${imageIndex + 1}`}
                onClick={() =>
                  onOpenImage(images, imageIndex, partName)
                }
                className="
                  group/image relative block w-full
                  overflow-hidden rounded-xl border border-line
                  bg-surface-2 text-left
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-accent
                "
              >
                <BuildImage
                  src={src}
                  alt={getImageName(
                    image,
                    `${partName} ${imageIndex + 1}`
                  )}
                  className="
                    aspect-[4/3] w-full object-cover
                    transition duration-500
                    group-hover/image:scale-105
                  "
                />

                <span
                  className="
                    absolute right-2 top-2
                    grid h-8 w-8 place-items-center
                    rounded-lg bg-black/60 text-white
                    opacity-0 backdrop-blur-sm
                    transition
                    group-hover/image:opacity-100
                    max-sm:opacity-100
                  "
                >
                  <ZoomIcon className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className="
            mt-auto flex min-h-20 items-center justify-center
            gap-2 rounded-xl border border-dashed border-line
            bg-surface-2/40 px-3 py-4 text-muted
          "
        >
          <ImageIcon className="h-4 w-4 opacity-60" />
          <span className="text-xs">Belum ada foto part</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
        <button
          type="button"
          onClick={() => onCommentPart(part, index)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
        >
          <MessageIcon className="h-3.5 w-3.5" />
          Komentari part ini
        </button>

        {onRemovePart && part.id && (
          <button
            type="button"
            onClick={() => onRemovePart(part.id)}
            className="cursor-pointer rounded-lg border border-red-500/20 bg-red-500/5 px-2.5 py-1.5 text-[11px] font-semibold text-red-500 transition hover:bg-red-500/10"
          >
            Hapus
          </button>
        )}
      </div>
    </article>
  );
}

/* =========================================
   IMAGE LIGHTBOX
========================================= */

function ImageLightbox({
  gallery,
  setGallery,
  onClose,
}) {
  const isOpen = Boolean(gallery);

  const images = gallery?.images || [];
  const activeIndex = gallery?.index || 0;
  const activeImage = images[activeIndex];

  function previousImage() {
    setGallery((current) => {
      if (!current) return current;

      return {
        ...current,
        index:
          (current.index - 1 + current.images.length) %
          current.images.length,
      };
    });
  }

  function nextImage() {
    setGallery((current) => {
      if (!current) return current;

      return {
        ...current,
        index:
          (current.index + 1) % current.images.length,
      };
    });
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'ArrowLeft') {
        setGallery((current) => {
          if (!current) return current;

          return {
            ...current,
            index:
              (current.index - 1 + current.images.length) %
              current.images.length,
          };
        });
      }

      if (event.key === 'ArrowRight') {
        setGallery((current) => {
          if (!current) return current;

          return {
            ...current,
            index:
              (current.index + 1) % current.images.length,
          };
        });
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, setGallery]);

  if (!gallery || !activeImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri foto ${gallery.title}`}
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-black/90 p-3 backdrop-blur-md
        sm:p-6
      "
      onClick={onClose}
    >
      <div
        className="
          relative flex max-h-[92vh] w-full
          max-w-5xl flex-col overflow-hidden
          rounded-2xl border border-white/10
          bg-[#111111] shadow-2xl
        "
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3 className="m-0 truncate text-sm font-semibold text-white sm:text-base">
              {gallery.title}
            </h3>

            <p className="m-0 mt-1 font-mono text-xs text-white/50">
              {activeIndex + 1} / {images.length}
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup galeri"
            onClick={onClose}
            className="
              grid h-10 w-10 shrink-0 place-items-center
              rounded-xl border border-white/10
              text-white transition hover:bg-white/10
            "
          >
            <CloseIcon />
          </button>
        </div>

        {/* Image */}
        <div className="relative grid min-h-[280px] flex-1 place-items-center bg-black sm:min-h-[420px]">
          <BuildImage
            src={getImageSrc(activeImage)}
            alt={getImageName(activeImage, gallery.title)}
            className="
              max-h-[72vh] min-h-[280px] w-full
              object-contain sm:min-h-[420px]
            "
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={previousImage}
                className="
                  absolute left-2 top-1/2
                  grid h-10 w-10 -translate-y-1/2
                  place-items-center rounded-full
                  bg-black/70 text-white backdrop-blur
                  transition hover:bg-black/90 sm:left-4
                "
              >
                <ChevronLeftIcon />
              </button>

              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={nextImage}
                className="
                  absolute right-2 top-1/2
                  grid h-10 w-10 -translate-y-1/2
                  place-items-center rounded-full
                  bg-black/70 text-white backdrop-blur
                  transition hover:bg-black/90 sm:right-4
                "
              >
                <ChevronRightIcon />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Navigation */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3 sm:p-4">
            {images.map((image, index) => (
              <button
                key={image?.id || index}
                type="button"
                aria-label={`Lihat foto ${index + 1}`}
                aria-pressed={activeIndex === index}
                onClick={() =>
                  setGallery((current) => ({
                    ...current,
                    index,
                  }))
                }
                className={`
                  h-14 w-20 shrink-0 overflow-hidden
                  rounded-lg border-2 transition
                  ${
                    activeIndex === index
                      ? 'border-white opacity-100'
                      : 'border-transparent opacity-40 hover:opacity-80'
                  }
                `}
              >
                <BuildImage
                  src={getImageSrc(image)}
                  alt={getImageName(
                    image,
                    `Thumbnail ${index + 1}`
                  )}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================
   EMPTY STATE
========================================= */

function EmptyState({
  icon,
  title,
  description,
}) {
  return (
    <div
      className="
        flex flex-col items-center justify-center
        gap-2 rounded-2xl border border-dashed border-line
        bg-surface/50 px-5 py-10 text-center
      "
    >
      <div className="mb-1 grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface-2 text-muted">
        {icon}
      </div>

      <h3 className="m-0 text-sm font-semibold text-ink">
        {title}
      </h3>

      <p className="m-0 max-w-sm text-sm leading-relaxed text-muted">
        {description}
      </p>
    </div>
  );
}

/* =========================================
   MAIN PAGE
========================================= */

export default function BuildDetailPage() {
  const { id } = useParams();

  const {
    bikes,
    liked,
    ready,
    toggleLike,
    addComment,
    addPartToBike,
    removePartFromBike,
  } = useGarage();

  // State Part Upload
  const [showPartForm, setShowPartForm] = useState(false);
  const [draftPart, setDraftPart] = useState(() => makePart());
  const [partError, setPartError] = useState('');

  // State Comment
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentTarget, setCommentTarget] = useState('bike'); // 'bike' | 'part'
  const [commentPartId, setCommentPartId] = useState('');
  const [commentFilter, setCommentFilter] = useState('all'); // 'all' | 'bike' | 'part'
  const [commentError, setCommentError] = useState('');

  // State Lightbox
  const [gallery, setGallery] = useState(null);

  const bike = bikes.find(
    (item) => String(item.id) === String(id)
  );

  const closeGallery = () => setGallery(null);

  /* =========================================
     LOADING
  ========================================= */

  if (!ready) {
    return <BuildDetailSkeleton />;
  }

  /* =========================================
     NOT FOUND
  ========================================= */

  if (!bike) {
    return (
      <div className="mx-auto grid max-w-[1100px] gap-5">
        <Link
          href="/"
          className={`
            ${secondaryBtnCls}
            inline-flex items-center gap-2
            justify-self-start no-underline
          `}
        >
          <ArrowLeftIcon />
          Kembali ke Explore
        </Link>

        <EmptyState
          icon={<WrenchIcon className="h-6 w-6" />}
          title="Build tidak ditemukan"
          description="Build mungkin sudah dihapus atau alamat yang kamu buka tidak tersedia."
        />
      </div>
    );
  }

  const parts = Array.isArray(bike.parts)
    ? bike.parts
    : [];

  const comments = Array.isArray(bike.comments)
    ? bike.comments
    : [];

  const filteredComments = comments.filter((comment) => {
    if (commentFilter === 'all') return true;
    const type = comment.targetType === 'part' ? 'part' : 'bike';
    return type === commentFilter;
  });

  const isLiked = liked.includes(bike.id);

  const bikeName = bike.name || 'Unnamed Build';
  const ownerName = bike.owner || 'Anonymous';
  const cityName = bike.city || 'Lokasi belum ditambahkan';

  const heroImage = getImageSrc(bike.image);

  /* =========================================
     HANDLERS
  ========================================= */

  function handleAddPart(event) {
    event.preventDefault();
    setPartError('');

    const cleanName = draftPart.name.trim();
    const cleanDesc = draftPart.description.trim();
    const images = Array.isArray(draftPart.images) ? draftPart.images : [];

    if (!cleanName) {
      setPartError('Nama part wajib diisi.');
      return;
    }

    if (!images.length) {
      setPartError('Upload minimal 1 foto part.');
      return;
    }

    if (typeof addPartToBike !== 'function') {
      setPartError('Fungsi addPartToBike belum tersedia di GarageContext.');
      return;
    }

    const saved = addPartToBike(bike.id, {
      id: crypto.randomUUID(),
      name: cleanName,
      description: cleanDesc,
      images,
    });

    if (saved === false) {
      setPartError('Part gagal disimpan. Silakan coba lagi.');
      return;
    }

    setDraftPart(makePart());
    setShowPartForm(false);
  }

  function handleJumpToPartComment(part, index) {
    setCommentTarget('part');
    setCommentPartId(String(part.id || index));
    setCommentError('');
    const el = document.getElementById('comments');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleCommentSubmit(event) {
    event.preventDefault();

    const cleanAuthor = author.trim();
    const cleanComment = commentText.trim();

    if (!cleanAuthor || !cleanComment) {
      setCommentError('Isi nama dan komentar terlebih dahulu.');
      return;
    }

    const selectedPart =
      commentTarget === 'part'
        ? parts.find(
            (p, idx) => String(p.id || idx) === String(commentPartId)
          )
        : null;

    if (commentTarget === 'part' && !selectedPart) {
      setCommentError('Pilih part yang ingin dikomentari.');
      return;
    }

    const result = addComment(bike.id, {
      author: cleanAuthor,
      text: cleanComment,
      targetType: commentTarget,
      partId: selectedPart ? selectedPart.id || null : null,
      partName: selectedPart
        ? selectedPart.name || 'Unnamed Part'
        : null,
    });

    if (result) {
      setAuthor('');
      setCommentText('');
      setCommentError('');
    } else {
      setCommentError(
        'Komentar belum berhasil dikirim. Silakan coba lagi.'
      );
    }
  }

  function openGallery(images, index, title) {
    setGallery({
      images,
      index,
      title,
    });
  }

  return (
    <>
      <article
        className="
          mx-auto grid max-w-[1100px]
          gap-8 pb-8
          sm:gap-10 sm:pb-12
        "
      >
        {/* =================================
            TOP NAVIGATION
        ================================= */}

        <header className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className={`
              ${secondaryBtnCls}
              inline-flex items-center gap-2
              rounded-xl no-underline
            `}
          >
            <ArrowLeftIcon />
            <span>Kembali ke Explore</span>
          </Link>

          {bike.type && (
            <span
              className="
                max-w-[45%] truncate
                rounded-lg border border-line
                bg-surface px-3 py-2
                font-mono text-[10px] font-semibold
                uppercase tracking-[0.15em]
                text-accent sm:text-xs
              "
            >
              {bike.type}
            </span>
          )}
        </header>

        {/* =================================
            HERO SECTION
        ================================= */}

        <section
          aria-label="Informasi build"
          className="
            grid items-start gap-5
            lg:grid-cols-12 lg:gap-8
          "
        >
          {/* Main Image */}
          <div className="min-w-0 lg:col-span-7">
            <div
              className="
                group relative overflow-hidden
                rounded-2xl border border-line
                bg-surface shadow-sm
                sm:rounded-3xl
              "
            >
              {heroImage ? (
                <button
                  type="button"
                  aria-label={`Perbesar foto ${bikeName}`}
                  onClick={() =>
                    openGallery([bike.image], 0, bikeName)
                  }
                  className="
                    block w-full text-left
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-accent
                  "
                >
                  <BuildImage
                    src={heroImage}
                    alt={bikeName}
                    className="
                      aspect-[4/3] w-full
                      object-cover
                      transition duration-700
                      group-hover:scale-[1.025]
                      sm:aspect-[5/4]
                    "
                  />

                  <span
                    className="
                      absolute bottom-3 right-3
                      flex items-center gap-2
                      rounded-xl border border-white/10
                      bg-black/60 px-3 py-2
                      text-xs font-medium text-white
                      backdrop-blur-md
                      transition hover:bg-black/80
                      sm:bottom-4 sm:right-4
                    "
                  >
                    <ZoomIcon />
                    <span className="hidden sm:inline">
                      Lihat foto
                    </span>
                  </span>
                </button>
              ) : (
                <BuildImage
                  alt={bikeName}
                  className="aspect-[4/3] w-full sm:aspect-[5/4]"
                />
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Community Build Showcase</span>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {bike.type || 'Motorcycle Build'}
              </span>
            </div>
          </div>

          {/* Build Information */}
          <div
            className="
              flex min-w-0 flex-col gap-5
              lg:sticky lg:top-24 lg:col-span-5
              lg:gap-6
            "
          >
            {/* Title */}
            <div className="grid gap-3">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-accent" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Garage Build
                </span>
              </div>

              <h1
                className="
                  m-0 break-words font-display
                  text-[clamp(28px,4vw,42px)]
                  font-extrabold leading-[1.08]
                  tracking-tight text-ink
                "
              >
                {bikeName}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <div className="flex items-center gap-2">
                  <div
                    className="
                      grid h-8 w-8 shrink-0 place-items-center
                      rounded-full border border-line
                      bg-surface-2 text-xs
                      font-bold text-accent
                    "
                  >
                    {getInitial(ownerName)}
                  </div>

                  <div className="flex flex-wrap items-center gap-1 text-sm">
                    <span className="text-muted">Build oleh</span>
                    <span className="font-semibold text-ink">
                      {ownerName}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  <span>{cityName}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-line bg-surface">
              <button
                type="button"
                aria-pressed={isLiked}
                aria-label={isLiked ? 'Batalkan suka build' : 'Sukai build'}
                onClick={() => toggleLike(bike.id)}
                className={`
                  flex min-h-[76px] flex-col
                  items-center justify-center gap-1.5
                  border-r border-line px-2 py-3
                  transition active:scale-95
                  focus-visible:outline-2
                  focus-visible:outline-accent
                  ${
                    isLiked
                      ? 'bg-red-500/10 text-red-500'
                      : 'text-muted hover:bg-surface-2 hover:text-ink'
                  }
                `}
              >
                <HeartIcon filled={isLiked} className="h-5 w-5" />
                <span
                  className={`text-sm font-bold ${
                    isLiked ? 'text-red-500' : 'text-ink'
                  }`}
                >
                  {Number(bike.likes) || 0}
                </span>
                <span className="text-[10px]">
                  {isLiked ? 'Disukai' : 'Suka'}
                </span>
              </button>

              <div className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 border-r border-line px-2 py-3">
                <WrenchIcon className="h-5 w-5 text-muted" />
                <span className="text-sm font-bold text-ink">
                  {formatNumber(parts.length)}
                </span>
                <span className="text-[10px] text-muted">Parts</span>
              </div>

              <div className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 px-2 py-3">
                <MessageIcon className="h-5 w-5 text-muted" />
                <span className="text-sm font-bold text-ink">
                  {formatNumber(comments.length)}
                </span>
                <span className="text-[10px] text-muted">Komentar</span>
              </div>
            </div>

            {/* Story */}
            <div className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <h2 className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-ink">
                  Cerita Build
                </h2>
              </div>

              {bike.story ? (
                <p className="m-0 whitespace-pre-line break-words text-sm leading-[1.8] text-muted sm:text-[15px]">
                  {bike.story}
                </p>
              ) : (
                <p className="m-0 text-sm italic text-muted">
                  Belum ada cerita yang ditambahkan.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 px-1 text-xs text-muted">
              <WrenchIcon className="h-3.5 w-3.5 text-accent" />
              <span>Dibangun dengan karakter dan gaya sendiri.</span>
            </div>
          </div>
        </section>

        {/* =================================
            MODIFIED PARTS
        ================================= */}

        <section
          id="modified-parts"
          className="grid gap-5 border-t border-line pt-7 sm:gap-6 sm:pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading
              eyebrow="The Modification"
              title="Modified Parts"
              count={parts.length}
              countLabel="Parts"
              icon={<WrenchIcon className="h-5 w-5" />}
            />

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/upload/part"
                className={`${secondaryBtnCls} inline-flex items-center rounded-xl px-3 py-2 text-xs font-semibold no-underline`}
              >
                Upload Part (Pilih Build)
              </Link>

              <button
                type="button"
                onClick={() => {
                  setPartError('');
                  setShowPartForm((v) => !v);
                }}
                className={`${primaryBtnCls} inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold`}
              >
                <WrenchIcon className="h-3.5 w-3.5" />
                {showPartForm ? 'Tutup Form' : '+ Tambah Part'}
              </button>
            </div>
          </div>

          {showPartForm && (
            <form
              onSubmit={handleAddPart}
              className="grid gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5"
            >
              <div className="border-b border-line pb-3">
                <h3 className="m-0 text-sm font-bold text-ink">
                  Tambah Part ke {bikeName}
                </h3>
                <p className="m-0 mt-0.5 text-xs text-muted">
                  Bisa diupload kapan saja tanpa perlu edit ulang build utama.
                </p>
              </div>

              <label className="grid gap-1.5 text-xs font-semibold text-ink">
                Nama part <span className="text-red-500">*</span>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Shockbreaker belakang"
                  value={draftPart.name}
                  onChange={(e) => {
                    setDraftPart((p) => ({ ...p, name: e.target.value }));
                    setPartError('');
                  }}
                  className={`${inputCls} rounded-xl`}
                />
              </label>

              <label className="grid gap-1.5 text-xs font-semibold text-ink">
                Deskripsi
                <textarea
                  placeholder="Detail part, brand, ukuran, atau catatan pemasangan..."
                  value={draftPart.description}
                  onChange={(e) =>
                    setDraftPart((p) => ({
                      ...p,
                      description: e.target.value,
                    }))
                  }
                  className={`${inputCls} min-h-[96px] resize-y rounded-xl`}
                />
              </label>

              <ImageUpload
                label="Foto part *"
                images={draftPart.images}
                onChange={(imgs) => {
                  setDraftPart((p) => ({ ...p, images: imgs }));
                  setPartError('');
                }}
              />

              {partError && (
                <p
                  role="alert"
                  className="m-0 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-500"
                >
                  {partError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowPartForm(false);
                    setPartError('');
                  }}
                  className={`${secondaryBtnCls} cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold`}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className={`${primaryBtnCls} cursor-pointer rounded-xl px-4 py-2 text-xs font-bold`}
                >
                  Simpan Part
                </button>
              </div>
            </form>
          )}

          {parts.length === 0 ? (
            <EmptyState
              icon={<WrenchIcon className="h-6 w-6" />}
              title="Belum ada modified parts"
              description="Klik + Tambah Part untuk mengupload komponen modifikasi kapan saja."
            />
          ) : (
            <div className="grid items-stretch gap-3 sm:grid-cols-2 sm:gap-4">
              {parts.map((part, index) => (
                <PartCard
                  key={part.id || index}
                  part={part}
                  index={index}
                  onOpenImage={openGallery}
                  onCommentPart={handleJumpToPartComment}
                  onRemovePart={
                    typeof removePartFromBike === 'function'
                      ? (partId) => removePartFromBike(bike.id, partId)
                      : null
                  }
                />
              ))}
            </div>
          )}
        </section>

        {/* =================================
            COMMENTS
        ================================= */}

        <section
          id="comments"
          className="
            grid gap-5 border-t border-line pt-7
            sm:gap-6 sm:pt-8
          "
        >
          <SectionHeading
            eyebrow="Community Discussion"
            title="Komentar"
            count={comments.length}
            countLabel="Komentar"
            icon={<MessageIcon className="h-5 w-5" />}
          />

          <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Comment Form */}
            <div className="min-w-0 lg:col-span-5">
              <form
                onSubmit={handleCommentSubmit}
                className="
                  grid gap-4 rounded-2xl
                  border border-line bg-surface
                  p-4 sm:p-5
                "
              >
                <div className="grid gap-1">
                  <h3 className="m-0 text-base font-bold text-ink">
                    Ikut berdiskusi
                  </h3>

                  <p className="m-0 text-xs leading-relaxed text-muted">
                    Pilih ingin mengomentari motor secara keseluruhan atau part tertentu.
                  </p>
                </div>

                {/* Target Selector */}
                <div className="grid gap-1.5">
                  <span className="text-xs font-semibold text-ink">
                    Komentar untuk
                  </span>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={commentTarget === 'bike'}
                      onClick={() => {
                        setCommentTarget('bike');
                        setCommentError('');
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        commentTarget === 'bike'
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-line bg-surface-2 text-muted hover:text-ink'
                      }`}
                    >
                      Motor (Build)
                    </button>

                    <button
                      type="button"
                      aria-pressed={commentTarget === 'part'}
                      disabled={parts.length === 0}
                      onClick={() => {
                        setCommentTarget('part');
                        setCommentPartId(
                          (prev) => prev || String(parts[0]?.id || '0')
                        );
                        setCommentError('');
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        commentTarget === 'part'
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-line bg-surface-2 text-muted hover:text-ink'
                      }`}
                    >
                      Part ({parts.length})
                    </button>
                  </div>
                </div>

                {/* Part Select */}
                {commentTarget === 'part' && parts.length > 0 && (
                  <label className="grid gap-1.5 text-xs font-semibold text-ink">
                    Pilih part
                    <select
                      value={commentPartId}
                      onChange={(e) => {
                        setCommentPartId(e.target.value);
                        setCommentError('');
                      }}
                      className={`${inputCls} w-full rounded-xl`}
                    >
                      {parts.map((part, index) => {
                        const value = String(part.id || index);
                        return (
                          <option key={value} value={value}>
                            {part.name || `Part ${index + 1}`}
                          </option>
                        );
                      })}
                    </select>
                  </label>
                )}

                {/* Name */}
                <div className="grid gap-1.5">
                  <label
                    htmlFor="comment-author"
                    className="text-xs font-semibold text-ink"
                  >
                    Nama kamu
                  </label>

                  <input
                    id="comment-author"
                    type="text"
                    placeholder="Contoh: Garasi Jakarta"
                    autoComplete="name"
                    maxLength={60}
                    value={author}
                    onChange={(event) => {
                      setAuthor(event.target.value);
                      setCommentError('');
                    }}
                    className={`${inputCls} w-full rounded-xl`}
                  />
                </div>

                {/* Comment */}
                <div className="grid gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="comment-text"
                      className="text-xs font-semibold text-ink"
                    >
                      Komentar
                    </label>

                    <span className="font-mono text-[10px] text-muted">
                      {commentText.length}/500
                    </span>
                  </div>

                  <textarea
                    id="comment-text"
                    placeholder={
                      commentTarget === 'part'
                        ? 'Tulis pertanyaan soal part ini...'
                        : 'Tulis pendapatmu tentang build motor ini...'
                    }
                    maxLength={500}
                    value={commentText}
                    onChange={(event) => {
                      setCommentText(event.target.value);
                      setCommentError('');
                    }}
                    className={`${inputCls} min-h-[110px] w-full resize-y rounded-xl`}
                  />
                </div>

                {/* Error */}
                {commentError && (
                  <p
                    role="alert"
                    className="m-0 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-500"
                  >
                    {commentError}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className={`
                    ${primaryBtnCls}
                    inline-flex cursor-pointer items-center
                    justify-center gap-2
                    rounded-xl
                    active:scale-[0.98]
                  `}
                >
                  <MessageIcon className="h-4 w-4" />
                  Kirim Komentar
                </button>
              </form>
            </div>

            {/* Comment List */}
            <div className="grid min-w-0 gap-3 lg:col-span-7">
              {/* Filter Tabs */}
              {comments.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pb-1">
                  {[
                    { key: 'all', label: `Semua (${comments.length})` },
                    {
                      key: 'bike',
                      label: `Motor (${
                        comments.filter((c) => c.targetType !== 'part').length
                      })`,
                    },
                    {
                      key: 'part',
                      label: `Part (${
                        comments.filter((c) => c.targetType === 'part').length
                      })`,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCommentFilter(tab.key)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        commentFilter === tab.key
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-line bg-surface text-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {filteredComments.length === 0 ? (
                <EmptyState
                  icon={<MessageIcon className="h-6 w-6" />}
                  title={
                    comments.length === 0
                      ? 'Belum ada komentar'
                      : 'Tidak ada komentar di filter ini'
                  }
                  description={
                    comments.length === 0
                      ? 'Jadilah orang pertama yang berdiskusi tentang build atau part ini.'
                      : 'Coba ganti filter ke Semua untuk melihat komentar lainnya.'
                  }
                />
              ) : (
                filteredComments.map((comment, index) => {
                  const commentAuthor = comment.author || 'Anonymous';

                  return (
                    <article
                      key={comment.id || index}
                      className="
                        grid gap-3 rounded-2xl
                        border border-line bg-surface
                        p-4 transition
                        hover:border-line-strong
                        sm:p-5
                      "
                    >
                      {/* Comment Header */}
                      <div className="flex items-start gap-3">
                        <div
                          className="
                            grid h-10 w-10 shrink-0
                            place-items-center
                            rounded-full border border-line
                            bg-surface-2 text-sm
                            font-bold text-accent
                          "
                        >
                          {getInitial(commentAuthor)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="break-words text-sm font-bold text-ink">
                                {commentAuthor}
                              </span>

                              {comment.targetType === 'part' ? (
                                <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                                  Part: {comment.partName || 'Modified Part'}
                                </span>
                              ) : (
                                <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-muted">
                                  Motor
                                </span>
                              )}
                            </div>

                            {comment.createdAt && (
                              <span className="shrink-0 font-mono text-[10px] text-muted sm:text-xs">
                                {comment.createdAt}
                              </span>
                            )}
                          </div>

                          <span className="mt-1 block text-[10px] uppercase tracking-wider text-muted">
                            Garage Community
                          </span>
                        </div>
                      </div>

                      {/* Comment Body */}
                      <p
                        className="
                          m-0 whitespace-pre-line
                          break-words pl-0
                          text-sm leading-relaxed
                          text-muted sm:pl-[52px]
                        "
                      >
                        {comment.text}
                      </p>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* =================================
            FOOTER
        ================================= */}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Link
            href="/"
            className="
              inline-flex items-center gap-2
              text-sm font-medium text-muted
              no-underline transition hover:text-accent
            "
          >
            <ArrowLeftIcon />
            Explore build lainnya
          </Link>

          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            Built by the community.
          </span>
        </footer>
      </article>

      {/* ===================================
          IMAGE LIGHTBOX
      =================================== */}

      <ImageLightbox
        gallery={gallery}
        setGallery={setGallery}
        onClose={closeGallery}
      />
    </>
  );
}
