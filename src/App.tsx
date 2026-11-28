import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CreativeExplorations from './components/CreativeExplorations';
import GameboyShowcase from './components/GameboyShowcase';
import AboutSection from './components/AboutSection';
import QuoteAndBento from './components/QuoteAndBento';
import RideGallery3D from './components/RideGallery3D';
import TestimonialsAndContact from './components/TestimonialsAndContact';
import Footer from './components/Footer';
import { BookCallModal, ResumeModal } from './components/Modals';

export default function App() {
  const [bookCallOpen, setBookCallOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBFBFB] text-[#141414] flex flex-col">
        <Navbar
          onOpenBookCall={() => setBookCallOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onOpenBookCall={() => setBookCallOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />
          <CreativeExplorations />
          <GameboyShowcase />
          <AboutSection />
          <QuoteAndBento />
          <RideGallery3D />
          <TestimonialsAndContact />
        </main>

        <Footer />

        <BookCallModal
          open={bookCallOpen}
          onClose={() => setBookCallOpen(false)}
        />
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
