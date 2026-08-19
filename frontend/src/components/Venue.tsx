/**
 * Venue
 * ---------------------------------------------------------------------------
 * Address and travel notes on the left, an embedded Google Map on the right.
 * The map iframe is lazy-loaded and needs no Google Cloud API key.
 */
import Image from 'next/image';
import { eventConfig, directionsUrl, mapEmbedUrl } from '@/lib/eventConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { GoldDivider } from './Ornaments';

const TRAVEL = [
  { icon: '📍', label: 'Landmark', value: eventConfig.venue.landmark },
  { icon: '🚗', label: 'Parking', value: eventConfig.venue.parking },
  { icon: '🚇', label: 'Nearest Metro', value: eventConfig.venue.metro },
  { icon: '🚌', label: 'Nearest Bus Stop', value: eventConfig.venue.busStop },
];

export default function Venue() {
  return (
    <section id="venue" className="section bg-sanctum">
      <div className="shell">
        <SectionHeading title="VENUE & LOCATION" />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
          {/* ------------------------- Address ------------------------- */}
          <Reveal>
            <div className="sacred-card gold-frame overflow-hidden">
              {eventConfig.venue.photo && (
                <div className="relative aspect-[16/9] w-full border-b border-gold/30">
                  <Image
                    src={eventConfig.venue.photo}
                    alt={`${eventConfig.venue.name} venue`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-[0.06em] text-burgundy">
                  {eventConfig.venue.name}
                </h3>

                <address className="mt-3 not-italic font-serif text-lg leading-relaxed text-ink">
                  {eventConfig.venue.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1 block text-ink-soft">{eventConfig.venue.city}</span>
                </address>

                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">
                  📍 Get Directions
                </a>

                <GoldDivider className="my-6" />

                <ul className="space-y-3.5">
                  {TRAVEL.map((row) => (
                    <li key={row.label} className="flex items-start gap-3">
                      <span className="text-lg leading-6" aria-hidden="true">
                        {row.icon}
                      </span>
                      <div>
                        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-maroon uppercase">
                          {row.label}
                        </p>
                        <p className="text-[0.95rem] leading-relaxed text-ink">{row.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* --------------------------- Map --------------------------- */}
          <Reveal delay={120}>
            <div className="sacred-card overflow-hidden p-2">
              <iframe
                src={mapEmbedUrl}
                title={`Map showing ${eventConfig.venue.name}, ${eventConfig.venue.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full rounded-xl border-0 sm:h-[26rem] lg:h-[34rem]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
