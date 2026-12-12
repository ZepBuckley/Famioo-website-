import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Smartphone, Eye } from 'lucide-react';
import { AppPhoneMockup } from './AppPhoneMockup';
import { APP_SCREENS_METADATA } from '../data/mockData';

interface ScreensShowcaseProps {
  onOpenLiveSimulator: (screenId: string) => void;
}

export const ScreensShowcase: React.FC<ScreensShowcaseProps> = ({
  onOpenLiveSimulator,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const screens: Array<'welcome' | 'home' | 'calendar' | 'chat' | 'profile'> = [
    'welcome',
    'home',
    'calendar',
    'chat',
    'profile',
  ];

  return (
    <section id="screens" className="bg-[#FAFAF8] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header with Title, Subtitle, and Carousel Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#92bf9a] text-[#1A1A2E] border border-[#6B8F71]/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Smartphone className="w-3.5 h-3.5 text-[#1A1A2E]" />
            <span>Interactive Sanctuary Views</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal text-[#1A1A2E] tracking-tight mb-3">
            Everything you need in one{' '}
            <span className="italic text-[#1A1A2E] font-normal underline decoration-[#6B8F71]/40 underline-offset-8">calm space</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280]">
            A private family social app and family organiser app for iPhone — built for private family photos, shared plans, shared family tasks, family polls and chat.
          </p>
        </div>

        {/* Carousel Arrow Controls & Interactive Launch Button */}
        <div className="flex items-center gap-3 self-start md:self-end">
          <button
            type="button"
            onClick={() => onOpenLiveSimulator('home')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#6B8F71]/40 text-[#5A7A61] bg-[#EBF2EC]/50 hover:bg-[#6B8F71] hover:text-white hover:border-[#6B8F71] transition-colors text-xs font-semibold cursor-pointer shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Interactive App Sandbox</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-[#E5E7EB] bg-white hover:bg-stone-50 hover:border-stone-300 flex items-center justify-center text-[#1A1A2E] transition-colors cursor-pointer shadow-2xs"
              aria-label="Scroll screens left"
              id="screens-scroll-left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full bg-[#6B8F71] text-white hover:bg-[#5A7A61] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Scroll screens right"
              id="screens-scroll-right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Screens Track */}
      <div
        ref={scrollContainerRef}
        className="flex items-start gap-6 sm:gap-8 overflow-x-auto pb-8 pt-2 px-1 no-scrollbar snap-x snap-mandatory scroll-smooth"
      >
        {screens.map((screenKey, index) => {
          const meta = APP_SCREENS_METADATA[index];
          return (
            <div
              key={screenKey}
              className="flex-shrink-0 flex flex-col items-center snap-center w-[290px] sm:w-[325px] group"
            >
              {/* Phone Mockup Frame (decorative preview; semantic description is below) */}
              <div className="relative" aria-hidden="true">
                <AppPhoneMockup
                  screenType={screenKey}
                  onOpenLiveSimulator={onOpenLiveSimulator}
                />

                {/* Hover overlay hint */}
                <div
                  onClick={() => onOpenLiveSimulator(screenKey)}
                  className="absolute inset-0 rounded-[42px] bg-stone-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 text-white pointer-events-auto cursor-pointer p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#6B8F71] text-white flex items-center justify-center shadow-lg border border-white/20">
                    <Eye className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Click to Test Drive
                  </span>
                  <span className="text-[11px] text-white/80 max-w-[200px]">
                    Tap tasks, vote polls & explore live
                  </span>
                </div>
              </div>

              {/* Caption & Metadata Below Each Screen */}
              <div className="mt-6 text-center max-w-[260px]">
                <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#1A1A2E] mb-1">
                  {meta.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                  {meta.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile prompt */}
      <div className="mt-4 text-center sm:hidden text-xs text-slate-400 flex items-center justify-center gap-1.5">
        <span>← Swipe across to preview all screens →</span>
      </div>
    </section>
  );
};
