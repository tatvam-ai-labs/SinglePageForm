'use client';

/**
 * SuccessModal
 * ---------------------------------------------------------------------------
 * The divine confirmation. A lotus blooms open, the registration id and details
 * are shown, and the devotee can get directions, share the invitation on
 * WhatsApp, or keep a copy of the confirmation slip.
 *
 * The slip is built in the browser from data already on screen - nothing
 * personal is ever placed in a URL or sent to a third party.
 */
import { useEffect, useRef } from 'react';
import { eventConfig, directionsUrl, whatsappShareUrl } from '@/lib/eventConfig';
import { formatEventDate } from '@/lib/validateRegistration';
import type { RegistrationRecord } from '@/lib/types';
import { Lotus, SriChakra, GoldenParticles, Diya } from './Ornaments';

interface SuccessModalProps {
  registration: RegistrationRecord;
  onClose: () => void;
}

export default function SuccessModal({ registration, onClose }: SuccessModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dateLabel = formatEventDate(registration.eventDate, eventConfig.eventDateLabel);

  // Trap the page behind the dialog, focus the close button, honour Esc.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  /** Build a printable confirmation slip and hand it to the browser. */
  function downloadConfirmation() {
    const rows = [
      ['Registration ID', registration.registrationId],
      ['Participant', registration.fullName],
      ['Mobile', `+91 ${registration.mobile}`],
      ['Date', dateLabel],
      ['Reporting Time', eventConfig.reportingTime],
      ['Sitting / Batch', registration.sittingPreference],
      ['Language', registration.language],
      ['Participants', String(registration.participants)],
      ['Venue', `${eventConfig.venue.name}, ${eventConfig.venue.city}`],
    ];

    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${registration.registrationId} - Parayana Registration</title>
<style>
  body{font-family:Georgia,serif;background:#fff9ed;color:#3a1a12;margin:0;padding:32px}
  .slip{max-width:640px;margin:auto;border:2px solid #d4a437;border-radius:18px;padding:32px;background:#fff}
  h1{font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:#5b0711;text-align:center;margin:0 0 4px}
  h2{font-size:14px;color:#7d1018;text-align:center;font-weight:normal;margin:0 0 24px}
  table{width:100%;border-collapse:collapse;font-size:15px}
  td{padding:10px 6px;border-bottom:1px solid #f0e0bb}
  td:first-child{color:#7d1018;text-transform:uppercase;font-size:11px;letter-spacing:.1em;width:42%}
  .om{text-align:center;font-size:28px;color:#d4a437;margin-bottom:8px}
  .foot{margin-top:24px;text-align:center;color:#6b4a3c;font-size:13px;line-height:1.6}
</style></head><body><div class="slip">
<div class="om">&#2384;</div>
<h1>${eventConfig.title} ${eventConfig.titleLine2}</h1>
<h2>Registration Confirmation</h2>
<table>${rows
      .map(([label, value]) => `<tr><td>${label}</td><td><strong>${value}</strong></td></tr>`)
      .join('')}</table>
<p class="foot">Please carry this confirmation to the venue.<br>
May Sri Lalithambika shower Her divine grace upon you and your family.<br><br>
&#2405; Sri Lalithambikai Samarpanamastu &#2405;</p>
</div></body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${registration.registrationId}-parayana-confirmation.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // Give the browser a moment to start the download before revoking.
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-burgundy-deep/85 px-4 py-8 backdrop-blur-sm lightbox-scroll"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-gold/55 bg-temple shadow-sacred-lg">
        <GoldenParticles />
        <SriChakra className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 text-gold/15 animate-spin-slow" />

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="tap-safe absolute right-3 top-3 z-10 grid place-items-center rounded-lg border border-gold/40 px-2.5 text-gold-pale transition-colors hover:border-gold hover:text-gold-bright"
          aria-label="Close confirmation"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative px-6 py-9 text-center sm:px-9">
          {/* Blooming lotus */}
          <div className="relative mx-auto mb-5 h-24 w-24">
            <span className="absolute inset-0 rounded-full bg-gold/25 blur-2xl animate-glow-pulse" aria-hidden="true" />
            <Lotus className="relative h-24 w-24 animate-bloom text-gold-bright" />
          </div>

          <h2 id="success-title" className="heading-sacred text-xl text-gold-leaf sm:text-2xl">
            🙏 Registration Successful 🙏
          </h2>

          <p className="mx-auto mt-4 max-w-sm font-serif text-lg leading-relaxed text-cream/90">
            Your registration for Sri Lalitha Sahasranama Parayana has been received successfully.
          </p>

          <p className="mx-auto mt-3 max-w-sm font-serif text-lg italic leading-relaxed text-gold-pale">
            May Sri Lalithambika shower Her divine grace upon you and your family.
          </p>

          {/* Registration details */}
          <dl className="mt-7 divide-y divide-gold/20 rounded-2xl border border-gold/40 bg-burgundy-deep/50 px-5 py-1 text-left">
            {[
              { term: 'Registration ID', detail: registration.registrationId, highlight: true },
              { term: 'Participant', detail: registration.fullName },
              { term: 'Date', detail: dateLabel },
              { term: 'Venue', detail: `${eventConfig.venue.name}, Hyderabad` },
            ].map((row) => (
              <div key={row.term} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-[0.65rem] font-semibold tracking-[0.16em] text-gold/75 uppercase">
                  {row.term}
                </dt>
                <dd
                  className={`text-right font-serif leading-snug ${
                    row.highlight ? 'text-lg font-semibold tracking-wide text-gold-bright' : 'text-base text-cream'
                  }`}
                >
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>

          {/* Actions */}
          <div className="mt-7 grid gap-2.5">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold w-full"
            >
              📍 Get Directions
            </a>
            <a
              href={whatsappShareUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light w-full"
            >
              💬 Share on WhatsApp
            </a>
            <button type="button" onClick={downloadConfirmation} className="btn btn-outline-light w-full">
              ⬇ Download Registration Confirmation
            </button>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4" aria-hidden="true">
            <Diya className="h-10 w-10" />
            <p className="font-serif text-sm tracking-[0.15em] text-gold-pale/80">
              ॥ Sri Lalithambikai Samarpanamastu ॥
            </p>
            <Diya className="h-10 w-10" />
          </div>
        </div>
      </div>
    </div>
  );
}
