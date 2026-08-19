import type { Metadata, Viewport } from 'next';
import { Cinzel, Cormorant_Garamond, Inter } from 'next/font/google';
import { eventConfig } from '@/lib/eventConfig';
import './globals.css';

/* ---------------------------------------------------------------------------
   Typography
   Cinzel            - ceremonial headings
   Cormorant Garamond - devotional body copy
   Inter              - form fields and UI text
   next/font self-hosts the files, so there is no render-blocking request to
   Google and no layout shift.
   ------------------------------------------------------------------------- */
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

/* ---------------------------------------------------------------------------
   SEO + WhatsApp / Open Graph preview
   ------------------------------------------------------------------------- */
const description =
  'Register for Sri Lalitha Sahasranama Parayana Mahotsavam in Hyderabad. View event details, venue, timings and participation information.';

export const metadata: Metadata = {
  metadataBase: new URL(eventConfig.siteUrl),
  title: 'Sri Lalitha Sahasranama Parayana Registration | Hyderabad',
  description,
  keywords: [
    'Lalitha Sahasranama',
    'Parayana',
    'Sri Lalitha Sahasranama Parayana Mahotsavam',
    'Hyderabad',
    'RBT Ground',
    'Devotional event registration',
    'Lalitha Sahasranamam chanting',
  ],
  authors: [{ name: eventConfig.organizer }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: eventConfig.siteUrl,
    siteName: `${eventConfig.title} ${eventConfig.titleLine2}`,
    title: 'Sri Lalitha Sahasranama Parayana Mahotsavam | Hyderabad',
    description,
    // src/app/opengraph-image.png is picked up automatically by Next.js as the
    // preview card WhatsApp and Facebook display. Regenerate it with
    // scripts/generate-og.ps1 whenever the date or venue changes.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Lalitha Sahasranama Parayana Mahotsavam | Hyderabad',
    description,
  },
  robots: { index: true, follow: true },
  category: 'events',
};

export const viewport: Viewport = {
  themeColor: '#5B0711',
  width: 'device-width',
  initialScale: 1,
  // Never block pinch-zoom - some devotees will need to enlarge the text.
  maximumScale: 5,
};

/** Structured data so the event can surface as a rich result in search. */
const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: `${eventConfig.title} ${eventConfig.titleLine2}`,
  description,
  startDate: eventConfig.eventDateISO,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: eventConfig.venue.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: eventConfig.venue.addressLines.join(', '),
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
  },
  organizer: { '@type': 'Organization', name: eventConfig.organizer, url: eventConfig.siteUrl },
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${eventConfig.siteUrl}/#registration`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
