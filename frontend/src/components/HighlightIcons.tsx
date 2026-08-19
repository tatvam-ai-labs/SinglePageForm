/**
 * HighlightIcons
 * ---------------------------------------------------------------------------
 * Gold line-art glyphs for the Event Highlights cards, drawn to match the
 * supplied artwork: a thin ring with a small diamond at the top and bottom,
 * and the symbol itself outlined inside it.
 *
 * They are SVG rather than emoji so they inherit the gold palette, stay sharp
 * at any size, and read as one drawn set instead of four unrelated pictures.
 */
type IconProps = { className?: string };

function Ring({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      {/* Outer ring + the small diamonds that punctuate it */}
      <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
      <circle cx="40" cy="40" r="33.5" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      <path d="M40 3.5l2.6 3.6L40 10.7l-2.6-3.6z" fill="currentColor" opacity="0.9" />
      <path d="M40 69.3l2.6 3.6L40 76.5l-2.6-3.6z" fill="currentColor" opacity="0.9" />
      <path d="M13 40l-3.6-2.6L5.8 40l3.6 2.6z" fill="currentColor" opacity="0.55" />
      <path d="M67 40l3.6-2.6L74.2 40l-3.6 2.6z" fill="currentColor" opacity="0.55" />
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

/** Divine Atmosphere - an oil lamp with its flame. */
export function IconDiya({ className }: IconProps) {
  return (
    <Ring className={className}>
      <path d="M40 24c3.4 4.6 5 7.4 5 10.2 0 3.3-2.2 5.5-5 5.5s-5-2.2-5-5.5c0-2.8 1.6-5.6 5-10.2Z" strokeWidth="1.5" />
      <path d="M26 46h28c-1.4 5.6-6.6 9-14 9s-12.6-3.4-14-9Z" strokeWidth="1.5" />
      <path d="M23.5 44.4h33" strokeWidth="1.5" />
      <path d="M34 55.5h12" strokeWidth="1.2" opacity="0.7" />
    </Ring>
  );
}

/** Guided Parayana - hands folded in namaste. */
export function IconNamaste({ className }: IconProps) {
  return (
    <Ring className={className}>
      <path d="M40 22c-3 5.4-6.4 10.8-8.6 15.4-1.8 3.8-2.4 7-2.4 10.2 0 4.4 2.6 7.4 6 8.4" strokeWidth="1.5" />
      <path d="M40 22c3 5.4 6.4 10.8 8.6 15.4 1.8 3.8 2.4 7 2.4 10.2 0 4.4-2.6 7.4-6 8.4" strokeWidth="1.5" />
      <path d="M40 26v30" strokeWidth="1.1" opacity="0.6" />
      <path d="M35 56h10" strokeWidth="1.4" />
    </Ring>
  );
}

/** Group Parayana - devotees seated together. */
export function IconGroup({ className }: IconProps) {
  return (
    <Ring className={className}>
      <circle cx="40" cy="32" r="5.2" strokeWidth="1.5" />
      <path d="M31 50c0-5 4-8.6 9-8.6s9 3.6 9 8.6" strokeWidth="1.5" />
      <circle cx="26" cy="37" r="4.2" strokeWidth="1.3" opacity="0.85" />
      <path d="M19 51c0-4.2 3.2-7.2 7-7.2" strokeWidth="1.3" opacity="0.85" />
      <circle cx="54" cy="37" r="4.2" strokeWidth="1.3" opacity="0.85" />
      <path d="M61 51c0-4.2-3.2-7.2-7-7.2" strokeWidth="1.3" opacity="0.85" />
      <path d="M18 56h44" strokeWidth="1.2" opacity="0.6" />
    </Ring>
  );
}

/** Prasadam - an offering bowl. */
export function IconPrasadam({ className }: IconProps) {
  return (
    <Ring className={className}>
      <path d="M27 43h26c-1 7-6 11-13 11s-12-4-13-11Z" strokeWidth="1.5" />
      <path d="M24.5 41.5h31" strokeWidth="1.5" />
      <path d="M33 40c1.4-5.4 3.8-8.4 7-8.4s5.6 3 7 8.4" strokeWidth="1.3" />
      <path d="M40 31.6V27" strokeWidth="1.3" />
      <circle cx="40" cy="25.4" r="1.8" fill="currentColor" stroke="none" />
      <path d="M32 56h16" strokeWidth="1.2" opacity="0.7" />
    </Ring>
  );
}
