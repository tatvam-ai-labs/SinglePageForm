/**
 * SiteFooter
 * ---------------------------------------------------------------------------
 * The close of the page. Two supplied artworks carry it, each cut for the
 * shape of screen it belongs to:
 *
 *   footerImgBigScreen.png  1983 x 793  - laptops and desktops (lg and up).
 *                           A wide maroon banner with a gold rule along the
 *                           top and a lit diya in each bottom corner.
 *   footerImg.png            941 x 1672 - phones and tablets (below lg).
 *                           The same maroon, upright, with a diya near the top
 *                           and another near the foot.
 *
 * Both leave their middle open, which is where the closing invitation, the
 * samarpanam and the footer links sit. Nothing is painted over the lamps: the
 * text block keeps generous top and bottom padding so it stays clear of them,
 * and on phones the whole footer fills the viewport (100svh).
 *
 * One gap the artwork cannot cover: between 768px and 1024px the upright file
 * would need a ~1360px tall footer for its lamps and its gold rule to fit, so
 * `cover` crops them away and only the plain maroon middle is left. In exactly
 * that window the site's own gold rule and diyas stand in for them, so the
 * footer still reads as framed rather than as an empty maroon band.
 */
import Image from 'next/image';
import { eventConfig } from '@/lib/eventConfig';
import Reveal from './Reveal';
import { Diya, GoldDivider, GoldenParticles, Lotus } from './Ornaments';

const FOOTER_WIDE = '/footerImgBigScreen.png';
const FOOTER_TALL = '/footerImg.png';

/**
 * Heights chosen to sit close to each artwork's own proportions, so `cover`
 * trims a little rather than enlarging the lamps until they crop.
 */
const HEIGHT_TALL = 'min-h-[100svh] md:min-h-[40rem]';
const HEIGHT_WIDE = 'lg:min-h-[clamp(27rem,36vw,33rem)]';

/**
 * On phones the upright artwork puts a lamp near the top and another near the
 * foot, so the text block is padded away from both - without this the
 * copyright line landed right on the bottom lamp.
 */
const PADDING = 'pt-24 pb-52 md:pb-32 lg:py-20';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#event-details', label: 'Event Details' },
  { href: '#registration', label: 'Registration' },
  { href: '#venue', label: 'Venue' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-burgundy-deep">
      {/* Phones and tablets - the upright artwork.
          On phones it stops 5rem short of the bottom, which is where the fixed
          "Register Now" bar sits: otherwise the bar cut off the artwork's lower
          lamp and its gold rule. That also leaves the box the same height as
          the file's own ratio at phone widths, so `cover` crops nothing and
          both lamps show. */}
      <div className="absolute inset-x-0 top-0 bottom-20 md:bottom-0 lg:hidden">
        <Image
          src={FOOTER_TALL}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Laptops and desktops - the wide banner. */}
      <Image
        src={FOOTER_WIDE}
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="hidden object-cover object-center lg:block"
      />

      {/* Just enough scrim to hold the serif text steady over the artwork's
          lighter middle, without dulling the lamps. */}
      <div className="absolute inset-0 bg-burgundy-deep/35" aria-hidden="true" />

      <GoldenParticles />

      {/* Tablet stand-ins for the cropped gold rule and the two lamps. */}
      <div
        className="absolute inset-x-0 top-0 hidden h-[3px] bg-gradient-to-r from-gold/30 via-gold-bright to-gold/30 md:block lg:hidden"
        aria-hidden="true"
      />
      <Diya className="absolute bottom-10 left-8 hidden h-14 w-14 md:block lg:hidden" />
      <Diya className="absolute right-8 bottom-10 hidden h-14 w-14 md:block lg:hidden" />

      <div
        className={`relative mx-auto flex w-full max-w-3xl flex-col justify-center px-5 text-center md:px-8 ${PADDING} ${HEIGHT_TALL} ${HEIGHT_WIDE}`}
      >
        <Reveal>
          <div className="flex items-center justify-center gap-3 text-gold/70" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-current sm:w-20" />
            <Lotus className="h-4 w-7 shrink-0 text-gold" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-current sm:w-20" />
          </div>

          <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed text-cream/90 sm:text-xl">
            Let&apos;s come together and chant the divine 1000 names of Goddess Lalitha with devotion.
          </p>

          <GoldDivider className="my-7" tone="pale" />

          <p className="heading-sacred text-lg leading-relaxed text-gold-leaf sm:text-2xl">
            ॥ Sri Lalithambikai Samarpanamastu ॥
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-9">
          {/* Outlined pills rather than bare words: as plain text these read as
              a sentence, and visitors did not realise they were tappable. */}
          <nav className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[2.2rem] items-center rounded-full border border-gold/40 bg-burgundy-deep/35 px-3 text-[0.66rem] tracking-[0.12em] text-gold-pale/85 uppercase transition-all duration-300 hover:border-gold-bright hover:bg-gold/12 hover:text-gold-bright sm:min-h-[2.4rem] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.14em]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="mt-7 text-xs leading-relaxed text-gold-pale/60">
            &copy; {year} {eventConfig.organizer}. All Rights Reserved.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
