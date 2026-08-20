'use client';

/**
 * Reveal
 * ---------------------------------------------------------------------------
 * Reveals content the first time it scrolls into view, using an
 * IntersectionObserver. No animation library, ~1KB, and it degrades to
 * "always visible" when JavaScript is off or the visitor prefers reduced motion.
 *
 * `from` picks the direction it travels in: the default 'up' is the page-wide
 * behaviour, while 'left' / 'right' let a column of cards arrive from
 * alternating sides, and 'zoom' eases one up from slightly smaller.
 */
import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

export type RevealFrom = 'up' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: ReactNode;
  /** Stagger, in milliseconds, so cards in a grid arrive one after another. */
  delay?: number;
  /** Where the content travels in from. Defaults to 'up'. */
  from?: RevealFrom;
  className?: string;
  as?: ElementType;
}

export default function Reveal({
  children,
  delay = 0,
  from = 'up',
  className = '',
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Show immediately if the browser cannot observe or motion is unwanted.
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // reveal once, then stop watching
        }
      },
      // A card counts as "arrived" as soon as its top edge is comfortably in
      // view, so a tall card does not wait until it is 12% visible.
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${from === 'up' ? '' : ` reveal-${from}`} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
