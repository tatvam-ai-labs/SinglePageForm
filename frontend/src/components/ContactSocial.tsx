/**
 * ContactSocial
 * ---------------------------------------------------------------------------
 * Tap-to-call, WhatsApp and email actions, followed by the social circles.
 * Every external link opens in a new tab with rel="noopener".
 */
import { eventConfig, telHref, whatsappContactUrl } from '@/lib/eventConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { Diya, TempleBorder, GoldenParticles } from './Ornaments';

const SOCIALS = [
  {
    name: 'WhatsApp',
    href: eventConfig.social.whatsapp,
    path: 'M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.74 1.2c5.46 0 9.9-4.43 9.9-9.9S17.5 2 12.04 2Zm5.8 14c-.25.7-1.44 1.33-2 1.4-.51.06-1.16.09-1.87-.12a15.6 15.6 0 0 1-1.7-.63c-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.1 0-1.47.77-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.19 0 .43-.07.68.51.25.6.85 2.07.93 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5l-.44.51c-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z',
  },
  {
    name: 'Facebook',
    href: eventConfig.social.facebook,
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z',
  },
  {
    name: 'Instagram',
    href: eventConfig.social.instagram,
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.9 3.9 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.9 3.9 0 0 1-1.38-.9 3.9 3.9 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z',
  },
  {
    name: 'YouTube',
    href: eventConfig.social.youtube,
    path: 'M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z',
  },
];

export default function ContactSocial() {
  return (
    <section id="contact" className="section relative bg-temple !py-0">
      <TempleBorder className="opacity-70" />
      <GoldenParticles className="opacity-60" />
      <div className="absolute inset-0 bg-kolam opacity-40" aria-hidden="true" />

      <div className="shell relative py-16 md:py-24">
        <SectionHeading
          title="CONTACT US"
          tone="dark"
          subtitle="For registration or event-related queries, please contact:"
        />

        <Reveal className="mx-auto max-w-2xl">
          <div className="sacred-card-dark gold-frame p-6 sm:p-8">
            <ul className="space-y-3">
              {[
                { icon: '☎', label: eventConfig.contact.phone1, href: telHref(eventConfig.contact.phone1) },
                { icon: '☎', label: eventConfig.contact.phone2, href: telHref(eventConfig.contact.phone2) },
                { icon: '✉', label: eventConfig.contact.email, href: `mailto:${eventConfig.contact.email}` },
              ].map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    className="flex items-center gap-3.5 rounded-xl border border-gold/25 bg-burgundy-deep/40 px-4 py-3.5 transition-all duration-300 hover:border-gold/70 hover:bg-burgundy-deep/70"
                  >
                    <span className="text-xl text-gold" aria-hidden="true">
                      {row.icon}
                    </span>
                    <span className="break-all font-serif text-lg text-cream">{row.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              <a href={telHref(eventConfig.contact.phone1)} className="btn btn-gold w-full !text-[0.7rem]">
                📞 Call
              </a>
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light w-full !text-[0.7rem]"
              >
                💬 WhatsApp
              </a>
              <a href={`mailto:${eventConfig.contact.email}`} className="btn btn-outline-light w-full !text-[0.7rem]">
                ✉ Email
              </a>
            </div>
          </div>
        </Reveal>

        {/* ----------------------------- Follow us ----------------------------- */}
        <Reveal className="mt-14 text-center" delay={120}>
          <h3 className="heading-sacred text-lg text-gold-leaf sm:text-xl">FOLLOW US</h3>
          <div className="mt-6 flex items-center justify-center gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="grid h-13 w-13 place-items-center rounded-full border border-gold/45 bg-burgundy-deep/50 p-3.5 text-gold-pale transition-all duration-300 hover:-translate-y-1 hover:border-gold-bright hover:text-gold-bright hover:shadow-[0_0_22px_-6px_rgba(242,199,92,0.8)]"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12 flex justify-center gap-8" delay={200}>
          <Diya className="h-12 w-12" />
          <Diya className="h-12 w-12" />
          <Diya className="h-12 w-12" />
        </Reveal>
      </div>

      <TempleBorder flip className="opacity-70" />
    </section>
  );
}
