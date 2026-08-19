'use client';

/**
 * SiteHeader
 * ---------------------------------------------------------------------------
 * Transparent over the hero, then settles into a solid burgundy bar with a gold
 * hairline once the visitor scrolls. Inline links on desktop, a slide-in drawer
 * behind the hamburger on phones.
 */
import { useEffect, useState } from 'react';
import { eventConfig } from '@/lib/eventConfig';
import { OmMark, Lotus } from './Ornaments';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#event-details', label: 'Event Details' },
  { href: '#about', label: 'About' },
  { href: '#registration', label: 'Registration' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and allow Esc to close while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-gold/30 bg-burgundy-deep/95 backdrop-blur-md shadow-[0_10px_30px_-20px_#000]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex items-center justify-between gap-4 py-3">
          <a href="#home" className="group flex items-center gap-2.5" aria-label={`${eventConfig.shortTitle} - home`}>
            <OmMark className="h-10 w-10 text-lg transition-transform duration-500 group-hover:scale-105" />
            <span className="leading-tight">
              <span className="block font-display text-[0.95rem] font-semibold tracking-[0.14em] text-gold-bright sm:text-base">
                {eventConfig.shortTitle}
              </span>
              <span className="block font-serif text-[0.7rem] tracking-[0.22em] text-gold-pale/70 uppercase">
                Mahotsavam
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative rounded-full px-3.5 py-2 text-[0.8rem] font-medium tracking-[0.1em] text-cream/80 uppercase transition-colors duration-300 hover:text-gold-bright focus-visible:text-gold-bright"
              >
                {link.label}
              </a>
            ))}
            <a href="#registration" className="btn btn-gold ml-2 !min-h-[2.75rem] !px-5 !text-[0.72rem]">
              Register
            </a>
          </nav>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="tap-safe grid place-items-center rounded-xl border border-gold/45 bg-burgundy/40 px-3 text-gold-bright transition-colors duration-300 hover:border-gold hover:bg-burgundy/70 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-burgundy-deep/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Slide-in drawer */}
      <aside
        id="mobile-menu"
        className={`fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-xs flex-col border-l border-gold/35 bg-temple bg-kolam transition-transform duration-400 ease-out lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4">
          <span className="font-display text-sm tracking-[0.16em] text-gold-bright uppercase">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="tap-safe grid place-items-center rounded-lg border border-gold/40 px-2.5 text-gold-pale hover:text-gold-bright"
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile">
          <ul className="space-y-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3.5 font-serif text-lg text-cream/90 transition-colors duration-300 hover:bg-gold/10 hover:text-gold-bright"
                >
                  <Lotus className="h-4 w-6 shrink-0 text-gold/70" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-gold/25 p-4">
          <a href="#registration" onClick={() => setOpen(false)} className="btn btn-gold w-full">
            🙏 Register Now
          </a>
          <p className="mt-4 text-center font-serif text-sm text-gold-pale/70">
            ॥ Sri Lalithambikai Samarpanamastu ॥
          </p>
        </div>
      </aside>
    </>
  );
}
