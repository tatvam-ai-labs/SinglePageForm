/**
 * Instructions
 * ---------------------------------------------------------------------------
 * Practical guidance for the day, with small diya and lotus bullets.
 */
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { Lotus, Diya, SriChakra } from './Ornaments';

const INSTRUCTIONS = [
  'Please reach the venue on time.',
  'Maintain silence during Parayana.',
  'Carry your Lalitha Sahasranama book if instructed by organizers.',
  'Traditional attire is recommended.',
  'Keep mobile phones on silent mode during chanting.',
  'Follow volunteer instructions regarding seating.',
  'Prasadam details will be communicated at the venue.',
  'Children should remain accompanied by parents/guardians.',
];

export default function Instructions() {
  return (
    <section className="section bg-ivory">
      <SriChakra className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 text-gold/[0.07] animate-spin-slower" />

      <div className="shell relative">
        <SectionHeading title="IMPORTANT INSTRUCTIONS" />

        <Reveal className="mx-auto max-w-3xl">
          <div className="sacred-card gold-frame px-5 py-7 sm:px-9 sm:py-9">
            <ul className="space-y-1">
              {INSTRUCTIONS.map((line, index) => (
                <li
                  key={line}
                  className="flex items-start gap-3.5 border-b border-gold/15 py-3.5 last:border-0"
                >
                  <span className="mt-0.5 shrink-0" aria-hidden="true">
                    {index % 2 === 0 ? (
                      <Lotus className="h-4 w-6 text-gold" />
                    ) : (
                      <Diya className="h-5 w-5" />
                    )}
                  </span>
                  <span className="text-[0.98rem] leading-relaxed text-ink">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
