/**
 * Sri Lalitha Sahasranama Parayana Mahotsavam
 * ---------------------------------------------------------------------------
 * Single page, in the order a devotee reads it:
 *
 *   1  Divine opening / hero
 *   2  Event details
 *   3  About the Parayana
 *   4  Event highlights
 *   5  Registration form  (the success experience opens from here)
 *   6  Photo gallery
 *   7  Why participate
 *   8  Venue and map
 *   9  Important instructions
 *  10  Contact and social media
 *  11  Divine footer
 */
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import EventDetails from '@/components/EventDetails';
import About from '@/components/About';
import Highlights from '@/components/Highlights';
import RegistrationForm from '@/components/RegistrationForm';
import Gallery from '@/components/Gallery';
import WhyParticipate from '@/components/WhyParticipate';
import Venue from '@/components/Venue';
import Instructions from '@/components/Instructions';
import ContactSocial from '@/components/ContactSocial';
import SiteFooter from '@/components/SiteFooter';
import FloatingActions from '@/components/FloatingActions';

export default function HomePage() {
  return (
    <>
      {/* Keyboard users can jump straight past the navigation. */}
      <a
        href="#registration"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-burgundy focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to registration
      </a>

      <SiteHeader />

      <main>
        <Hero />
        <EventDetails />
        <About />
        <Highlights />
        <RegistrationForm />
        <Gallery />
        <WhyParticipate />
        <Venue />
        <Instructions />
        <ContactSocial />
      </main>

      <SiteFooter />
      <FloatingActions />
    </>
  );
}
