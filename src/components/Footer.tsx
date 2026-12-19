import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import type { AppPageRoute } from './PricingPage';
import { APP_STORE_URL, FAMIOO_CORE_DESCRIPTION } from '../config/appStore';
import { AppStoreBadge } from './AppStoreBadge';

interface FooterProps {
  onNavigatePage: (page: AppPageRoute) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigatePage,
  onNavigateHomeSection,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigatePage(page);
  };

  return (
    <footer className="bg-white border-t border-[#E5E7EB] pt-16 pb-12 text-[#6B7280]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#E5E7EB]">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => handlePageLinkClick(e, 'home')}
              className="inline-flex items-center gap-2"
            >
              <span className="font-serif-editorial text-2xl font-bold text-[#1A1A2E]">
                Famioo
              </span>
              <span className="w-2 h-2 rounded-full bg-[#6B8F71]"></span>
            </a>
            <p className="text-sm text-[#6B7280] max-w-sm leading-relaxed">
              {FAMIOO_CORE_DESCRIPTION}
            </p>
            <div className="pt-1">
              <AppStoreBadge />
            </div>
            <div className="text-xs text-stone-400">
              © {new Date().getFullYear()} Famioo. All rights reserved. Made with love for families.
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h2 className="font-sans-ui text-xs font-bold uppercase tracking-wider text-[#1A1A2E]">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('features')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('how-it-works')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer text-left"
                >
                  How it works
                </button>
              </li>
              <li>
                <a
                  href="/pricing"
                  onClick={(e) => handlePageLinkClick(e, 'pricing')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => handlePageLinkClick(e, 'faq')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handlePageLinkClick(e, 'blog')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#6B8F71] transition-colors inline-block"
                >
                  Start 7-day free trial
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="space-y-3">
            <h2 className="font-sans-ui text-xs font-bold uppercase tracking-wider text-[#1A1A2E]">
              Legal &amp; Support
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handlePageLinkClick(e, 'privacy')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handlePageLinkClick(e, 'terms')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  onClick={(e) => handlePageLinkClick(e, 'support')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => handlePageLinkClick(e, 'faq')}
                  className="hover:text-[#6B8F71] transition-colors cursor-pointer inline-block"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href="mailto:hello@famioo.app"
                className="text-xs text-[#5A7A61] font-semibold hover:text-[#6B8F71] flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>hello@famioo.app</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span>Private by design · No ads · UK GDPR compliant</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#6B8F71] transition-colors cursor-pointer font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
