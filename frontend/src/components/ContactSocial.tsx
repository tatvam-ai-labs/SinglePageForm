/**
 * ContactSocial
 * ---------------------------------------------------------------------------
 * Tap-to-call, WhatsApp and email actions, followed by the social circles.
 * Every external link opens in a new tab with rel="noopener".
 *
 * Two supplied artworks carry the section, each cut for its screen shape:
 *
 *   connectWithUs.png        2172 x 724  - laptops and desktops (lg and up).
 *                            Wide, with the diya and lotus on the right.
 *   connectWithUsMobile.png   941 x 1672 - phones and tablets (below lg).
 *                            Upright, with the lamp low in the frame and the
 *                            top two thirds left open for the text.
 *
 * Nothing is framed
 * on top of it - there is no card and no outline - the ways to reach the
 * organisers simply sit on the open maroon at the left, and FOLLOW US sits
 * under the lamp on the right. The section's height is held near the
 * artwork's own proportions so the lamp is never blown up and cropped.
 */
import Image from 'next/image';
import { eventConfig, telHref, whatsappContactUrl } from '@/lib/eventConfig';
import Reveal from './Reveal';
import { GoldenParticles, Lotus } from './Ornaments';

/** Wide artwork (2172 x 724) and its upright counterpart (941 x 1672). */
const ARTWORK_WIDE = '/connectWithUs.png';
const ARTWORK_TALL = '/connectWithUsMobile.png';

const SOCIALS = [
  {
    name: 'WhatsApp',
    href: eventConfig.social.whatsapp,
    path: 'M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.74 1.2c5.46 0 9.9-4.43 9.9-9.9S17.5 2 12.04 2Zm5.8 14c-.25.7-1.44 1.33-2 1.4-.51.06-1.16.09-1.87-.12a15.6 15.6 0 0 1-1.7-.63c-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.1 0-1.47.77-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.19 0 .43-.07.68.51.25.6.85 2.07.93 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5l-.44.51c-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z',
  },
  {
    name: 'Facebook',
    href: eventConfig.social.facebook,
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z',
  },
  {
    name: 'Instagram',
    href: eventConfig.social.instagram,
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.9 3.9 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.9 3.9 0 0 1-1.38-.9 3.9 3.9 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z',
  },
  {
    name: 'YouTube',
    href: eventConfig.social.youtube,
    path: 'M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z',
  },
];

const ICONS = {
  phone:
    'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm.9 2 7.1 5.1L19.1 7H4.9ZM19 9.5l-7 5-7-5V17h14V9.5Z',
};

const CONTACT_ROWS = [
  {
    icon: ICONS.phone,
    hint: 'Phone',
    label: eventConfig.contact.phone1,
    href: telHref(eventConfig.contact.phone1),
  },
  {
    icon: ICONS.phone,
    hint: 'Phone',
    label: eventConfig.contact.phone2,
    href: telHref(eventConfig.contact.phone2),
  },
  {
    icon: ICONS.mail,
    hint: 'Email',
    label: eventConfig.contact.email,
    href: `mailto:${eventConfig.contact.email}`,
  },
];

/**
 * The three actions share one size. Below lg they are deliberately small so all
 * three sit on a single line even on a 360px phone; from lg they return to the
 * site's usual 52px pill.
 */
const SMALL_BTN =
  '!min-h-10 shrink-0 !gap-1.5 !px-3 !text-[0.55rem] whitespace-nowrap lg:!min-h-12 lg:!gap-2 lg:!px-7 lg:!text-[0.7rem]';
const BTN_ICON = 'h-3.5 w-3.5 lg:h-4 lg:w-4';

