'use client';

/**
 * Hero
 * ---------------------------------------------------------------------------
 * The divine opening: the organiser-supplied artwork of Sri Lalitha
 * Tripurasundari IS the background of the hero, full-bleed edge-to-edge
 * directly below the header - not an inset artwork panel sitting on a
 * separately-coloured (maroon/red) backdrop.
 *
 * Two artworks, one per screen shape:
 *
 *   backgroungImgHero.png     2172 x 724  - laptops/desktops (lg+). A 3:1
 *                             banner with the Goddess on the left and a dark
 *                             gradient across the right two-thirds, where the
 *                             heading/event-card/CTA sit.
 *   backgrounHomeMobile.png    941 x 1672 - phones/tablets (below lg). The
 *                             same portrait upright, with a huge dark field
 *                             below her - far more than a phone needs.
 *
 * The desktop band's CSS aspect-ratio is locked to that artwork's own ratio,
 * so it is always exactly tall enough to show the banner whole - nothing
 * cropped, nothing letterboxed.
 *
 * The mobile artwork gets the same crop-then-continue treatment as every
 * other section's upright artwork on this site: showing it whole (its own
 * ratio) would put nearly a thousand pixels of empty dark field before the
 * content ever started, so it is cropped to just the Goddess (941:870) and
 * the content panel continues on a flat tone sampled from that same dark
 * field - never the brighter maroon used elsewhere - so image and panel read
 * as one continuous scene.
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

/** The desktop artwork is exactly 2172 x 724 - a 3:1 banner. */
const HERO_IMAGE_RATIO = '2172 / 724';

/** Upright counterpart for phones/tablets - same Goddess, full portrait. */
const HERO_IMAGE_MOBILE = '/backgrounHomeMobile.png';

/** A near-black tone sampled from the desktop artwork's own right-hand edge,
 *  used instead of the site's brighter maroon so the image and its
 *  surrounding panels read as one continuous scene. */
const IMAGE_DARK = '#0c0203';

/** Sampled from the mobile artwork's own dark field, just past the Goddess -
 *  a touch warmer than IMAGE_DARK, since it comes from a different file. */
const IMAGE_DARK_MOBILE = '#260006';

/** Guruji's portrait, shown small and circular just under the banner. */
const GURUJI_PHOTO = '/guruji.jpg';

