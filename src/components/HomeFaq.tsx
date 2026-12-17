import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOME_FAQS } from '../data/faqData';
import type { AppPageRoute } from './PricingPage';

interface HomeFaqProps {
  onNavigatePage?: (page: AppPageRoute) => void;
}

export const HomeFaq: React.FC<HomeFaqProps> = ({ onNavigatePage }) => {
  const handleFaqLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage('faq');
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        <h2
          id="home-faq-heading"
          className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1A1A2E] tracking-tight mb-4"
        >
          Frequently asked questions
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280]">
          Quick answers for parents about privacy, pricing, the 7-day trial, and iPhone availability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {HOME_FAQS.map((item) => (
          <article
            key={item.question}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-soft"
          >
            <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#1A1A2E] leading-snug mb-2.5">
              {item.question}
            </h3>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
              {item.answer}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 sm:mt-10 text-center">
        <a
          href="/faq"
          onClick={handleFaqLinkClick}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] underline underline-offset-4 transition-colors"
          id="home-see-all-faqs-link"
        >
          <span>See all Famioo FAQs</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
