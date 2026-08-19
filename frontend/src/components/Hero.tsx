'use client';

/**
 * Hero
 * ---------------------------------------------------------------------------
 * The divine opening: the organiser-supplied artwork of Sri Lalitha
 * Tripurasundari IS the background of the hero, full-bleed edge-to-edge
 * directly below the header - not an inset artwork panel sitting on a
 * separately-coloured (maroon/red) backdrop.
 *
 * The band's CSS aspect-ratio is locked to the source image's own ratio
 * (2172 x 724, i.e. 3:1), so at every viewport width the box is exactly tall
 * enough for the image to fill it completely: nothing is ever cropped and
 * nothing is ever letterboxed. `max-h-[65vh]` is a safety ceiling for
 * unusually short/wide viewports; it does not bind on ordinary phones,
 * laptops or desktops.
 *
 * Because the image already carries its own dark gradient across its
 * right-hand two-thirds, the heading/event-card/CTA are overlaid directly on
 * top of it on laptop and desktop (where that region is wide and tall enough
 * to hold them). On phones the same band is much shorter, so the content
 * flows directly beneath the image instead, in a panel coloured to match the
 * image's own dark tone - never the brighter maroon used elsewhere on the
 * page - so the two feel like one continuous scene, not a card on a backdrop.
 */
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { eventConfig, directionsUrl } from '@/lib/eventConfig';
import DeviArtwork from './DeviArtwork';
import { GoldenParticles, OmMark } from './Ornaments';

/** Steps of the entrance sequence, in milliseconds. */
const STEP = {
  particles: 250,
  banner: 500,
  title: 1150,
} as const;

/** The source artwork is exactly 2172 x 724 - a 3:1 banner. */
const HERO_IMAGE_RATIO = '2172 / 724';

/** A near-black tone sampled from the artwork's own right-hand edge, used
 *  instead of the site's brighter maroon so the image and its surrounding
 *  panels read as one continuous scene. */
const IMAGE_DARK = '#0c0203';

/** Heading + event card + CTA, shared between the overlay and stacked layouts. */
function HeroContent({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        <OmMark className={compact ? 'h-8 w-8 text-sm' : 'h-9 w-9 text-base'} />
        <span
          className={`font-serif tracking-[0.28em] text-gold-pale/80 uppercase ${
            compact ? 'text-[0.68rem]' : 'text-xs sm:text-sm'
          }`}
        >
          Sarvam Sri Lalithambikayai
        </span>
      </div>

      <h1
        className={`heading-sacred mt-3 leading-[1.16] ${
          compact ? 'text-xl xl:text-2xl 2xl:text-[2rem]' : 'text-[1.6rem] sm:text-3xl'
        }`}
      >
        <span className="text-gold-leaf">{eventConfig.title}</span>
        <span className="mt-0.5 block text-cream">{eventConfig.titleLine2}</span>
      </h1>

      <p
        className={`font-serif leading-relaxed text-gold-pale/90 ${
          compact ? 'mt-2.5 max-w-sm text-sm xl:text-base' : 'mt-3 max-w-md text-base sm:text-lg'
        }`}
      >
        {eventConfig.tagline}
      </p>

      {/* Event info row */}
      <dl
        className={`grid grid-cols-3 divide-x divide-gold/25 rounded-xl border border-gold/40 bg-black/35 backdrop-blur-sm ${
          compact ? 'mt-4 max-w-md' : 'mt-5 max-w-md'
        }`}
      >
        {[
          { icon: '📅', term: 'Date', detail: eventConfig.eventDateLabel.split(',')[0] },
          { icon: '🕐', term: 'Time', detail: eventConfig.eventTimeLabel },
          { icon: '📍', term: 'Venue', detail: eventConfig.venue.name },
        ].map((row) => (
          <div key={row.term} className={`min-w-0 text-center ${compact ? 'px-2 py-2' : 'px-3 py-3'}`}>
            <div className={compact ? 'text-sm' : 'text-base'} aria-hidden="true">
              {row.icon}
            </div>
            <dt
              className={`mt-1 font-semibold tracking-[0.14em] text-gold/80 uppercase ${
                compact ? 'text-[0.58rem]' : 'text-[0.62rem]'
              }`}
            >
              {row.term}
            </dt>
            <dd
              className={`truncate font-serif text-cream ${compact ? 'text-[0.78rem]' : 'text-sm sm:text-base'}`}
            >
              {row.detail}
            </dd>
          </div>
        ))}
      </dl>

      {/* CTA */}
      <div className={`flex flex-wrap items-center justify-center gap-2.5 ${compact ? 'mt-4 justify-start' : 'mt-5'}`}>
        <a href="#registration" className={`btn btn-gold ${compact ? '!min-h-[2.6rem] !px-5 !text-[0.68rem]' : ''}`}>
          🙏 Register Now
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-outline-light ${compact ? '!min-h-[2.6rem] !px-5 !text-[0.68rem]' : ''}`}
        >
          📍 Get Directions
        </a>
      </div>
    </>
  );
}

function Step({ step, className, children }: { step: number; className?: string; children: ReactNode }) {
  return (
    <div className={`hero-step ${className ?? ''}`} style={{ '--step': step } as CSSProperties}>
      {children}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden" style={{ backgroundColor: IMAGE_DARK }}>
      {/* Floating gold particles only - no maroon glow, no kolam texture, so
          nothing competes with the photograph itself. */}
      <Step step={STEP.particles}>
        <GoldenParticles />
      </Step>

      {/* ------------------------------ Full-bleed banner ------------------------------
          pt-[69px] exactly clears the fixed header so the image begins the
          instant the header ends - no gap, no margin, nothing showing through
          in between. */}
      <Step step={STEP.banner} className="relative w-full pt-[69px]">
        {/* Image locked to its own 3:1 ratio - always fills the full width of
            the viewport, height following from the ratio alone (no max-height
            cap): capping height on a short viewport would leave the image
            narrower than the screen, exposing the section background on
            either side, which is exactly what must never happen here. */}
        <div className="relative w-full" style={{ aspectRatio: HERO_IMAGE_RATIO }}>
          {eventConfig.heroImage ? (
            <Image
              src={eventConfig.heroImage}
              alt="Goddess Sri Lalitha Tripurasundari seated on a lotus, surrounded by brass lamps within a temple arch"
              fill
              priority
              sizes="100vw"
              className="object-contain"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <DeviArtwork className="h-full max-h-full w-auto" />
            </div>
          )}

          {/* Overlay content - laptop and desktop only, over the image's own
              dark right-hand region */}
          <div className="absolute inset-y-0 right-0 hidden w-1/2 flex-col justify-center px-6 sm:px-10 lg:flex">
            <Step step={STEP.title} className="max-w-lg">
              <HeroContent compact />
            </Step>
          </div>
        </div>

        {/* Stacked content - phones and small tablets, flows directly beneath
            the image in a panel matching its own dark tone (never the
            brighter maroon used elsewhere), so the two read as one scene. */}
        <div className="lg:hidden" style={{ backgroundColor: IMAGE_DARK }}>
          <div className="shell py-8 text-center sm:py-9">
            <div className="mx-auto flex max-w-md flex-col items-center text-center [&>*]:mx-auto">
              <HeroContent />
            </div>
          </div>
        </div>
      </Step>
    </section>
  );
}
