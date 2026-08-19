/**
 * GalleryArt
 * ---------------------------------------------------------------------------
 * Decorative devotional panels used by the gallery until the organisers upload
 * real photographs. Each variant is a small hand-drawn SVG scene so the gallery
 * looks finished from day one and still weighs almost nothing.
 *
 * >> To use real photos: put them in /public/gallery and set `src` on the
 *    matching entry in src/lib/eventConfig.ts. The photo replaces the art.
 */
import { SriChakra, Lotus, round2 } from './Ornaments';

const BG = {
  warm: 'from-[#7d1018] to-[#3d040b]',
  rose: 'from-[#8f1720] to-[#5b0711]',
  amber: 'from-[#6d0d15] to-[#2f0309]',
} as const;

/** Row of small flames, reused by several scenes. */
function Flames({ count, y, spread }: { count: number; y: number; spread: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const x = 100 - spread / 2 + (spread / (count - 1)) * i;
        return (
          <g key={i}>
            <circle cx={x} cy={y - 6} r="9" fill="#F2C75C" opacity="0.22" />
            <path d={`M${x} ${y - 14}c3 5 4.5 7.5 4.5 10 0 3-2 5-4.5 5s-4.5-2-4.5-5c0-2.5 1.5-5 4.5-10Z`} fill="#FFF0BE" />
            <path d={`M${x - 8} ${y + 2}h16c-.8 4-4 6.4-8 6.4s-7.2-2.4-8-6.4Z`} fill="#D4A437" />
          </g>
        );
      })}
    </g>
  );
}

export default function GalleryArt({ variant }: { variant: string }) {
  const tone = variant === 'flowers' || variant === 'kumkuma' ? BG.rose : variant === 'temple' || variant === 'srichakra' ? BG.amber : BG.warm;

  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${tone}`}>
      <div className="absolute inset-0 bg-kolam opacity-50" aria-hidden="true" />
      <svg viewBox="0 0 200 200" className="relative h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`ga-gold-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2C75C" />
            <stop offset="100%" stopColor="#B8862B" />
          </linearGradient>
          <radialGradient id={`ga-glow-${variant}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#F2C75C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F2C75C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill={`url(#ga-glow-${variant})`} />

        {variant === 'devi' && (
          <g>
            <circle cx="100" cy="86" r="42" fill="none" stroke="#D4A437" strokeWidth="1.2" opacity="0.7" />
            <ellipse cx="100" cy="88" rx="20" ry="24" fill="#5B0711" stroke="#F2C75C" strokeWidth="1.6" />
            <path d="M100 44l9 26h-18z" fill="#F2C75C" />
            <path d="M78 70c3-16 12-24 22-24s19 8 22 24Z" fill="#D4A437" />
            <path d="M100 112c-14 2-24 12-28 30h56c-4-18-14-28-28-30Z" fill="#8F1720" stroke="#F2C75C" strokeWidth="1.4" />
            <path d="M62 156c10-14 24-20 38-20s28 6 38 20" fill="none" stroke="#F2C75C" strokeWidth="1.4" />
            <Flames count={2} y={176} spread={110} />
          </g>
        )}

        {variant === 'lamps' && (
          <g>
            <Flames count={5} y={92} spread={140} />
            <Flames count={4} y={140} spread={110} />
            <path d="M20 108h160M34 156h132" stroke="#D4A437" strokeWidth="1" opacity="0.5" />
          </g>
        )}

        {variant === 'parayana' && (
          <g>
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const x = 42 + col * 39;
                const y = 70 + row * 42;
                return (
                  <g key={`${row}-${col}`} opacity={1 - row * 0.18}>
                    <circle cx={x} cy={y} r="9" fill="#F2C75C" opacity="0.85" />
                    <path d={`M${x - 14} ${y + 26}c0-11 6-17 14-17s14 6 14 17Z`} fill="#D4A437" opacity="0.75" />
                  </g>
                );
              }),
            )}
            <rect x="28" y="30" width="144" height="16" rx="4" fill="none" stroke="#F2C75C" strokeWidth="1.4" />
            <path d="M28 38h144" stroke="#F2C75C" strokeWidth="0.8" opacity="0.6" />
          </g>
        )}

        {variant === 'flowers' && (
          <g>
            {Array.from({ length: 26 }, (_, i) => {
              const angle = (i / 26) * Math.PI * 2;
              const r = 58 + (i % 3) * 9;
              return (
                <circle
                  key={i}
                  cx={round2(100 + Math.cos(angle) * r)}
                  cy={round2(100 + Math.sin(angle) * r * 0.85)}
                  r={i % 2 ? 7 : 9}
                  fill={i % 3 === 0 ? '#F3A7B7' : '#F2C75C'}
                  opacity="0.9"
                />
              );
            })}
            <circle cx="100" cy="100" r="26" fill="#5B0711" stroke="#F2C75C" strokeWidth="1.6" />
            <circle cx="100" cy="100" r="8" fill="#F2C75C" />
          </g>
        )}

        {variant === 'temple' && (
          <g fill="none" stroke="#F2C75C" strokeWidth="1.6">
            <path d="M40 170V88c0-30 20-46 60-46s60 16 60 46v82" />
            <path d="M56 170V96c0-22 16-34 44-34s44 12 44 34v74" opacity="0.6" />
            <path d="M100 42V26M92 26h16M96 26c0-8 8-8 8 0" />
            <path d="M28 170h144M34 158h132" />
            <path d="M86 170v-42c0-9 6-14 14-14s14 5 14 14v42" opacity="0.8" />
          </g>
        )}

        {variant === 'kumkuma' && (
          <g>
            <circle cx="100" cy="100" r="52" fill="#8F1720" stroke="#F2C75C" strokeWidth="1.6" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={round2(100 + Math.cos((i / 12) * Math.PI * 2) * 34)}
                cy={round2(100 + Math.sin((i / 12) * Math.PI * 2) * 34)}
                r="6"
                fill="#F3A7B7"
              />
            ))}
            <circle cx="100" cy="100" r="14" fill="#F2C75C" />
            <path d="M40 168h120" stroke="#D4A437" strokeWidth="1.4" />
          </g>
        )}

        {variant === 'prasadam' && (
          <g>
            <path d="M52 118h96c0 26-21 40-48 40s-48-14-48-40Z" fill="#D4A437" />
            <path d="M46 112h108c2 0 3.4 1.6 3.4 3.4S156 119 154 119H46c-2 0-3.4-1.6-3.4-3.4s1.4-3.6 3.4-3.6Z" fill="#F2C75C" />
            <path d="M70 106c4-16 14-26 30-26s26 10 30 26Z" fill="#FFF3D9" opacity="0.9" />
            <path d="M100 74V60M88 66c4-8 20-8 24 0" stroke="#F2C75C" strokeWidth="1.6" fill="none" />
            <path d="M64 166h72" stroke="#D4A437" strokeWidth="1.4" />
          </g>
        )}
      </svg>

      {variant === 'srichakra' && (
        <SriChakra className="absolute inset-0 m-auto h-[78%] w-[78%] text-gold/80" />
      )}
      {variant === 'devi' && (
        <Lotus className="absolute bottom-3 left-1/2 h-5 w-8 -translate-x-1/2 text-gold/70" />
      )}
    </div>
  );
}
