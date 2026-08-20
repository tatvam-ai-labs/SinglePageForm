'use client';

/**
 * WhyParticipate
 * ---------------------------------------------------------------------------
 * Five devotional reasons to join, phrased as an invitation - no promises of
 * health, wealth or supernatural outcomes. Each expanded line only restates
 * something the organisers have already published (eventConfig, and the
 * instructions section): the timings, the seating batches, the reading
 * languages.
 *
 * Two supplied artworks, one per screen shape:
 *
 *   practiveImg.png            1672 x 941  - laptops/desktops (lg+).
 *                              Landscape: brass lamps and flower petals on the
 *                              right behind a scalloped gold edge, plain
 *                              maroon on the left - where the accordion sits.
 *   practiveImgMobileView.png   941 x 1672 - phones/tablets (below lg).
 *                              Upright: the same lamps across the top, then a
 *                              tall plain maroon field below - far more than a
 *                              phone screen needs.
 *
 * Below 1024px the maroon field in the landscape artwork is too narrow for a
 * row without its lines wrapping twice, so the stacked layout is used there
 * instead - and showing the upright artwork's own huge maroon field in full
 * (object-contain, its own ratio) would repeat the About section's mistake of
 * a near-empty gap before the accordion. The crop below keeps just the lamps
 * (941:720, tuned to the scallop's lowest point), and the accordion sits
 * right after on a flat maroon sampled from the same artwork.
 */
import { useState } from 'react';
import Image from 'next/image';
import { eventConfig } from '@/lib/eventConfig';
import Reveal from './Reveal';
import { Lotus } from './Ornaments';

/** Wide artwork for laptops/desktops. */
const ARTWORK = '/practiveImg.png';
const ARTWORK_RATIO = '1672 / 941';

/** Upright counterpart for phones/tablets - same lamps and petals up top. */
const ARTWORK_MOBILE = '/practiveImgMobileView.png';

/** Sampled from the mobile artwork's own maroon field, just past the lamps,
 *  so the accordion continues it without a seam. */
const MAROON_FIELD = '#510b0f';

/**
 * Capped rather than full-height: the accordion needs about 620px, and letting
 * the section grow with the viewport only added empty maroon beneath it.
 */
const SECTION_HEIGHT = 'clamp(700px, calc((100svh - 69px) * 0.9), 780px)';

const REASONS = [
  {
    title: 'Experience Collective Devotion',
    text: 'Hundreds of voices chanting the thousand names as one.',
    detail:
      'Devotees are seated in batches and chant together, so the whole hall keeps one steady rhythm from the first name to the thousandth.',
  },
  {
    title: 'Strengthen Faith and Spiritual Practice',
    text: 'A day set aside for sadhana in the company of devotees.',
    detail: `The Parayana begins at ${eventConfig.parayanaStartTime} and the programme runs ${eventConfig.eventTimeLabel} - a morning kept aside for sadhana rather than a short visit.`,
  },
  {
    title: 'Experience a Peaceful Sacred Atmosphere',
    text: 'Lamps, flowers and the steady rhythm of the Sahasranamam.',
    detail:
      'Lamps and flowers are offered before the shrine and silence is kept through the chanting, so the Sahasranamam is the only sound in the hall.',
  },
  {
    title: 'Join Fellow Devotees in Parayana',
    text: 'Chant together at a pace that welcomes first-time participants.',
    detail:
      'Choose Hindi, English or Kannada while registering, then simply follow the pace led from the front - reading for the first time is welcome.',
  },
  {
    title: 'Receive Prasadam',
    text: 'Maha prasadam is offered to everyone who attends.',
    detail:
      'Maha prasadam is served to every participant; the arrangements for the day are announced at the venue by the volunteers.',
  },
];

const ARTWORK_ALT = 'Brass oil lamps burning among scattered flower petals before the shrine';

/** Gold rule with a centred lotus - the flourish above and below the title. */
function Flourish({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-gold/70 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-current to-current" />
      <svg viewBox="0 0 12 12" className="h-1 w-1 shrink-0" fill="currentColor">
        <path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12 4.4 7.6 0 6l4.4-1.6z" />
      </svg>
      <Lotus className="h-3.5 w-6 shrink-0 text-gold" />
      <svg viewBox="0 0 12 12" className="h-1 w-1 shrink-0" fill="currentColor">
        <path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12 4.4 7.6 0 6l4.4-1.6z" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-current to-current" />
    </div>
  );
}

/**
 * One accordion row. The whole row is the button, so it is a single tab stop
 * and the chevron stays decorative rather than becoming a second control.
 */
