/**
 * ---------------------------------------------------------------------------
 *  EVENT CONFIGURATION  -  edit this file to update the whole website.
 * ---------------------------------------------------------------------------
 *  Every placeholder the organisers need to fill in lives here: dates, timings,
 *  phone numbers, address, map link, social handles and gallery photographs.
 *  Nothing else in the codebase hard-codes this information.
 *
 *  Dropdown options (batches / languages / attendance) are ALSO served by the
 *  API at GET /api/event-config. The form prefers the API values when they are
 *  available, so an organiser can change them without redeploying the site.
 *  The values below are the offline fallback.
 * ---------------------------------------------------------------------------
 */

export const eventConfig = {
  /* ----------------------------- Identity ------------------------------- */
  title: 'Sri Lalitha Sahasranama',
  titleLine2: 'Parayana Mahotsavam',
  shortTitle: 'Sri Lalitha Parayana',
  tagline: "Let's chant. Let's unite. Let's receive Her infinite blessings.",
  organizer: 'Sri Lalitha Parayana Seva Samithi', // TODO: organiser / trust name

  /* ------------------------------ Schedule ------------------------------ */
  // ISO date - must match EVENT_DATE in backend/.env
  eventDateISO: '2026-09-20',
  eventDateLabel: 'Sunday, 20 September 2026', // TODO: [EVENT DATE]
  eventTimeLabel: '8:00 AM - 1:00 PM', // TODO: [EVENT TIME]
  reportingTime: '7:30 AM', // TODO: [REPORTING TIME]
  parayanaStartTime: '8:30 AM', // TODO: [PARAYANA START TIME]

  /* ------------------------------- Venue -------------------------------- */
  venue: {
    name: 'RBI Layout, J.P. Nagar', // TODO: [VENUE / HALL NAME]
    addressLines: [
      'VHQJ+J96, 9th Cross Rd, 2nd Stage',
      'RBI Layout, JP Nagar 7th Phase, J. P. Nagar',
      'Bengaluru, Karnataka 560078',
    ],
    city: 'Bengaluru, Karnataka',
    landmark: '', // TODO: [LANDMARK]
    parking: 'Free parking available inside the grounds', // TODO: [DETAILS]
    metro: '', // TODO: [NEAREST METRO STATION]
    busStop: '', // TODO: [NEAREST BUS STOP]
    // Used for the "Get Directions" buttons and the embedded map.
    mapQuery:
      'VHQJ+J96, 9th Cross Rd, 2nd Stage, RBI Layout, JP Nagar 7th Phase, J. P. Nagar, Bengaluru, Karnataka 560078',
    // Optional venue photograph placed in /public (e.g. '/venue.jpg').
    photo: '',
  },

  /* ------------------------------ Contact ------------------------------- */
  contact: {
    phone1: '+91 98765 43210', // TODO: [PHONE NUMBER 1]
    phone2: '+91 91234 56789', // TODO: [PHONE NUMBER 2]
    email: 'seva@lalithaparayana.org', // TODO: [EMAIL ADDRESS]
    whatsapp: '919876543210', // digits only, with country code
  },

  social: {
    whatsapp: 'https://chat.whatsapp.com/', // TODO: group invite link
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
  },

  /* --------------------------- Form settings ---------------------------- */
  // Fallbacks - overridden by GET /api/event-config when the API is reachable.
  sittingOptions: ['Batch 1', 'Batch 2', 'Batch 3', 'No Preference'],
  languageOptions: ['Hindi', 'English', 'Kannada'],
  attendanceOptions: ['Yes, I will attend', 'Not Sure', 'Unable to Attend'],
  minParticipants: 1,
  maxParticipants: 20,
  // Voter ID / ID proof is mandatory for venue entry verification; the form
  // explains why the information is being collected.
  idProofRequired: true,

  /**
   * Optional hero painting/photograph of the Goddess. Drop the file in /public
   * and set the path here (e.g. '/lalitha.jpg'). Leave empty to use the built-in
   * gold line-art illustration.
   */
  heroImage: '/backgroungImgHero.png',

  /* ------------------------------ Gallery ------------------------------- */
  /**
   * Drop real photographs into /public/gallery and set `src` below.
   * Any entry left without a `src` renders a hand-drawn devotional SVG panel,
   * so the gallery always looks complete even before the photos arrive.
   */
  gallery: [
    { id: 1, caption: 'Sri Lalitha Mahatripurasundari', art: 'devi', src: '/gallary1.png' },
    { id: 2, caption: 'Deepa Aradhana', art: 'lamps', src: '/gallary2.png' },
    { id: 3, caption: 'Group Parayana', art: 'parayana', src: '/gallary3.png' },
    { id: 4, caption: 'Sri Chakra Archana', art: 'srichakra', src: '/gallary4.png' },
    { id: 5, caption: 'Pushpa Alankaram', art: 'flowers', src: '/gallary5.png' },
    { id: 6, caption: 'Temple Mandapam', art: 'temple', src: '/gallary6.png' },
    { id: 7, caption: 'Kumkuma Archana', art: 'kumkuma', src: '/gallary7.png' },
    { id: 8, caption: 'Maha Prasadam Seva', art: 'prasadam', src: '/gallary8.png' },
  ],
  // Optional external album (Google Photos / Drive). Leave empty to hide.
  morePhotosUrl: '',

  /* -------------------------------- SEO --------------------------------- */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

export type EventConfig = typeof eventConfig;
export type GalleryItem = (typeof eventConfig.gallery)[number];

/** Google Maps directions deep link (opens the app on mobile). */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  eventConfig.venue.mapQuery,
)}`;

/** Keyless embedded map - no Google Cloud API key required. */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  eventConfig.venue.mapQuery,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

/** tel: helper that strips the spaces from the display numbers. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

/** The share text that goes out on WhatsApp after a successful registration. */
export function buildWhatsAppShareText(): string {
  return [
    `🙏 ${eventConfig.title} ${eventConfig.titleLine2}`,
    '',
    'I have registered for the sacred Sri Lalitha Sahasranama Parayana.',
    '',
    `📅 Date: ${eventConfig.eventDateLabel}`,
    `🕐 Time: ${eventConfig.eventTimeLabel}`,
    `📍 Venue: ${eventConfig.venue.name}, Bengaluru`,
    '',
    'Join us for this divine gathering.',
    eventConfig.siteUrl,
  ].join('\n');
}

export const whatsappShareUrl = () =>
  `https://wa.me/?text=${encodeURIComponent(buildWhatsAppShareText())}`;

/** Floating "chat with the organisers" button. */
export const whatsappContactUrl = `https://wa.me/${eventConfig.contact.whatsapp}?text=${encodeURIComponent(
  'Namaste 🙏 I would like to know more about the Sri Lalitha Sahasranama Parayana Mahotsavam.',
)}`;