/** Gold hairline with a centred lotus, above the title and above FOLLOW US. */
function Flourish({ className = '', wide = false }: { className?: string; wide?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 text-gold/70 ${className}`} aria-hidden="true">
      <span className={`h-px bg-gradient-to-r from-transparent to-current ${wide ? 'flex-1' : 'w-10 sm:w-16'}`} />
      <Lotus className="h-4 w-7 shrink-0 text-gold" />
      <span className={`h-px bg-gradient-to-l from-transparent to-current ${wide ? 'flex-1' : 'w-10 sm:w-16'}`} />
    </div>
  );
}

export default function ContactSocial() {
  /*
   * The base colour is sampled from the bottom edge of the upright artwork
   * (#120000). On phones that artwork stops short of the foot to leave room for
   * the fixed "Register Now" bar, and burgundy-deep behind the strip was much
   * lighter than the artwork - which read as a grey gap under the social
   * circles. Matching the two makes the seam invisible.
   */
  return (
    <section id="contact" className="relative overflow-hidden bg-[#120000]">
      {/* Phones and tablets - the upright artwork. Anchored right of centre so
          the lamp and the lotus beside it both stay inside the frame once
          `cover` trims the sides, and to the bottom so that on tablets - where
          the file is wide enough to be cropped vertically - the lamp lifts
          clear of the FOLLOW US block instead of sitting under it. On phones
          the box already matches the file's ratio, so the vertical anchor
          makes no difference there. On phones the box also stops short of the
          foot, where the fixed "Register Now" bar sits, so the lamp is never cut
          in half by it. */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={ARTWORK_TALL}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-[82%_bottom]"
        />
      </div>
      {/* Laptops and desktops - the wide artwork. */}
      <Image
        src={ARTWORK_WIDE}
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="hidden object-cover object-[70%_center] lg:block"
      />

      {/* Scrim: on phones the upright artwork already leaves its upper half
          dark and open, so it only needs a light wash to steady the text; on
          wide screens the wash sits across the left so the lamp stays bright. */}
      <div
        className="absolute inset-0 bg-burgundy-deep/45 lg:bg-gradient-to-r lg:from-burgundy-deep/85 lg:via-burgundy-deep/40 lg:to-transparent"
        aria-hidden="true"
      />

      <GoldenParticles />

      {/* Phones and tablets: the viewport minus the 69px fixed header, so the
          header and the whole section are on screen together. The 46rem floor is
          for SE-class phones only - below that height the lamp band and the text
          cannot both fit, so the section keeps its composition and scrolls a
          little instead of overlapping. The text block is
          sized to finish above the artwork's lamp band (63-85% of the frame) and
          FOLLOW US to begin below it, and on phones the foot reserves room for
          the fixed "Register Now" bar. On wide screens the minimum height keeps
          the section near the wide artwork's own 3:1 shape, which stops `cover`
          from enlarging its lamp. The height is set rather than just a minimum,
          because the column inside shares it out by percentage - and a
          percentage basis is ignored when the parent height is indefinite. */}
      <div className="relative mx-auto flex h-[max(calc(100svh-69px),46rem)] w-full max-w-[86rem] flex-col px-5 py-6 md:px-10 lg:h-auto lg:min-h-[clamp(32rem,40vw,38rem)] lg:py-14">
        <div className="flex flex-1 flex-col justify-between lg:grid lg:flex-none lg:grid-cols-2 lg:items-stretch lg:gap-10">
          {/* ------------------- Left: how to reach the organisers ------------------- */}
          {/* basis-[56%] is the band above the lamp (the artwork puts its lamp at
              63% of a box that is itself ~90% of the section on phones). Inside
              it the heading, the rows and the buttons are spaced apart rather
              than stacked with fixed margins, so a taller phone widens the gaps
              instead of leaving one empty band above the flame. Tablets get a
              smaller share (42%) because there the file is cropped vertically and
              its lamp band starts higher up the frame. */}
          <div className="flex shrink-0 basis-[56%] flex-col justify-between gap-3 text-center md:basis-[42%] lg:basis-auto lg:justify-center lg:gap-0 lg:text-left">
            <Reveal>
              <Flourish className="justify-center lg:justify-start" />
              <h2 className="heading-sacred mt-4 text-xl text-gold-leaf sm:text-2xl md:text-3xl lg:text-[2.4rem]">
                Connect With Us
              </h2>
              <p className="mt-2 font-serif text-sm leading-relaxed text-gold-pale/85 sm:text-base md:text-lg lg:mt-3 lg:text-xl">
                We are here to help you join the sacred gathering.
              </p>
            </Reveal>

            <Reveal delay={90} className="lg:mt-8">
              <ul className="mx-auto max-w-[25rem] space-y-3.5 lg:mx-0 lg:space-y-3">
                {CONTACT_ROWS.map((row) => (
                  <li key={row.label}>
                    <a
                      href={row.href}
                      className="group flex items-center gap-3 rounded-2xl border border-gold/25 bg-burgundy-deep/40 px-3.5 py-2.5 text-left transition-all duration-300 hover:border-gold/70 hover:bg-burgundy-deep/70 lg:gap-4 lg:px-4"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-burgundy/40 text-gold transition-colors duration-300 group-hover:border-gold-bright group-hover:text-gold-bright lg:h-11 lg:w-11"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                          <path d={row.icon} />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.6rem] font-semibold tracking-[0.16em] text-gold/70 uppercase lg:text-[0.68rem]">
                          {row.hint}
                        </span>
                        <span className="block break-all font-serif text-base leading-snug text-cream lg:text-xl">
                          {row.label}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* All three on one line below lg: small pills, tight padding and a
                0.55rem label, which is what lets them fit a 360px phone without
                wrapping. Full size again from lg. */}
            <Reveal delay={140}>
              <div className="flex flex-nowrap items-center justify-center gap-2 lg:mt-6 lg:flex-wrap lg:justify-start lg:gap-2.5">
                <a href={telHref(eventConfig.contact.phone1)} className={`btn btn-gold ${SMALL_BTN}`}>
                  <svg viewBox="0 0 24 24" className={BTN_ICON} fill="currentColor" aria-hidden="true">
                    <path d={ICONS.phone} />
                  </svg>
                  Call Now
                </a>
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-outline-light ${SMALL_BTN}`}
                >
                  <svg viewBox="0 0 24 24" className={BTN_ICON} fill="currentColor" aria-hidden="true">
                    <path d={SOCIALS[0].path} />
                  </svg>
                  WhatsApp
                </a>
                <a
                  href={`mailto:${eventConfig.contact.email}`}
                  className={`btn btn-outline-light ${SMALL_BTN}`}
                >
                  <svg viewBox="0 0 24 24" className={BTN_ICON} fill="currentColor" aria-hidden="true">
                    <path d={ICONS.mail} />
                  </svg>
                  Email Us
                </a>
              </div>
            </Reveal>
          </div>

          {/* --------------- Right: FOLLOW US, under the lamp the artwork puts here ---
              The lamp occupies the upper part of this half, so the circles are
              held at the foot of the column, clear of it. */}
          <Reveal delay={160} className="mt-4 flex flex-col justify-end lg:mt-0">
            <div className="mx-auto w-full max-w-[22rem] text-center">
              <Flourish wide className="hidden sm:flex" />
              <h3 className="heading-sacred text-center text-sm text-gold-leaf sm:mt-4 sm:text-lg">Follow Us</h3>

              <div className="mt-3 flex items-center justify-center gap-2.5 sm:mt-4 sm:gap-4 lg:mt-5">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-gold/45 bg-burgundy-deep/55 text-gold-pale backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:border-gold-bright hover:text-gold-bright hover:shadow-[0_0_22px_-6px_rgba(242,199,92,0.8)] sm:h-11 sm:w-11 lg:h-12 lg:w-12"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
