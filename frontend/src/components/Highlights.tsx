/**
 * Highlights
 * ---------------------------------------------------------------------------
 * Two supplied artworks, one per screen shape:
 *
 *   eventHeightLight.png            1675 x 939  - laptops/desktops (lg+).
 *                                   Landscape: the scalloped temple photo on
 *                                   the left, open maroon and the mandala
 *                                   watermarks on the right, where the
 *                                   heading and cards sit.
 *   eventHeightLightSmallScreen.png  941 x 1672 - phones/tablets (below lg).
 *                                   Upright: the same scalloped photo across
 *                                   the top, then a tall plain maroon field
 *                                   below it - mandala corners right at its
 *                                   foot, far past anything a phone screen
 *                                   needs.
 *
 * That tall maroon field is the same trap the About section hit: showing the
 * artwork whole (object-contain, its own ratio) rendered nearly a thousand
 * pixels of empty maroon before the cards ever started. Here the crop is
 * tuned to the photo's actual scallop (941:850 keeps its lowest point with a
 * little margin), and the cards sit right after on a flat maroon sampled from
 * the same artwork, rather than re-stretching the tall image a second time.
 */
import Image from 'next/image';
import Reveal from './Reveal';
import { Lotus } from './Ornaments';
import { IconDiya, IconNamaste, IconGroup, IconPrasadam } from './HighlightIcons';

/** Wide artwork for laptops/desktops. */
const ARTWORK = '/eventHeightLight.png';
const ARTWORK_RATIO = '1675 / 939';

/** Upright counterpart for phones/tablets - same scalloped photo up top. */
const ARTWORK_MOBILE = '/eventHeightLightSmallScreen.png';

/** Sampled from the mobile artwork's own maroon field, just past the
 *  scallop, so the cards' panel continues it without a seam. */
const MAROON_FIELD = '#55010a';

const HIGHLIGHTS = [
  { Icon: IconDiya, title: 'Divine Atmosphere', text: 'Lamps, flowers and the sound of the Sahasranamam.' },
  { Icon: IconNamaste, title: 'Guided Parayana', text: 'Chanting led at a steady pace everyone can follow.' },
  { Icon: IconGroup, title: 'Group Parayana', text: 'Hundreds of devotees chanting in one voice.' },
  { Icon: IconPrasadam, title: 'Prasadam Will Be Served', text: 'Maha prasadam offered to all participants.' },
];

/** Thin gold rule with a centred diamond, above and below the title. */
function Flourish({ withLotus = false }: { withLotus?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2.5 text-gold" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-current sm:w-20" />
      <svg viewBox="0 0 12 12" className="h-1.5 w-1.5" fill="currentColor">
        <path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12 4.4 7.6 0 6l4.4-1.6z" />
      </svg>
      {withLotus && <Lotus className="h-4 w-7" />}
      {withLotus && (
        <svg viewBox="0 0 12 12" className="h-1.5 w-1.5" fill="currentColor">
          <path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12 4.4 7.6 0 6l4.4-1.6z" />
        </svg>
      )}
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-current sm:w-20" />
    </div>
  );
}

function HighlightsContent({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <Reveal className="text-center">
        <Flourish withLotus />
        <h2
          className={`heading-sacred text-gold-leaf ${
            compact ? 'mt-4 text-3xl xl:text-[2.5rem]' : 'mt-4 text-3xl sm:text-4xl'
          }`}
        >
          Event Highlights
        </h2>
        <div className="mt-4">
          <Flourish />
        </div>
      </Reveal>

      {/* The cards arrive from alternating sides - odd ones from the left, even
          ones from the right - staggered so they follow one another instead of
          landing together. On the two-column layout that reads as each column
          sliding in from its own edge. */}
      <div className={`grid sm:grid-cols-2 ${compact ? 'mt-9 gap-5 xl:mt-10 xl:gap-6' : 'mt-7 gap-3.5'}`}>
        {HIGHLIGHTS.map(({ Icon, title, text }, index) => (
          /* The reveal lives on the wrapper and the hover treatment on the card
             itself: a Tailwind `transition-*` utility on the same element would
             override the reveal's own transition and the slide would snap. */
          <Reveal
            key={title}
            from={index % 2 === 0 ? 'left' : 'right'}
            delay={index * 130}
            className="h-full"
          >
            <article
              className={`group h-full rounded-2xl border border-gold/35 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.9)] ${
                compact ? 'p-5 xl:p-6' : 'p-3.5'
              }`}
            >
              <div className={`flex items-center ${compact ? 'gap-3.5' : 'gap-3'}`}>
                <Icon
                  className={`shrink-0 text-gold transition-transform duration-500 group-hover:scale-105 ${
                    compact ? 'h-14 w-14 xl:h-16 xl:w-16' : 'h-10 w-10'
                  }`}
                />
                <h3
                  className={`font-display font-semibold leading-snug tracking-[0.08em] text-gold-bright uppercase ${
                    compact ? 'text-[0.95rem] xl:text-[1.08rem]' : 'text-[0.85rem]'
                  }`}
                >
                  {title}
                </h3>
              </div>
              <p
                className={`leading-relaxed text-cream/80 ${
                  compact ? 'mt-3.5 text-[0.92rem] xl:text-[1.02rem]' : 'mt-1 text-[0.78rem]'
                }`}
              >
                {text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/** The fixed header is 69px tall. The section used to fill everything left
 *  below it, which left a lot of empty maroon under the cards on tall screens,
 *  so it is now capped: it takes 80% of that space and never grows past 640px. */
const SECTION_HEIGHT = 'clamp(580px, calc((100svh - 69px) * 0.8), 660px)';

export default function Highlights() {
  return (
    <section id="highlights" className="relative">
      {/* --------- lg and up: fills the viewport beneath the header ---------
          Height is driven by the viewport rather than the artwork's ratio, so
          `cover` is used: it fills that height edge to edge with no letterbox
          and no colour painted behind. The trim it takes comes off the far
          left and right, which is why the content sits well inside them. */}
      <div className="relative hidden lg:block" style={{ height: SECTION_HEIGHT }}>
        <Image
          src={ARTWORK}
          alt="Devotees seated before the decorated shrine, surrounded by lit oil lamps"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Between the scallop and the mandala watermarks, so it covers neither. */}
        <div className="absolute inset-y-0 right-[8%] flex w-[50%] flex-col justify-center">
          <HighlightsContent compact />
        </div>
      </div>

      {/* --------- Phones/tablets: just the scallop, then the cards -----------
          Cropped to 941:850 - the photo's scalloped edge, including its
          lowest point - rather than the artwork's own 941:1672 shape, which
          would show its entire near-empty maroon field before the cards. */}
      <div className="lg:hidden" style={{ backgroundColor: MAROON_FIELD }}>
        <div className="relative w-full" style={{ aspectRatio: '941 / 850' }}>
          <Image
            src={ARTWORK_MOBILE}
            alt="Devotees seated before the decorated shrine, surrounded by lit oil lamps"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-top"
          />
          {/* Fades the crop's lower edge into MAROON_FIELD, so the cards
              below pick up as a continuation, not a new block. */}
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: `linear-gradient(to bottom, transparent, ${MAROON_FIELD})` }}
            aria-hidden="true"
          />
        </div>
        <div className="shell -mt-px py-12">
          <HighlightsContent />
        </div>
      </div>
    </section>
  );
}
