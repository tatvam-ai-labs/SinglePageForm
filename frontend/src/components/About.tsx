/**
 * About
 * ---------------------------------------------------------------------------
 * The supplied banner artwork carries this whole section: the photograph of a
 * group Parayana on its left, the parchment panel across the middle, and the
 * hanging temple lamps on its right. Nothing here is drawn by hand - the
 * devotional introduction simply sits in the cream region the artwork leaves
 * open on the right.
 *
 * Same approach as the hero: the image is locked to its own ratio so it is
 * never cropped and never letterboxed, the text is overlaid on the right on
 * laptop and desktop, and on phones - where the strip is only ~130px tall -
 * the text flows beneath the image instead, on a panel matching the
 * artwork's own cream.
 */
import type { ReactNode } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';
import { Lotus, GoldDivider } from './Ornaments';

/**
 * Banner artwork in /public, 2116 x 743.
 *
 * This file bleeds to all four edges - no frame, no blank margin - so locking
 * the container to its exact ratio makes the image fill the full viewport
 * width with nothing cropped and no gap on any side.
 */
const ABOUT_BACKGROUND = '/aboutbackgrounimg1.png';
const ABOUT_IMAGE_RATIO = '2116 / 743';

/** Upright counterpart for phones/tablets, 941 x 1672 - same temple photo up
 *  top, with its own generous cream field below for the text panel. */
const ABOUT_MOBILE = '/aboutbackgrounimg1Mobile.png';

/** Cream sampled from the artwork's own parchment, so the stacked panel below
 *  the image on phones continues it seamlessly. */
const ARTWORK_CREAM = '#fbe4bf';

const PILLARS = [
  { icon: '🌺', title: 'Divine Blessings' },
  { icon: '🪷', title: 'Devotion & Faith' },
  { icon: '🙏', title: 'Peace & Well-being' },
  { icon: '🕉️', title: 'Spiritual Reflection' },
];

function AboutContent({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <h2
        className={`heading-sacred text-burgundy ${
          compact ? 'text-[1.1rem] leading-tight xl:text-[1.6rem] 2xl:text-[1.9rem]' : 'text-2xl sm:text-3xl'
        }`}
      >
        About Lalitha Sahasranama Parayana
      </h2>

      {/* A plain gold rule reads better under a left-aligned heading than the
          symmetrical lotus divider, which needs to be centred to look right. */}
      {compact ? (
        <span
          className="mt-3 block h-px w-28 bg-gradient-to-r from-gold to-transparent xl:w-40"
          aria-hidden="true"
        />
      ) : (
        <GoldDivider className="mt-4" />
      )}

      <p
        className={`font-serif leading-relaxed text-ink ${
          compact ? 'mt-3 text-[0.88rem] xl:text-[1.08rem]' : 'mt-5 text-lg sm:text-xl'
        }`}
      >
        Lalitha Sahasranama is the sacred chanting of the{' '}
        <strong className="font-semibold text-burgundy">1000 divine names</strong> of Goddess Sri Lalitha
        Mahatripurasundari.
      </p>

      <p
        className={`font-serif leading-relaxed text-ink-soft ${
          compact ? 'mt-2 text-[0.85rem] xl:text-[1.02rem]' : 'mt-3.5 text-base sm:text-lg'
        }`}
      >
        Devotees gather together to chant the Sahasranamam with devotion, creating a peaceful and
        spiritually uplifting atmosphere. Participating in a collective Parayana is traditionally regarded
        as an opportunity for prayer, devotion, inner peace and spiritual reflection.
      </p>

      <p
        className={`flex items-center gap-2 font-serif italic text-maroon ${
          compact ? 'mt-2.5 text-[0.85rem] xl:text-[1.02rem]' : 'mt-4 justify-center text-base sm:text-lg'
        }`}
      >
        <Lotus className="h-4 w-6 shrink-0 text-gold" />
        All are welcome to be a part of this divine event.
      </p>

      {/* Icon stacked above its label so all four fit one row in a narrow
          column. Left-aligned in the overlay to sit under the heading rather
          than drifting across the full width. */}
      <ul
        className={`grid grid-cols-2 border-t border-gold/25 sm:grid-cols-4 ${
          compact
            ? 'mt-3 gap-x-2 gap-y-4 pt-3 xl:mt-4 xl:gap-x-3 xl:pt-4'
            : 'mt-4 gap-x-2 gap-y-3 pt-4 sm:mt-6 sm:gap-x-3 sm:gap-y-5 sm:pt-5'
        }`}
      >
        {PILLARS.map((pillar) => (
          /* items-start keeps the icons on one line whether a label wraps to
             one line or two. */
          <li key={pillar.title} className="flex flex-col items-center gap-2 text-center">
            <span
              className={`grid shrink-0 place-items-center rounded-full border border-gold/45 bg-gradient-to-br from-cream to-ivory shadow-sm ${
                compact
                  ? 'h-11 w-11 text-xl xl:h-12 xl:w-12 xl:text-2xl'
                  : 'h-9 w-9 text-lg sm:h-12 sm:w-12 sm:text-2xl'
              }`}
              aria-hidden="true"
            >
              {pillar.icon}
            </span>
            <span
              className={`font-display font-semibold leading-tight tracking-[0.04em] text-burgundy uppercase ${
                compact ? 'text-[0.66rem] xl:text-[0.76rem]' : 'text-[0.66rem] sm:text-[0.78rem]'
              }`}
            >
              {pillar.title}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-xl">{children}</div>;
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden" style={{ backgroundColor: ARTWORK_CREAM }}>
      <div className="relative hidden w-full lg:block" style={{ aspectRatio: ABOUT_IMAGE_RATIO }}>
        <Image
          src={ABOUT_BACKGROUND}
          alt="Devotees seated together in a temple, chanting the Lalitha Sahasranamam before the Goddess"
          fill
          loading="lazy"
          sizes="100vw"
          className="object-contain"
        />

        {/* Overlay content - laptop and desktop only, in the cream region the
            artwork leaves open between the photograph and the hanging lamps. */}
        {/* Spans 42% -> 88% of the width: the photograph fades out at ~42% and
            the hanging lamps begin at ~91%, so the text clears both. The left
            padding holds the text off the photograph's soft edge rather than
            starting hard against it. */}
        <div className="absolute inset-y-0 right-[12%] hidden w-[46%] flex-col justify-center pl-5 lg:flex xl:pl-9">
          <Reveal>
            <AboutContent compact />
          </Reveal>
        </div>
      </div>

      {/* Phones and small tablets. The full artwork is 941 x 1672, but the
          photograph itself only fills the top ~700px of that - the rest is a
          vast built-in cream field with nothing on it. Showing the artwork
          whole (its own ratio) rendered that empty field as a huge blank gap
          before the actual text ever started. Cropping to a 941:720 window
          instead keeps just the photograph, anchored to the top so nothing of
          it is lost, and the real text panel picks up immediately after. */}
      <div className="lg:hidden" style={{ backgroundColor: ARTWORK_CREAM }}>
        <div className="relative w-full" style={{ aspectRatio: '941 / 720' }}>
          <Image
            src={ABOUT_MOBILE}
            alt="Devotees seated together in a temple, chanting the Lalitha Sahasranamam before the Goddess"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-top"
          />
          {/* Fades the crop's lower edge into ARTWORK_CREAM, so the panel
              below picks up as a continuation, not a new block. */}
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: `linear-gradient(to bottom, transparent, ${ARTWORK_CREAM})` }}
            aria-hidden="true"
          />
        </div>

        <div className="shell -mt-px pb-9 text-center">
          <Reveal>
            <Panel>
              <AboutContent />
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
