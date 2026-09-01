/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProposition } from './components/ValueProposition';
import { ScreensShowcase } from './components/ScreensShowcase';
import { TestimonialQuote } from './components/TestimonialQuote';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { WaitlistBanner } from './components/WaitlistBanner';
import { Footer } from './components/Footer';
import { InteractiveAppModal } from './components/InteractiveAppModal';
import { AuthModal } from './components/AuthModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  // Modal states
  const [interactiveModalOpen, setInteractiveModalOpen] = useState(false);
  const [selectedScreenTab, setSelectedScreenTab] = useState<string>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToScreens = () => {
    const el = document.getElementById('screens');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenLiveSimulator = (screenId: string = 'home') => {
    setSelectedScreenTab(screenId);
    setInteractiveModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans-clean selection:bg-slate-900 selection:text-white">
      {/* Fixed Navigation Header */}
      <Navbar
        onJoinWaitlist={scrollToWaitlist}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenInteractiveDemo={() => handleOpenLiveSimulator('home')}
      />

      {/* Main Content Sections matching exact visual design */}
      <main className="flex-1 bg-[#FAFAF8]">
        {/* Hero Section */}
        <Hero
          onConnectFamily={scrollToWaitlist}
          onHaveAccount={() => setAuthModalOpen(true)}
          onExploreScreens={scrollToScreens}
        />

        {/* Section 1: Value Proposition (3 pillars) */}
        <ValueProposition />

        {/* Section 2: Flagship Interactive Phone Showcase Carousel */}
        <ScreensShowcase
          onOpenLiveSimulator={handleOpenLiveSimulator}
        />

        {/* Section 3: Editorial Testimonial Quote */}
        <TestimonialQuote />

        {/* Section 4: How it Works (3 simple steps) */}
        <HowItWorks />

        {/* Section 5: Transparent Family Pricing */}
        <Pricing
          onStartTrial={scrollToWaitlist}
        />

        {/* Section 6: Join Us Early Waitlist Form with VIP invite card */}
        <WaitlistBanner />
      </main>

      {/* Global Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Full Live Interactive App Simulator Modal */}
      <InteractiveAppModal
        isOpen={interactiveModalOpen}
        initialTab={selectedScreenTab}
        onClose={() => setInteractiveModalOpen(false)}
        onJoinWaitlist={() => {
          setInteractiveModalOpen(false);
          scrollToWaitlist();
        }}
      />

      {/* Authentication / Family Invite Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => handleOpenLiveSimulator('home')}
      />

      {/* Legal & Contact Modals */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}

