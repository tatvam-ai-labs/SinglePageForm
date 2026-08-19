/**
 * SiteFooter
 * ---------------------------------------------------------------------------
 * Deep burgundy close to the page: a glowing diya, the closing invitation and
 * the samarpanam, over faint Sri Chakra line art.
 */
import { eventConfig } from '@/lib/eventConfig';
import Reveal from './Reveal';
import { Diya, SriChakra, GoldDivider, Lotus } from './Ornaments';

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-temple">
      <div className="absolute inset-0 bg-kolam opacity-40" aria-hidden="true" />
      <SriChakra className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 text-gold/[0.08] animate-spin-slower" />

      <div className="shell relative py-14 text-center md:py-20">
        <Reveal>
          <div className="relative mx-auto mb-6 w-fit">
            <span
              className="absolute inset-0 -m-6 rounded-full bg-gold/20 blur-2xl animate-glow-pulse"
              aria-hidden="true"
            />
            <Diya className="relative h-20 w-20" />
          </div>

          <p className="mx-auto max-w-xl font-serif text-lg leading-relaxed text-cream/85 sm:text-xl">
            Let&apos;s come together and chant the divine 1000 names of Goddess Lalitha with devotion.
          </p>

          <GoldDivider className="my-7" tone="pale" />

          <p className="heading-sacred text-lg leading-relaxed text-gold-leaf sm:text-2xl">
            ॥ Sri Lalithambikai Samarpanamastu ॥
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-10">
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Footer">
            {[
              { href: '#home', label: 'Home' },
              { href: '#event-details', label: 'Event Details' },
              { href: '#registration', label: 'Registration' },
              { href: '#venue', label: 'Venue' },
              { href: '#contact', label: 'Contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="tap-safe inline-flex items-center px-2 text-[0.78rem] tracking-[0.14em] text-gold-pale/70 uppercase transition-colors hover:text-gold-bright"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 flex items-center justify-center gap-3 text-gold/50" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
            <Lotus className="h-4 w-6" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
          </div>

          <p className="mt-6 text-xs leading-relaxed text-gold-pale/55">
            &copy; {year} {eventConfig.organizer}. All Rights Reserved.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
