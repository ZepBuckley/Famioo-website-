import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';
import { APP_STORE_URL } from '../config/appStore';
import { AppStoreBadge } from './AppStoreBadge';

export const DownloadBanner: React.FC = () => {
  return (
    <section
      id="download"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="relative rounded-3xl bg-[#6B8F71] border border-solid border-[#5A7A61] p-8 sm:p-14 md:p-16 text-white overflow-hidden shadow-soft-lg">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#5A7A61]/40 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Heading */}
          <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight mb-4 text-white">
            Bring your family{' '}
            <span className="italic text-white font-normal underline decoration-white/40 underline-offset-8">
              together
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/90 font-normal leading-relaxed max-w-2xl mx-auto mb-9 text-balance">
            Start a 7-day free trial in the Famioo iPhone app, invite the people you love, and share private family photos, plans, tasks, polls and chat in one place. Launching first on iPhone/iOS (Waiting for Review on the App Store; Android not yet available).
          </p>

          {/* Primary CTA & Official App Store Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#1A1A2E] hover:bg-[#2A2A3E] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all shadow-md whitespace-nowrap"
              id="banner-start-trial-btn"
            >
              <span>Start 7-day free trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <AppStoreBadge />
          </div>

          <p className="text-xs text-white/80 mt-6 flex items-center justify-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-white shrink-0" />
            <span>Private by design. Just for your family.</span>
          </p>
        </div>
      </div>
    </section>
  );
};
