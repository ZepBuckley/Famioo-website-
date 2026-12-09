/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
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
import { LegalSupportPage, type LegalSupportRoute } from './components/LegalSupportPage';

type AppRoute = 'home' | LegalSupportRoute;

function getRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '').replace(/\.html$/, '');
  if (clean === '/privacy') return 'privacy';
  if (clean === '/terms') return 'terms';
  if (clean === '/support') return 'support';
  return 'home';
}

const ROUTE_META: Record<AppRoute, { title: string; description: string }> = {
  home: {
    title: 'Famioo - Family Sanctuary',
    description:
      "Your family's private digital home to organise everyday life, share memories, and stay connected in one calm space.",
  },
  privacy: {
    title: 'Privacy Policy | Famioo',
    description:
      'How Famioo, the private family organiser app, collects, uses and protects family photos, plans, tasks and chat.',
  },
  terms: {
    title: 'Terms of Use | Famioo',
    description:
      'Terms for Famioo, the private family organiser app for photos, shared calendar, tasks, polls and family chat.',
  },
  support: {
    title: 'Support | Famioo',
    description:
      'Get help with Famioo, the private family organiser app for photos, shared calendar, tasks, polls and family chat.',
  },
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );

  // Modal states
  const [interactiveModalOpen, setInteractiveModalOpen] = useState(false);
  const [selectedScreenTab, setSelectedScreenTab] = useState<string>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[activeRoute];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [activeRoute]);

  const navigateToRoute = useCallback((route: AppRoute, sectionId?: string) => {
    const targetPath = route === 'home' ? (sectionId ? `/#${sectionId}` : '/') : `/${route}`;
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveRoute(route);

    if (route === 'home' && sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const scrollToSectionOrHome = useCallback(
    (sectionId: string) => {
      if (activeRoute !== 'home') {
        navigateToRoute('home', sectionId);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeRoute, navigateToRoute]
  );

  const scrollToWaitlist = () => scrollToSectionOrHome('waitlist');
  const scrollToScreens = () => scrollToSectionOrHome('screens');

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
        isSubpage={activeRoute !== 'home'}
        activeRoute={activeRoute}
        onNavigateHome={(sectionId) => navigateToRoute('home', sectionId)}
        onNavigatePage={(page) => navigateToRoute(page)}
      />

      {activeRoute === 'home' ? (
        /* Main Content Sections matching exact visual design */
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
      ) : (
        <LegalSupportPage
          page={activeRoute}
          onNavigate={(route) => navigateToRoute(route)}
        />
      )}

      {/* Global Footer */}
      <Footer
        onNavigatePage={(page) => navigateToRoute(page)}
        onNavigateHomeSection={scrollToSectionOrHome}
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
        onOpenFullPage={(page) => navigateToRoute(page)}
      />
    </div>
  );
}
