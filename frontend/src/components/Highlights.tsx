/**
 * Highlights
 * ---------------------------------------------------------------------------
 * The supplied artwork (public/eventHeightLight.png) is the complete
 * background: the temple photograph with its scalloped gold edge on the left,
 * the deep maroon ground, and the mandala watermarks down the right. Nothing
 * is cropped out of it and no colour is painted over it - the heading and the
 * four highlight cards are simply laid on top, in the open maroon region the
 * artwork leaves between the scallop and the mandalas.
 *
 * The image is locked to its own ratio so it is never cropped or letterboxed.
 * On phones that strip is only ~210px tall - far too short to hold the cards -
 * so there the cards flow beneath it, over the same artwork used as a cover
 * background, which keeps the mandalas visible behind them.
 */
import Image from 'next/image';
import Reveal from './Reveal';
import { Lotus } from './Ornaments';
import { IconDiya, IconNamaste, IconGroup, IconPrasadam } from './HighlightIcons';

/** The artwork, used whole - 1675 x 939. */
const ARTWORK = '/eventHeightLight.png';
const ARTWORK_RATIO = '1675 / 939';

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
      <div className="text-center">
        <Flourish withLotus />
        <h2
          className={`heading-sacred text-gold-leaf ${
            compact ? 'mt-4 text-3xl xl:text-[2.5rem]' : 'mt-4 text-3xl sm:text-4xl'
          }`}
        >
          Event Highlights
        </h2>
        <div className={compact ? 'mt-4' : 'mt-4'}>
          <Flourish />
        </div>
      </div>

      <div className={`grid gap-5 sm:grid-cols-2 ${compact ? 'mt-9 xl:mt-10 xl:gap-6' : 'mt-9'}`}>
        {HIGHLIGHTS.map(({ Icon, title, text }) => (
          <article
            key={title}
            className={`h-full rounded-2xl border border-gold/35 transition-colors duration-500 hover:border-gold/60 ${
              compact ? 'p-5 xl:p-6' : 'p-6'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <Icon className={compact ? 'h-14 w-14 shrink-0 text-gold xl:h-16 xl:w-16' : 'h-16 w-16 shrink-0 text-gold'} />
              <h3
                className={`font-display font-semibold leading-snug tracking-[0.08em] text-gold-bright uppercase ${
                  compact ? 'text-[0.95rem] xl:text-[1.08rem]' : 'text-[1.05rem]'
                }`}
              >
                {title}
              </h3>
            </div>
            <p
              className={`leading-relaxed text-cream/80 ${
                compact ? 'mt-3.5 text-[0.92rem] xl:text-[1.02rem]' : 'mt-4 text-[1rem]'
              }`}
            >
              {text}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}

/** The fixed header is 69px tall; the section fills whatever is left. */
const VIEWPORT_MINUS_HEADER = 'calc(100svh - 69px)';

export default function Highlights() {
  return (
    <section id="highlights" className="relative">
      {/* --------- md and up: fills the viewport beneath the header ---------
          Height is driven by the viewport rather than the artwork's ratio, so
          `cover` is used: it fills that height edge to edge with no letterbox
          and no colour painted behind. The trim it takes comes off the far
          left and right, which is why the content sits well inside them. */}
      <div className="relative hidden md:block" style={{ height: VIEWPORT_MINUS_HEADER }}>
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
          <Reveal>
            <HighlightsContent compact />
          </Reveal>
        </div>
      </div>

      {/* --------- Phones: the artwork whole, then the cards beneath ---------
          At 375px the strip is only ~210px tall, far too short to hold the
          cards, so they follow it over the same artwork as a cover background
          - which keeps the maroon and mandalas behind them. */}
      <div className="md:hidden">
        <div className="relative w-full" style={{ aspectRatio: ARTWORK_RATIO }}>
          <Image
            src={ARTWORK}
            alt="Devotees seated before the decorated shrine, surrounded by lit oil lamps"
            fill
            loading="eager"
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <div
          style={{
            backgroundImage: `url(${ARTWORK})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
          }}
        >
          <div className="shell py-12">
            <Reveal>
              <HighlightsContent />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
