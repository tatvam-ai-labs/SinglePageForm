/**
 * Ornaments
 * ---------------------------------------------------------------------------
 * Hand-drawn SVG decorations used across the page: lotus, diya, Sri Chakra,
 * temple arch, gold dividers and floating particles.
 *
 * Everything is inline SVG on purpose - it is a few kilobytes of markup, scales
 * perfectly on retina phones, inherits the gold palette through `currentColor`
 * and costs zero extra network requests.
 */
import type { CSSProperties } from 'react';

type SvgProps = { className?: string; style?: CSSProperties };

/**
 * Math.cos / Math.sin are allowed to differ in the last bit between JavaScript
 * engines, and Node and Chrome do. Rounding every trigonometric coordinate
 * keeps the server-rendered SVG byte-identical to the client one, so React
 * never reports a hydration mismatch.
 */
export const round2 = (value: number) => Math.round(value * 100) / 100;

/* -------------------------------------------------------------------------- */
/* Lotus                                                                      */
/* -------------------------------------------------------------------------- */

export function Lotus({ className = 'h-6 w-6', style }: SvgProps) {
  return (
    <svg viewBox="0 0 64 44" className={className} style={style} fill="none" aria-hidden="true">
      <path
        d="M32 6c5 6 7.5 12 7.5 18S37 34.5 32 38c-5-3.5-7.5-7.5-7.5-14S27 12 32 6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 38c-6.5-1.2-11.5-4.4-14.6-9.2-2.2-3.4-3-7-2.4-10.6 4.6 1 8.6 3.4 11.7 7 2.6 3 4.4 7.2 5.3 12.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 38c6.5-1.2 11.5-4.4 14.6-9.2 2.2-3.4 3-7 2.4-10.6-4.6 1-8.6 3.4-11.7 7C34.7 28.2 32.9 32.4 32 38Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 38.5C24 39 16.6 36.8 10 32c-2.8-2-5-4.4-6.6-7 5.6-1.4 11-1 16.2 1.2 4.8 2 9 5.8 12.4 12.3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M32 38.5c8 .5 15.4-1.7 22-6.5 2.8-2 5-4.4 6.6-7-5.6-1.4-11-1-16.2 1.2-4.8 2-9 5.8-12.4 12.3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Diya (oil lamp) - the flame flickers gently                                */
/* -------------------------------------------------------------------------- */

export function Diya({ className = 'h-10 w-10', style, lit = true }: SvgProps & { lit?: boolean }) {
  return (
    <svg viewBox="0 0 72 84" className={className} style={style} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="diyaGlow" cx="50%" cy="34%" r="52%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F2C75C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F2C75C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diyaFlame" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D4" />
          <stop offset="45%" stopColor="#F2C75C" />
          <stop offset="100%" stopColor="#E0812A" />
        </linearGradient>
        <linearGradient id="diyaBowl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2C75C" />
          <stop offset="45%" stopColor="#C08A2A" />
          <stop offset="100%" stopColor="#8A5C15" />
        </linearGradient>
      </defs>

      {lit && <circle cx="36" cy="28" r="30" fill="url(#diyaGlow)" className="animate-glow-pulse" />}

      {lit && (
        <g className="animate-flicker" style={{ transformOrigin: '36px 44px' }}>
          <path d="M36 14c6 8 9 13.5 9 18.5C45 39 41 43 36 43s-9-4-9-10.5C27 27.5 30 22 36 14Z" fill="url(#diyaFlame)" />
          <path d="M36 25c2.6 4 4 6.6 4 9.2 0 3.2-1.8 5.3-4 5.3s-4-2.1-4-5.3c0-2.6 1.4-5.2 4-9.2Z" fill="#FFF8E1" opacity="0.85" />
        </g>
      )}

      <path d="M10 48h52c-2.5 11-12.6 18-26 18S12.5 59 10 48Z" fill="url(#diyaBowl)" />
      <path d="M8 46.5h56c1.2 0 2 .9 2 2s-.8 2-2 2H8c-1.2 0-2-.9-2-2s.8-2 2-2Z" fill="#E8B647" />
      <path d="M20 68h32c-1.5 4-7 6.5-16 6.5S21.5 72 20 68Z" fill="#8A5C15" opacity="0.65" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Sri Chakra / Sri Yantra                                                    */
/* -------------------------------------------------------------------------- */

/** The nine interlocking triangles, drawn from the centre outwards. */
const YANTRA_TRIANGLES = [
  // apex up
  '100,30 40,128 160,128',
  '100,42 46,114 154,114',
  '100,56 52,100 148,100',
  '100,66 58,86 142,86',
  '100,74 66,108 134,108',
  // apex down
  '40,72 160,72 100,170',
  '46,86 154,86 100,158',
  '52,100 148,100 100,146',
  '58,116 142,116 100,138',
];

/**
 * Sri Chakra line art. Used as a background watermark, and as the glowing
 * emblem behind the Goddess in the hero.
 */
export function SriChakra({ className = 'h-40 w-40', style }: SvgProps) {
  const petals = (count: number, inner: number, outer: number, key: string) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (360 / count) * i;
      const half = 180 / count;
      const cx = round2(100 + outer * Math.cos((half * Math.PI) / 180));
      const cy = round2(outer * Math.sin((half * Math.PI) / 180));
      return (
        <path
          key={`${key}-${i}`}
          d={`M ${100 + inner} 100
              Q ${cx} ${100 - cy} ${100 + outer} 100
              Q ${cx} ${100 + cy} ${100 + inner} 100 Z`}
          transform={`rotate(${angle} 100 100)`}
          stroke="currentColor"
          strokeWidth="0.9"
          fill="none"
        />
      );
    });

  return (
    <svg viewBox="0 0 200 200" className={className} style={style} fill="none" aria-hidden="true">
      {/* Bhupura - the three-lined outer enclosure with four gateways */}
      <rect x="10" y="10" width="180" height="180" stroke="currentColor" strokeWidth="1.1" />
      <rect x="16" y="16" width="168" height="168" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
      <rect x="22" y="22" width="156" height="156" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
      {[
        'M88 10h24v12H88z',
        'M88 178h24v12H88z',
        'M10 88h12v24H10z',
        'M178 88h12v24h-12z',
      ].map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth="0.9" fill="none" />
      ))}

      {/* Lotus rings: sixteen petals, then eight */}
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
      <g opacity="0.75">{petals(16, 62, 76, 'p16')}</g>
      <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
      <g opacity="0.85">{petals(8, 50, 62, 'p8')}</g>
      <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="0.9" />

      {/* The nine interlocking triangles */}
      <g strokeLinejoin="round">
        {YANTRA_TRIANGLES.map((points) => (
          <polygon key={points} points={points} stroke="currentColor" strokeWidth="0.85" fill="none" />
        ))}
      </g>

      {/* Bindu */}
      <circle cx="100" cy="100" r="3.2" fill="currentColor" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Ornamental dividers                                                        */
/* -------------------------------------------------------------------------- */

/** Gold hairline - lotus - gold hairline. Sits under every section heading. */
export function GoldDivider({
  className = '',
  tone = 'gold',
}: {
  className?: string;
  tone?: 'gold' | 'pale';
}) {
  const color = tone === 'gold' ? 'text-gold' : 'text-gold-pale';
  return (
    <div className={`flex items-center justify-center gap-3 ${color} ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-current sm:w-24" />
      <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="currentColor">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
      </svg>
      <Lotus className="h-5 w-7 shrink-0" />
      <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="currentColor">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-current sm:w-24" />
    </div>
  );
}

/** Repeating temple-eave border used at the top and bottom of dark sections. */
export function TempleBorder({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className={`h-4 w-full text-gold ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <pattern id={`eave-${flip ? 'b' : 't'}`} width="40" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 24 L20 4 L40 24" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <circle cx="20" cy="9" r="1.6" fill="currentColor" opacity="0.7" />
      </pattern>
      <rect width="1200" height="24" fill={`url(#eave-${flip ? 'b' : 't'})`} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Om mark used in the header logo                                            */
/* -------------------------------------------------------------------------- */

export function OmMark({ className = 'h-10 w-10' }: SvgProps) {
  return (
    <span
      className={`grid place-items-center rounded-full border border-gold/70 bg-gradient-to-br from-maroon to-burgundy-deep text-gold-bright shadow-[0_0_18px_-6px_rgba(242,199,92,0.8)] ${className}`}
      aria-hidden="true"
    >
      <span className="font-serif text-[1.35em] leading-none">ॐ</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Floating golden particles                                                  */
/* -------------------------------------------------------------------------- */

/** Deterministic pseudo-random values - keeps server and client markup identical. */
const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const rand = seed / 233280;
  return {
    // Starting position is low in the panel - near the bottom third - since
    // every particle only ever travels upward from here before fading out.
    left: `${(i * 5.7 + rand * 8) % 96}%`,
    top: `${55 + ((i * 11.3 + rand * 14) % 40)}%`,
    size: 2 + ((i * 3) % 4),
    delay: `${(i * 0.71) % 8}s`,
    duration: `${6.5 + ((i * 1.7) % 6)}s`,
    // How far each drifts before it disappears, and how bright it gets at
    // its brightest - varied per particle so the drift never looks uniform.
    rise: -(90 + ((i * 17) % 90)),
    peakOpacity: 0.55 + ((i % 5) * 0.1),
  };
});

/**
 * Same drift, but kept off a centred subject (the Goddess on the Hero banner):
 * alternating particles sit in the left and right quarters instead of
 * spreading across the full width, start higher up, and travel further, so
 * they read along both sides of her rather than across her face.
 */
const SIDE_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const rand = seed / 233280;
  const onLeft = i % 2 === 0;
  const edge = (i * 3.7 + rand * 7) % 26; // 0% - 26%, from whichever edge
  return {
    left: onLeft ? `${edge}%` : `${100 - edge}%`,
    top: `${30 + ((i * 11.3 + rand * 14) % 55)}%`,
    size: 2 + ((i * 3) % 4),
    delay: `${(i * 0.71) % 8}s`,
    duration: `${6.5 + ((i * 1.7) % 6)}s`,
    rise: -(140 + ((i * 17) % 120)),
    peakOpacity: 0.55 + ((i % 5) * 0.1),
  };
});

/**
 * Small embers that drift slowly upward out of the dark and fade before they
 * reach the top - never bobbing in place - so the loop reads as new ones
 * continuously rising from below rather than the same dots reappearing.
 * Gold suits every dark maroon panel on the site (footer, hero, contact),
 * which is the only background this is meant to sit on.
 *
 * `variant="sides"` keeps the drift along the left and right edges and lets
 * it climb higher, for placing over a centred subject such as the Hero
 * banner's Goddess, where the default spread would drift across her.
 */
export function GoldenParticles({
  className = '',
  variant = 'default',
}: {
  className?: string;
  variant?: 'default' | 'sides';
}) {
  const particles = variant === 'sides' ? SIDE_PARTICLES : PARTICLES;
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold-bright blur-[0.5px] animate-rise-fade"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
              boxShadow: '0 0 8px 1px rgba(242, 199, 92, 0.7)',
              '--rise': `${p.rise}px`,
              '--peak-opacity': p.peakOpacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
