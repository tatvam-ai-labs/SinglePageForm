'use client';

/**
 * FloatingActions
 * ---------------------------------------------------------------------------
 * Two persistent mobile affordances:
 *   - a floating WhatsApp button for questions
 *   - a sticky Register bar that appears once the visitor scrolls past the hero
 *     and hides again while the registration form itself is on screen.
 */
import { useEffect, useState } from 'react';
import { whatsappContactUrl } from '@/lib/eventConfig';

export default function FloatingActions() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const form = document.getElementById('registration');

    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.75;
      // Do not cover the form the visitor is already filling in.
      let onForm = false;
      if (form) {
        const box = form.getBoundingClientRect();
        onForm = box.top < window.innerHeight * 0.9 && box.bottom > 0;
      }
      setShowBar(pastHero && !onForm);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      {/* WhatsApp - lifted above the sticky bar when it is showing */}
      <a
        href={whatsappContactUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with the organisers on WhatsApp"
        className={`fixed right-4 z-[75] grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.6)] ring-2 ring-white/25 transition-all duration-400 hover:scale-105 ${
          showBar ? 'bottom-24 md:bottom-6' : 'bottom-6'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.74 1.2c5.46 0 9.9-4.43 9.9-9.9S17.5 2 12.04 2Zm5.8 14c-.25.7-1.44 1.33-2 1.4-.51.06-1.16.09-1.87-.12a15.6 15.6 0 0 1-1.7-.63c-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.1 0-1.47.77-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.19 0 .43-.07.68.51.25.6.85 2.07.93 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5l-.44.51c-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
        </svg>
      </a>

      {/* Sticky register bar (phones and small tablets only) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-[74] border-t border-gold/35 bg-burgundy-deep/95 px-4 py-3 backdrop-blur-md transition-transform duration-400 md:hidden ${
          showBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <a href="#registration" className="btn btn-gold w-full !min-h-[3rem]" tabIndex={showBar ? 0 : -1}>
          🙏 Register Now
        </a>
      </div>
    </>
  );
}
