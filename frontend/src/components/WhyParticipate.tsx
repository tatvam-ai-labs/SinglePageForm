/**
 * WhyParticipate
 * ---------------------------------------------------------------------------
 * Five devotional reasons to join, phrased as an invitation - no promises of
 * health, wealth or supernatural outcomes.
 */
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { Lotus } from './Ornaments';

const REASONS = [
  {
    title: 'Experience Collective Devotion',
    text: 'Hundreds of voices chanting the thousand names as one.',
  },
  {
    title: 'Strengthen Faith and Spiritual Practice',
    text: 'A day set aside for sadhana in the company of devotees.',
  },
  {
    title: 'Experience a Peaceful Sacred Atmosphere',
    text: 'Lamps, flowers and the steady rhythm of the Sahasranamam.',
  },
  {
    title: 'Join Fellow Devotees in Parayana',
    text: 'Chant together at a pace that welcomes first-time participants.',
  },
  { title: 'Receive Prasadam', text: 'Maha prasadam is offered to everyone who attends.' },
];

export default function WhyParticipate() {
  return (
    <section className="section bg-sanctum">
      <div className="shell">
        <SectionHeading title="WHY PARTICIPATE?" />

        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
          {REASONS.map((reason, index) => (
            <Reveal
              key={reason.title}
              delay={index * 80}
              className={index === REASONS.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:max-w-md' : ''}
            >
              <article className="sacred-card flex h-full items-start gap-4 p-5 sm:p-6">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/45 bg-gradient-to-br from-cream to-ivory shadow-sm"
                  aria-hidden="true"
                >
                  <Lotus className="h-5 w-8 text-maroon" />
                </span>
                <div>
                  <h3 className="font-display text-[0.95rem] font-semibold leading-snug tracking-[0.05em] text-burgundy">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-soft">{reason.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