function ReasonRow({
  index,
  reason,
  open,
  onToggle,
  compact,
}: {
  index: number;
  reason: (typeof REASONS)[number];
  open: boolean;
  onToggle: () => void;
  compact: boolean;
}) {
  const panelId = `why-detail-${index}`;
  const number = String(index + 1).padStart(2, '0');

  return (
    <div className="border-b border-gold/20 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={`group flex w-full items-center gap-3.5 text-left ${compact ? 'py-3 xl:py-3.5' : 'py-4'}`}
      >
        <span
          className={`shrink-0 font-display font-semibold leading-none transition-colors duration-300 group-hover:text-gold ${
            open ? 'text-gold-bright' : 'text-gold/55'
          } ${compact ? 'w-9 text-[1.7rem] xl:w-11 xl:text-[2rem]' : 'w-11 text-[2rem]'}`}
          aria-hidden="true"
        >
          {number}
        </span>

        <span className="min-w-0 flex-1">
          <span
            className={`block font-display font-semibold leading-snug text-gold-bright uppercase ${
              compact ? 'text-[0.78rem] tracking-[0.045em] xl:text-[0.88rem]' : 'text-[0.9rem] tracking-[0.06em]'
            }`}
          >
            {reason.title}
          </span>
          <span
            className={`mt-1 block leading-relaxed text-cream/75 ${
              compact ? 'text-[0.76rem] xl:text-[0.84rem]' : 'text-[0.88rem]'
            }`}
          >
            {reason.text}
          </span>
        </span>

        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:text-gold ${
            open ? '-rotate-180 text-gold-bright' : 'text-gold/70'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* grid-rows 0fr -> 1fr animates the row open and shut instead of letting
          it snap; the closed panel stays out of the accessibility tree. */}
      <div
        id={panelId}
        role="region"
        aria-hidden={!open}
        className={`grid overflow-hidden transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <p
          className={`min-h-0 border-l-2 border-gold/35 pl-3 leading-relaxed text-cream/70 ${
            compact ? 'ml-[3.15rem] text-[0.75rem] xl:ml-[3.65rem] xl:text-[0.82rem]' : 'ml-[3.65rem] text-[0.85rem]'
          }`}
        >
          {reason.detail}
        </p>
      </div>
    </div>
  );
}

function Reasons({ compact = false }: { compact?: boolean }) {
  /** One row open at a time; the first starts open so the pattern is obvious. */
  const [open, setOpen] = useState(0);

  return (
    <div className={compact ? 'w-full max-w-[32rem]' : 'mx-auto max-w-xl'}>
      <Reveal>
        <Flourish />
        <h2
          className={`heading-sacred mt-4 ${
            compact ? 'text-[2rem] leading-[1.05] xl:text-[2.5rem]' : 'text-[2rem] sm:text-[2.6rem]'
          }`}
        >
          <span className="block text-cream">Why</span>
          <span className="block text-gold-leaf">Participate?</span>
        </h2>
        <Flourish className="mt-4" />
      </Reveal>

      <div className={compact ? 'mt-5 xl:mt-7' : 'mt-7'}>
        {REASONS.map((reason, index) => (
          <Reveal key={reason.title} delay={index * 70}>
            <ReasonRow
              index={index}
              reason={reason}
              compact={compact}
              open={open === index}
              onToggle={() => setOpen((current) => (current === index ? -1 : index))}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function WhyParticipate() {
  return (
    <section id="why-participate" className="relative">
      {/* --------- lg and up: the artwork behind, the accordion on its maroon ---
          `cover` fills the capped height edge to edge with no letterbox and no
          colour painted behind; the trim it takes comes off the top and bottom,
          so the scalloped edge stays where the artwork put it, at ~47% across.
          The column therefore ends well before the lamps begin. */}
      <div className="relative hidden lg:block" style={{ height: SECTION_HEIGHT }}>
        <Image
          src={ARTWORK}
          alt={ARTWORK_ALT}
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* The maroon field runs from the left edge to the scalloped gold edge
            at ~46%; the block is centred inside it and capped to a comfortable
            measure, so the chevrons stay beside their rows instead of being
            pushed out to the artwork's edge. */}
        <div className="absolute inset-y-0 left-0 flex w-[46%] items-center justify-center px-[3%]">
          <Reasons compact />
        </div>
      </div>

      {/* --------- Phones and tablets: just the lamps, then the accordion -----
          Cropped to 941:720 - the lamps and their scalloped edge, including
          its lowest point - rather than the artwork's own 941:1672 shape,
          which would show its entire near-empty maroon field first. */}
      <div className="lg:hidden" style={{ backgroundColor: MAROON_FIELD }}>
        <div className="relative w-full" style={{ aspectRatio: '941 / 720' }}>
          <Image
            src={ARTWORK_MOBILE}
            alt={ARTWORK_ALT}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-top"
          />
          {/* Fades the crop's lower edge into MAROON_FIELD, so the accordion
              below picks up as a continuation, not a new block. */}
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: `linear-gradient(to bottom, transparent, ${MAROON_FIELD})` }}
            aria-hidden="true"
          />
        </div>
        <div className="shell -mt-px py-12">
          <Reasons />
        </div>
      </div>
    </section>
  );
}
