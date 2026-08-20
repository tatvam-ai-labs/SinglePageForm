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

// Filtered rather than always shown: a field the organisers have not filled
// in yet (landmark / metro / bus stop) is an empty string, and an empty row
// with just a label looked like a mistake rather than information withheld.
const TRAVEL = [
  { icon: '📍', label: 'Landmark', value: eventConfig.venue.landmark },
  { icon: '🚗', label: 'Parking', value: eventConfig.venue.parking },
  { icon: '🚇', label: 'Nearest Metro', value: eventConfig.venue.metro },
  { icon: '🚌', label: 'Nearest Bus Stop', value: eventConfig.venue.busStop },
].filter((row) => row.value);

export default function Venue() {
  return (
    <section id="venue" className="section relative overflow-hidden bg-sanctum">
      {/* Wide artwork for laptops/desktops, upright artwork for phones/tablets. */}
      <Image
        src="/venueAndLocationBigScreen.png"
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="hidden object-cover object-center lg:block"
      />
      <Image
        src="/venueAndLocationSmallScreen.png"
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover object-center lg:hidden"
      />
      {/* Light wash so the ivory cards keep their contrast over the artwork. */}
      <div className="absolute inset-0 bg-ivory/70" aria-hidden="true" />

      <div className="shell relative">
        <SectionHeading title="VENUE & LOCATION" />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          {/* ------------------------- Address ------------------------- */}
          <Reveal className="h-full">
            <div className="sacred-card gold-frame flex h-full flex-col overflow-hidden">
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
          <Reveal delay={120} className="h-full">
            {/* No padding here - a p-2 used to leave an ivory ring between the
                gold border and the map, and the fixed height ran taller than
                the address card. h-full now matches whichever card is taller. */}
            <div className="sacred-card h-full overflow-hidden">
              <iframe
                src={mapEmbedUrl}
                title={`Map showing ${eventConfig.venue.name}, ${eventConfig.venue.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full border-0 sm:h-80 lg:h-full"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