/** Heading + event card + CTA, shared between the overlay and stacked layouts. */
function HeroContent({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {compact ? (
        /* Laptop/desktop overlay: the column is short (its height follows the
           3:1 banner) and everything below is left-aligned, so this is a
           compact horizontal badge rather than the large stacked mobile
           version - it needs to earn its space without pushing the heading
           and event card out of the band. */
        <div className="mb-2 flex items-center gap-3.5 xl:mb-4">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold/70 shadow-[0_0_12px_-3px_rgba(242,199,92,0.65)] xl:h-24 xl:w-24 2xl:h-28 2xl:w-28">
            <Image src={GURUJI_PHOTO} alt="Guru Murthy Guruji" fill sizes="112px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-[0.6rem] tracking-[0.16em] text-gold-pale/70 uppercase xl:text-[0.78rem]">
              Organised by
            </p>
            <p className="heading-sacred text-[0.85rem] leading-tight text-gold-leaf xl:text-2xl 2xl:text-3xl">
              Sri Rama Charity Trust
            </p>
            {/* At lg the name stays inline with "Divine Presence of" - there is
                only ~330px of banner height to work with at that width, not
                enough for a second, much bigger line. From xl the banner is
                tall enough, so it drops to its own larger line. */}
            <p className="mt-0.5 font-serif text-[0.62rem] italic text-gold-pale/85 xl:text-base">
              Divine Presence of{' '}
              <span className="heading-sacred inline text-[0.8rem] text-cream xl:mt-0.5 xl:block xl:text-xl 2xl:text-2xl">
                Pujya Sri Gurumurthy Guruji
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <p className="font-serif text-xs tracking-[0.2em] text-gold-pale/70 uppercase">Organised by</p>
          <p className="heading-sacred mt-0.5 text-2xl leading-[1.16] text-gold-leaf sm:text-3xl">
            Sri Rama Charity Trust
          </p>

          <div className="relative mt-3 h-48 w-48 shrink-0 overflow-hidden rounded-full border-2 border-gold/70 shadow-[0_0_16px_-3px_rgba(242,199,92,0.65)]">
            <Image src={GURUJI_PHOTO} alt="Guru Murthy Guruji" fill sizes="192px" className="object-cover" />
          </div>

          <p className="mt-2.5 text-center">
            <span className="block font-serif text-base italic text-gold-pale/85 sm:text-lg">Divine Presence of</span>
            <span className="heading-sacred mt-1 block text-[1.6rem] italic leading-[1.16] text-cream sm:text-3xl">
              Pujya Sri Gurumurthy Guruji
            </span>
          </p>
        </div>
      )}

      <div className={`flex items-center gap-2.5 ${compact ? '' : 'mt-5 justify-center'}`}>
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
              className={`break-words font-serif leading-snug text-cream ${
                compact ? 'text-[0.78rem]' : 'text-[0.8rem] sm:text-base'
              }`}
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
        <div className="relative hidden w-full lg:block" style={{ aspectRatio: HERO_IMAGE_RATIO }}>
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

          {/* Scoped to the banner itself - the section-wide GoldenParticles
              below is diluted across the whole (much taller) section on
              phones, so the Goddess needs her own layer to keep the sparkle
              visible right where she is. */}
          <GoldenParticles />

          {/* Overlay content - laptop and desktop only, over the image's own
              dark right-hand region */}
          <div className="absolute inset-y-0 right-0 hidden w-1/2 flex-col justify-center px-6 sm:px-10 lg:flex lg:pt-1 xl:justify-start xl:pt-4 2xl:pt-10">
            {/* max-w-lg kept the badge row (previous edit) capped at 512px,
                well short of the column's real ~700px+ width, so "Sri Rama
                Charity Trust" wrapped even where there was visibly room for
                it - widening this at xl/2xl, where the badge text also grows
                largest, fixes that without loosening the cap on phones/lg. */}
            <Step step={STEP.title} className="max-w-lg xl:max-w-xl 2xl:max-w-2xl">
              <HeroContent compact />
            </Step>
          </div>
        </div>

        {/* Phones and small tablets: the upright artwork, cropped to just the
            Goddess (941:870, past her lotus base and its lamps) rather than
            her artwork's own 941:1672 shape, which would show her entire
            near-empty dark field before any content appeared. The content
            panel picks up right after on that same dark tone. */}
        <div className="lg:hidden" style={{ backgroundColor: IMAGE_DARK_MOBILE }}>
          <div className="relative w-full" style={{ aspectRatio: '941 / 870' }}>
            {eventConfig.heroImage ? (
              <Image
                src={HERO_IMAGE_MOBILE}
                alt="Goddess Sri Lalitha Tripurasundari seated on a lotus, surrounded by brass lamps within a temple arch"
                fill
                priority
                sizes="100vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <DeviArtwork className="h-full max-h-full w-auto" />
              </div>
            )}

            {/* Its own particle layer, for the same reason as the desktop
                banner above - this crop is short and needs the sparkle
                visible within it, not diluted across the whole section.
                "sides" keeps the drift along her left and right rather than
                crossing her face, and lets it climb further up the crop. */}
            <GoldenParticles variant="sides" />

            {/* Fades the crop's lower edge into IMAGE_DARK_MOBILE, so the
                panel below picks up as a continuation, not a new block. */}
            <div
              className="absolute inset-x-0 bottom-0 h-16"
              style={{ background: `linear-gradient(to bottom, transparent, ${IMAGE_DARK_MOBILE})` }}
              aria-hidden="true"
            />
          </div>

          <div className="shell -mt-px py-8 text-center sm:py-9">
            <div className="mx-auto flex max-w-md flex-col items-center text-center [&>*]:mx-auto">
              <HeroContent />
            </div>
          </div>
        </div>
      </Step>
    </section>
  );
}
