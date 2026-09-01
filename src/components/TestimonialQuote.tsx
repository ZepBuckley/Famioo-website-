import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialQuoteProps {
  repeated?: boolean;
}

export const TestimonialQuote: React.FC<TestimonialQuoteProps> = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative">
      {/* Decorative Quote Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-14 h-14 rounded-full bg-[#6B8F71] text-white flex items-center justify-center shadow-2xs">
          <Quote className="w-7 h-7 rotate-180" />
        </div>
      </div>

      {/* Single Quote text */}
      <blockquote className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1A2E] leading-relaxed max-w-3xl mx-auto">
        "Finally, one place to organise family life, share memories and stay connected — rather than having everything scattered across different apps."
      </blockquote>

      {/* Attribution */}
      <div className="mt-8 flex flex-col items-center">
        <div className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#5A7A61]">
          — FAMIOO FAMILIES
        </div>
      </div>
    </section>
  );
};

