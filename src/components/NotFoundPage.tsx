import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { AppPageRoute } from './PricingPage';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onNavigatePage?: (route: AppPageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigateHome,
  onNavigatePage,
}) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (route === 'home') {
      onNavigateHome();
    } else if (onNavigatePage) {
      onNavigatePage(route);
    }
  };

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-36 pb-24 px-6 flex items-center justify-center">
      <div className="max-w-lg w-full bg-[#FCFAF7] border border-[#D8E2D8] rounded-3xl p-8 sm:p-10 text-center shadow-soft">
        <p className="font-extrabold text-[#2D4734] text-sm tracking-wide mb-3">
          Famioo
        </p>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A1A2E] mb-3 leading-tight">
          Page not found
        </h1>
        <p className="text-[#5C574F] text-sm sm:text-base leading-relaxed mb-7">
          We couldn’t find the page you were looking for. Head back to Famioo’s home page or explore Pricing, FAQ, or Support.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Famioo</span>
          </a>
          <a
            href="/pricing"
            onClick={(e) => handleLinkClick(e, 'pricing')}
            className="inline-flex items-center px-4 py-2.5 rounded-full bg-white border border-[#D8E2D8] hover:border-[#6B8F71] text-[#2D4734] text-sm font-semibold transition-colors"
          >
            Pricing
          </a>
          <a
            href="/faq"
            onClick={(e) => handleLinkClick(e, 'faq')}
            className="inline-flex items-center px-4 py-2.5 rounded-full bg-white border border-[#D8E2D8] hover:border-[#6B8F71] text-[#2D4734] text-sm font-semibold transition-colors"
          >
            FAQ
          </a>
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, 'blog')}
            className="inline-flex items-center px-4 py-2.5 rounded-full bg-white border border-[#D8E2D8] hover:border-[#6B8F71] text-[#2D4734] text-sm font-semibold transition-colors"
          >
            Blog
          </a>
          <a
            href="/support"
            onClick={(e) => handleLinkClick(e, 'support')}
            className="inline-flex items-center px-4 py-2.5 rounded-full bg-white border border-[#D8E2D8] hover:border-[#6B8F71] text-[#2D4734] text-sm font-semibold transition-colors"
          >
            Support
          </a>
        </div>
      </div>
    </main>
  );
};
