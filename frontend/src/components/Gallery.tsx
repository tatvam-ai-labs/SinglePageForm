'use client';

/**
 * Gallery
 * ---------------------------------------------------------------------------
 * Two columns on phones, four on desktop, with a fullscreen lightbox.
 *
 * Panels below the fold are only rendered once they approach the viewport
 * (IntersectionObserver), and real photographs use native lazy loading, so the
 * page stays fast on a mobile connection opened from WhatsApp.
 *
 * The supplied photographs are landscape (3:2), not square, so they sit on
 * `object-contain` inside the square tile - the whole photograph is always
 * visible, nothing is ever cropped off its sides. The tile's own maroon
 * fills the letterboxed strip that leaves above and below it, matching the
 * site's theme rather than showing as a blank gap.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { eventConfig } from '@/lib/eventConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import GalleryArt from './GalleryArt';

type Item = (typeof eventConfig.gallery)[number];

export default function Gallery() {
  const items = eventConfig.gallery;
  const [active, setActive] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = showAll ? items : items.slice(0, 6);

  const step = useCallback(
    (delta: number) => {
      setActive((current) => {
        if (current === null) return current;
        return (current + delta + items.length) % items.length;
      });
    },
    [items.length],
  );

  // Keyboard control for the lightbox, plus a scroll lock behind it.
  useEffect(() => {
    if (active === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, step]);

  const renderTile = (item: Item) =>
    item.src ? (
      <Image
        src={item.src}
        alt={item.caption}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-contain transition-transform duration-700 group-hover:scale-105"
      />
    ) : (
      <GalleryArt variant={item.art} />
    );

  return (
    <section id="gallery" className="section bg-ivory">
      <div className="shell">
        <SectionHeading title="PHOTO GALLERY" />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((item, index) => (
            <Reveal key={item.id} delay={(index % 4) * 80}>
              <button
                type="button"
                onClick={() => setActive(items.indexOf(item))}
                className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-gold/45 bg-burgundy-deep shadow-sacred transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-sacred-lg"
                aria-label={`Open image: ${item.caption}`}
              >
                {renderTile(item)}

                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/40 to-transparent px-3 pb-2.5 pt-8 text-left">
                  <span className="block font-serif text-[0.8rem] leading-tight text-cream sm:text-sm">
                    {item.caption}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {items.length > 6 || eventConfig.morePhotosUrl ? (
          <Reveal className="mt-9 text-center" delay={120}>
            {eventConfig.morePhotosUrl ? (
              <a
                href={eventConfig.morePhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View More Photos
              </a>
            ) : showAll ? (
              // Collapses back to the first six and returns the section
              // heading into view, so the visitor is not left scrolled past a
              // gallery that just shrank beneath them.
              <button
                type="button"
                onClick={() => {
                  setShowAll(false);
                  document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="btn btn-outline"
              >
                View Less Photos
              </button>
            ) : (
              <button type="button" onClick={() => setShowAll(true)} className="btn btn-outline">
                View More Photos
              </button>
            )}
          </Reveal>
        ) : null}
      </div>

      {/* ----------------------------- Lightbox ----------------------------- */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-burgundy-deep/95 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={items[active].caption}
          onClick={() => setActive(null)}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setActive(null)}
            className="tap-safe absolute right-4 top-4 grid place-items-center rounded-xl border border-gold/45 px-3 text-gold-pale transition-colors hover:border-gold hover:text-gold-bright"
            aria-label="Close image"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold/50 shadow-sacred-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-square w-full bg-burgundy-deep">{renderTile(items[active])}</div>
          </div>

          <p className="mt-4 text-center font-serif text-lg text-gold-pale">{items[active].caption}</p>

          <div className="mt-4 flex items-center gap-3" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              className="tap-safe grid place-items-center rounded-full border border-gold/45 px-4 text-gold-pale transition-colors hover:border-gold hover:text-gold-bright"
              aria-label="Previous image"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <span className="font-serif text-sm tracking-[0.2em] text-gold-pale/70">
              {active + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              className="tap-safe grid place-items-center rounded-full border border-gold/45 px-4 text-gold-pale transition-colors hover:border-gold hover:text-gold-bright"
              aria-label="Next image"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
