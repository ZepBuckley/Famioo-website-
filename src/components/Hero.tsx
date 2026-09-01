import React from 'react';
import { Shield, ArrowRight, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import heroFamilyBg from '../assets/images/hero_family_background_1788271600334.jpg';

interface HeroProps {
  onConnectFamily: () => void;
  onHaveAccount: () => void;
  onExploreScreens: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onConnectFamily,
  onHaveAccount,
  onExploreScreens,
}) => {
  return (
    <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950">
      {/* Warm Photographic Background with Reduced Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroFamilyBg}
          alt="Happy family gathered together in a cozy living room sharing a moment on their phone"
          className="w-full h-full object-cover object-[center_35%] transform scale-100"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Subtle, reduced gradient overlay so the family's faces are warm and clearly visible */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/55" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/60 backdrop-blur-xs border border-white/10 text-stone-200 text-xs font-semibold uppercase tracking-wider mb-6 sm:mb-8 shadow-xs"
        >
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Private. Family. Connected.</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-5 max-w-3xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
        >
          Your family's private{' '}
          <span className="italic font-normal text-[#9dd196] block sm:inline">
            digital home.
          </span>
        </motion.h1>

        {/* Subtitle / Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/95 max-w-2xl font-normal leading-relaxed mb-9 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] px-2"
        >
          Share what's happening, organise everyday life, and keep the moments
          that matter in one beautiful, calm space designed just for your household.
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto mb-8"
        >
          <button
            type="button"
            onClick={onConnectFamily}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white bg-[#6B8F71] hover:bg-[#5A7A61] active:scale-[0.98] transition-all shadow-lg hover:shadow-xl cursor-pointer group"
            id="hero-connect-btn"
          >
            <span>Connect your family</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={onHaveAccount}
            className="w-full sm:w-auto px-5 py-3.5 text-base font-medium text-white hover:text-white/80 transition-colors cursor-pointer drop-shadow-sm"
            id="hero-login-btn"
          >
            I already have an account
          </button>
        </motion.div>

        {/* Trust caption */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-xs border border-white/10 text-xs sm:text-sm text-stone-300 drop-shadow-sm"
        >
          <Lock className="w-3.5 h-3.5 text-[#A2C7A8]" />
          <span>Private by design. Just for your family.</span>
        </motion.div>
      </div>
    </section>
  );
};
