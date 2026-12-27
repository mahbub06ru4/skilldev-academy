import { domMax, LazyMotion, MotionConfig } from 'motion/react';
import { lazy, Suspense, useCallback, useState } from 'react';
import { FloatingActions } from './components/layout/FloatingActions';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CTASection } from './components/sections/CTASection';
import { CurriculumSection } from './components/sections/CurriculumSection';
import { FAQSection } from './components/sections/FAQSection';
import { HeroSection } from './components/sections/HeroSection';
import { MissionVisionSection } from './components/sections/MissionVisionSection';
import { ProfessionalSection } from './components/sections/ProfessionalSection';
import { ScheduleSection } from './components/sections/ScheduleSection';
import { TeamSection } from './components/sections/TeamSection';
import { WhySkillDevSection } from './components/sections/WhySkillDevSection';
import { Modal } from './components/ui/Modal';
import type { TrackId } from './data/curriculum';
import { BookingContext, type BookingPreset } from './hooks/useBooking';

// The form (with its validation libraries) is only downloaded when first needed.
const BookingForm = lazy(() => import('./components/ui/BookingForm'));

export default function App() {
  const [booking, setBooking] = useState<BookingPreset | null>(null);
  const [track, setTrack] = useState<TrackId>('foundation');
  const openBooking = useCallback((preset: BookingPreset = {}) => setBooking(preset), []);
  const closeBooking = useCallback(() => setBooking(null), []);

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <BookingContext.Provider value={openBooking}>
          <a href="#main" className="sr-only z-50 rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            Skip to content
          </a>
          <div id="top" />
          <Navbar />
          <main id="main" tabIndex={-1}>
            <HeroSection />
            <WhySkillDevSection />
            <CurriculumSection active={track} onChange={setTrack} />
            <ScheduleSection />
            <ProfessionalSection />
            <MissionVisionSection />
            <TeamSection />
            <FAQSection />
            <CTASection />
          </main>
          <div className="pb-20 bg-navy lg:pb-0">
            <Footer onSelectTrack={setTrack} />
          </div>
          <FloatingActions />
          {booking && (
            <Modal title={booking.kind === 'course' ? 'Professional Course Enquiry' : 'Book a Free Trial Class'} description="Your details are sent only through your own WhatsApp." onClose={closeBooking}>
              <Suspense fallback={<p role="status" className="py-16 text-center">Loading form…</p>}>
                <BookingForm preset={booking} onClose={closeBooking} />
              </Suspense>
            </Modal>
          )}
        </BookingContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
