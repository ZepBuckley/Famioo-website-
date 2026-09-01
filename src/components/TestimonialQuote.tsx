import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TestimonialQuoteProps {
  repeated?: boolean;
}

export const TestimonialQuote: React.FC<TestimonialQuoteProps> = ({ repeated = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevQuote = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative">
      {/* Decorative Quote Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-14 h-14 rounded-full bg-[#6B8F71] text-white flex items-center justify-center shadow-2xs">
          <Quote className="w-7 h-7 rotate-180" />
        </div>
      </div>

      {/* Animated Quote text */}
      <div className="min-h-[140px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1A2E] leading-relaxed max-w-3xl"
          >
            "{current.quote}"
          </motion.blockquote>
        </AnimatePresence>
      </div>

      {/* Attribution */}
      <div className="mt-8 flex flex-col items-center">
        <div className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#5A7A61]">
          — {current.author}
        </div>
        {current.familyType && (
          <div className="text-xs text-[#6B7280] mt-1">
            {current.familyType}
          </div>
        )}

        {/* Carousel indicator dots / arrows */}
        <div className="flex items-center gap-4 mt-6">
          <button
            type="button"
            onClick={prevQuote}
            className="w-8 h-8 rounded-full border border-[#E5E7EB] hover:border-[#6B8F71] bg-white flex items-center justify-center text-[#1A1A2E] transition-colors shadow-2xs cursor-pointer"
            aria-label="Previous quote"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-6 bg-[#6B8F71]' : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextQuote}
            className="w-8 h-8 rounded-full border border-[#E5E7EB] hover:border-[#6B8F71] bg-white flex items-center justify-center text-[#1A1A2E] transition-colors shadow-2xs cursor-pointer"
            aria-label="Next quote"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
