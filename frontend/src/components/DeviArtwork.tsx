/**
 * DeviArtwork
 * ---------------------------------------------------------------------------
 * Devotional gold line-art of Sri Lalitha Mahatripurasundari seated on a lotus
 * inside a temple arch, flanked by brass lamps, with a Sri Chakra glowing
 * behind Her.
 *
 * It is drawn as SVG so it stays crisp on every phone and adds no image weight.
 *
 * >> To use a real painting instead: put the file in /public (for example
 *    /public/lalitha.jpg) and set `heroImage: '/lalitha.jpg'` in
 *    src/lib/eventConfig.ts. The Hero swaps the artwork automatically.
 */
import { SriChakra, round2 } from './Ornaments';

/** Nine lotus petals fanning out beneath the Devi. */
const SEAT_PETALS = Array.from({ length: 9 }, (_, i) => -72 + i * 18);

export default function DeviArtwork({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Sri Chakra turning almost imperceptibly behind the figure */}
      <div className="pointer-events-none absolute left-1/2 top-[26%] -translate-x-1/2 -translate-y-1/2">
        <SriChakra className="h-[19rem] w-[19rem] text-gold/25 animate-spin-slow sm:h-[23rem] sm:w-[23rem]" />
      </div>

      <svg
        viewBox="0 0 420 580"
        className="relative mx-auto h-auto w-full max-w-[26rem]"
        role="img"
        aria-label="Illustration of Goddess Sri Lalitha Tripurasundari seated on a lotus within a temple arch, flanked by brass lamps"
      >
        <defs>
          <radialGradient id="devi-aura" cx="50%" cy="34%" r="52%">
            <stop offset="0%" stopColor="#F2C75C" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#D4A437" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8F1720" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="devi-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8F1720" />
            <stop offset="60%" stopColor="#5B0711" />
            <stop offset="100%" stopColor="#3D040B" />
          </linearGradient>
          <linearGradient id="devi-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2C75C" />
            <stop offset="50%" stopColor="#D4A437" />
            <stop offset="100%" stopColor="#B8862B" />
          </linearGradient>
          <linearGradient id="devi-silk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3A7B7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8F1720" stopOpacity="0.8" />
          </linearGradient>
          <filter id="devi-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Divine aura */}
        <ellipse cx="210" cy="230" rx="200" ry="230" fill="url(#devi-aura)" className="animate-glow-pulse" />

        {/* ---------------- Temple arch (torana) ---------------- */}
        <g stroke="url(#devi-gold)" fill="none" strokeLinecap="round">
          <path d="M62 552V232C62 122 128 74 210 62c82 12 148 60 148 170v320" strokeWidth="2.4" />
          <path d="M76 552V236C76 136 136 92 210 80c74 12 134 56 134 156v316" strokeWidth="1" opacity="0.6" />
          {/* Kalasha finial */}
          <path d="M210 62V44M203 44h14M206 44c0-8 8-8 8 0M210 30v8" strokeWidth="2" />
          <circle cx="210" cy="26" r="4" fill="url(#devi-gold)" stroke="none" />
          {/* Pillar bases */}
          <path d="M46 552h48M46 540h48M52 528h36" strokeWidth="2" />
          <path d="M326 552h48M326 540h48M332 528h36" strokeWidth="2" />
        </g>

        {/* Flower garland draped across the arch */}
        <g opacity="0.9">
          {Array.from({ length: 17 }, (_, i) => {
            const t = i / 16;
            const x = round2(78 + t * 264);
            const y = round2(150 + Math.sin(t * Math.PI) * 34 - Math.abs(t - 0.5) * 26);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 2 ? 3.4 : 4.6}
                fill={i % 3 === 0 ? '#F3A7B7' : '#F2C75C'}
                opacity={0.85}
              />
            );
          })}
        </g>

        {/* ---------------- Lotus seat ---------------- */}
        <g>
          {SEAT_PETALS.map((angle) => (
            <path
              key={angle}
              d="M210 452C194 424 198 400 210 384c12 16 16 40 0 68Z"
              transform={`rotate(${angle} 210 452)`}
              fill="url(#devi-silk)"
              stroke="url(#devi-gold)"
              strokeWidth="1.1"
            />
          ))}
          <ellipse cx="210" cy="456" rx="46" ry="12" fill="#5B0711" stroke="url(#devi-gold)" strokeWidth="1.2" />
        </g>

        {/* ---------------- The Devi ---------------- */}
        <g filter="url(#devi-glow)">
          {/* Halo */}
          <circle cx="210" cy="196" r="72" fill="none" stroke="url(#devi-gold)" strokeWidth="1.6" opacity="0.75" />
          <circle cx="210" cy="196" r="80" fill="none" stroke="url(#devi-gold)" strokeWidth="0.8" opacity="0.45" />

          {/* Lower body, seated in padmasana */}
          <path
            d="M178 326c-13 22-22 46-24 68-2 22 14 36 56 36s58-14 56-36c-2-22-11-46-24-68Z"
            fill="url(#devi-silk)"
            stroke="url(#devi-gold)"
            strokeWidth="1.6"
          />
          <path d="M172 404c24-12 52-12 76 0M182 420c18-8 38-8 56 0" fill="none" stroke="url(#devi-gold)" strokeWidth="1.1" opacity="0.8" />

          {/* Torso */}
          <path
            d="M210 228c-17 2-29 12-34 28-6 20-4 48 2 70h64c6-22 8-50 2-70-5-16-17-26-34-28Z"
            fill="url(#devi-body)"
            stroke="url(#devi-gold)"
            strokeWidth="1.6"
          />
          {/* Necklaces */}
          <path d="M192 244c10 10 26 10 36 0M186 258c14 14 34 14 48 0M182 274c16 18 40 18 56 0" fill="none" stroke="url(#devi-gold)" strokeWidth="1.3" />

          {/* Four arms */}
          <g fill="none" stroke="url(#devi-gold)" strokeWidth="2.6" strokeLinecap="round">
            <path d="M184 252c-20-6-40-22-50-44" />
            <path d="M236 252c20-6 40-22 50-44" />
            <path d="M180 272c-20 14-28 40-22 66" />
            <path d="M240 272c20 14 28 40 22 66" />
          </g>
          <g fill="url(#devi-gold)">
            <circle cx="132" cy="205" r="5.5" />
            <circle cx="288" cy="205" r="5.5" />
            <circle cx="159" cy="341" r="5.5" />
            <circle cx="261" cy="341" r="5.5" />
          </g>

          {/* Emblems: pasha (noose), ankusha (goad), sugarcane bow, flower arrows */}
          <g fill="none" stroke="url(#devi-gold)" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="126" cy="188" r="10" />
            <path d="M130 197l2 6" />
            <path d="M292 196v-18c0-8-7-11-12-6" />
            <path d="M292 200v6" />
            <path d="M150 350c-12 30-10 58 4 78" />
            <path d="M262 348l16-26M262 348l24-14M262 348l26 4" />
          </g>
          <g fill="#F3A7B7">
            <circle cx="279" cy="320" r="3.4" />
            <circle cx="287" cy="333" r="3.4" />
            <circle cx="289" cy="352" r="3.4" />
          </g>

          {/* Neck and face */}
          <path d="M198 222h24v10h-24z" fill="url(#devi-body)" stroke="url(#devi-gold)" strokeWidth="1.2" />
          <ellipse cx="210" cy="196" rx="27" ry="32" fill="url(#devi-body)" stroke="url(#devi-gold)" strokeWidth="1.8" />
          <g fill="none" stroke="#F2C75C" strokeWidth="1.5" strokeLinecap="round">
            <path d="M198 192c3-3 7-3 9 0" />
            <path d="M213 192c3-3 7-3 9 0" />
            <path d="M204 210c4 3 8 3 12 0" />
          </g>
          <path d="M210 174c2 4 2 7 0 10-2-3-2-6 0-10Z" fill="#F2C75C" />
          <circle cx="182" cy="200" r="3.6" fill="url(#devi-gold)" />
          <circle cx="238" cy="200" r="3.6" fill="url(#devi-gold)" />

          {/* Kirita mukuta (crown) */}
          <g fill="url(#devi-gold)" stroke="#8A5C15" strokeWidth="0.7">
            <path d="M210 118l13 40h-26z" />
            <path d="M176 158c4-24 18-36 34-36s30 12 34 36Z" />
            <rect x="172" y="156" width="76" height="10" rx="4" />
            <circle cx="210" cy="112" r="4.5" stroke="none" />
          </g>
          <g fill="none" stroke="#8A5C15" strokeWidth="0.9" opacity="0.8">
            <path d="M186 156c2-14 10-22 24-22s22 8 24 22" />
          </g>
        </g>

        {/* ---------------- Brass lamps flanking the seat ---------------- */}
        <g>
          {[92, 328].map((x) => (
            <g key={x} transform={`translate(${x} 452)`}>
              <ellipse cx="0" cy="66" rx="26" ry="7" fill="#8A5C15" opacity="0.55" />
              <path d="M-4 30h8v34h-8z" fill="url(#devi-gold)" />
              <path d="M-20 24h40l-6 10h-28z" fill="url(#devi-gold)" />
              <path d="M-16 62h32l-4 6h-24z" fill="url(#devi-gold)" />
              <path d="M-22 20h44c-2-9-11-14-22-14s-20 5-22 14Z" fill="#C08A2A" />
              <g className="animate-flicker" style={{ transformOrigin: '0px 6px' }}>
                <circle cx="0" cy="-8" r="16" fill="#F2C75C" opacity="0.28" />
                <path d="M0-22c5 8 8 12 8 16 0 5-3.6 8-8 8s-8-3-8-8c0-4 3-8 8-16Z" fill="#FFF0BE" />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
