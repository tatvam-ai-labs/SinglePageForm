/**
 * EventDetails
 * ---------------------------------------------------------------------------
 * A single compact strip directly beneath the hero: one row of practical
 * facts a devotee needs at a glance - date, timings, venue, language, dress
 * code and contact - each just an icon, a label and its value. Wraps to a
 * multi-column grid on narrower screens instead of forcing seven columns
 * into a phone width.
 */
import { eventConfig, telHref } from '@/lib/eventConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

/** Decorative parchment frame in /public - see the note on the section below. */
const EVENT_BACKGROUND = '/backgrounEventImg.png';

interface DetailItem {
  icon: string;
  label: string;
  lines: string[];
  /** Rendered as tappable tel: links instead of plain text. */
  phones?: string[];
}

// "Sunday, 20 September 2026" -> ["20 September 2026", "Sunday"]. Falls back
// to the label as a single line if an organiser removes the comma.
const [EVENT_WEEKDAY, EVENT_DATE_ONLY] = eventConfig.eventDateLabel.split(', ');
const DATE_LINES = EVENT_DATE_ONLY ? [EVENT_DATE_ONLY, EVENT_WEEKDAY] : [eventConfig.eventDateLabel];

const DETAILS: DetailItem[] = [
  { icon: '📅', label: 'Date', lines: DATE_LINES },
  { icon: '🕐', label: 'Reporting Time', lines: [eventConfig.reportingTime] },
  { icon: '🛕', label: 'Parayana Time', lines: [eventConfig.parayanaStartTime] },
  { icon: '📍', label: 'Venue', lines: [eventConfig.venue.name, 'Bengaluru'] },
  { icon: '📖', label: 'Language', lines: ['Hindi / English / Kannada', '(Your Choice)'] },
  { icon: '👗', label: 'Dress Code', lines: ['Traditional', '(Saree / Dhoti)'] },
  { icon: '☎', label: 'Contact', lines: [], phones: [eventConfig.contact.phone1, eventConfig.contact.phone2] },
];

export default function EventDetails() {
  return (
    <section
      id="event-details"
      className="section relative !py-9 sm:!py-10 md:!py-16 lg:!py-24"
      /* The parchment artwork is a frame, not a picture: cream texture, gold
         rules along all four edges, and a corner mandala. `100% 100%` stretches
         it to the section exactly, so those rules stay pinned to the real
         edges whatever the content height. `cover` was wrong here - it scaled
         the image to the section width and cropped the top and bottom rules
         clean off. The flat middle makes the stretch invisible. The cream
         underneath shows if the image is ever slow or missing. */
      style={{
        backgroundColor: 'var(--color-ivory)',
        backgroundImage: `url(${EVENT_BACKGROUND})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="shell relative">
        <SectionHeading title="EVENT DETAILS" />

        <Reveal>
          <div className="relative px-3 py-2 sm:px-6 sm:py-4">
            <div className="grid grid-cols-3 gap-y-8 sm:gap-y-9 md:grid-cols-4 lg:grid-cols-7 lg:gap-x-2 lg:divide-x lg:divide-gold/25">
              {DETAILS.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center gap-3 px-2 text-center ${
                    // 7 items over 3 columns leaves the last one alone in its row;
                    // starting it in the middle column centres it instead of
                    // pinning it to the left. md+ switches to 4/7 columns, where
                    // it lands naturally, so this only matters below md.
                    index === DETAILS.length - 1 ? 'col-start-2 md:col-start-auto' : ''
                  }`}
                >
                  <span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/50 bg-gradient-to-br from-cream to-ivory text-2xl shadow-sm"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-[0.72rem] font-semibold tracking-[0.14em] text-maroon uppercase">
                      {item.label}
                    </h3>

                    {item.lines.map((line) => (
                      <p key={line} className="mt-0.5 font-serif text-[1.08rem] leading-snug text-burgundy">
                        {line}
                      </p>
                    ))}

                    {item.phones?.map((phone) => (
                      <a
                        key={phone}
                        href={telHref(phone)}
                        className="mt-0.5 block font-serif text-[1.02rem] leading-snug text-burgundy underline decoration-gold/50 decoration-1 underline-offset-2 transition-colors hover:text-vermilion hover:decoration-gold"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mx-auto mt-9 max-w-3xl text-center font-serif text-lg italic leading-relaxed text-ink-soft">
            Together let us chant, invoke Her divine grace, and hold a moment of peace and devotion in our hearts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
