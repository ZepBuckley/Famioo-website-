import React from 'react';
import { ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { APP_STORE_URL, FAMIOO_CORE_DESCRIPTION } from '../config/appStore';
import type { AppPageRoute } from './PricingPage';

export interface FaqItem {
  question: string;
  answer: string;
  link?: {
    label: string;
    route: AppPageRoute;
  };
}

export const FAMIOO_FAQS: FaqItem[] = [
  {
    question: 'What is Famioo?',
    answer: FAMIOO_CORE_DESCRIPTION,
  },
  {
    question: 'How much does Famioo cost?',
    answer:
      'Family Plan is £5/month for up to 5 people. Family Plan Plus is £7/month for up to 8 people. Prices may vary by App Store territory.',
    link: { label: 'View full pricing details', route: 'pricing' },
  },
  {
    question: 'Who pays for Famioo?',
    answer:
      'One organiser pays for the whole family. Invited family members do not each need to subscribe.',
    link: { label: 'See Family Plan & Plus', route: 'pricing' },
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. Famioo includes a 7-day free trial that starts in the iPhone app.',
  },
  {
    question: 'Is Famioo available on Android?',
    answer:
      'Not yet. Famioo is launching first on iPhone/iOS. Android is not currently available.',
  },
  {
    question: 'Is Famioo private?',
    answer:
      'Yes. Famioo is private by design, with no ads and no public feed. Only invited family members can access the family space.',
    link: { label: 'Read our Privacy Policy', route: 'privacy' },
  },
  {
    question: 'Is Famioo end-to-end encrypted?',
    answer:
      'Famioo uses secure sign-in, access controls and encrypted connections. Famioo does not claim end-to-end encryption — family content is protected through family membership access rules and encrypted connections and storage.',
  },
  {
    question: 'What can families do in Famioo?',
    answer:
      'Share photo moments, chat, organise plans and tasks, run family polls and replay monthly memories.',
  },
  {
    question: 'How do I cancel Famioo?',
    answer:
      'Cancel in Apple App Store subscription settings. Access continues until the end of the paid period.',
    link: { label: 'Read Terms of Use', route: 'terms' },
  },
  {
    question: 'Is Famioo a social media app?',
    answer:
      'Famioo is a private social app made only for your family, combined with organiser tools for plans, tasks, polls, chat and memories. There is no public feed, no followers and no ads.',
  },
];

interface FaqPageProps {
  onNavigate: (route: AppPageRoute) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-28 pb-20">
      <div className="max-w-[820px] mx-auto px-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#D8E2D8]">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Famioo</span>
          </a>

          <nav aria-label="Related pages" className="flex items-center gap-2 flex-wrap">
            <a
              href="/pricing"
              onClick={(e) => handleLinkClick(e, 'pricing')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="/support"
              onClick={(e) => handleLinkClick(e, 'support')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Support
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Privacy Policy
            </a>
          </nav>
        </div>

        {/* Header (Single H1) */}
        <header className="mb-10">
          <p className="font-extrabold text-[#2D4734] mb-2 flex items-center gap-2 text-sm">
            <HelpCircle className="w-4 h-4" />
            <span>Famioo FAQ</span>
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-[44px] leading-[1.1] font-normal text-[#1A1A2E] mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#5C574F] text-base leading-relaxed">
            Clear answers about Famioo — the private family social and organiser app for iPhone, including pricing, the 7-day free trial, privacy, and Android availability.
          </p>
        </header>

        {/* Visible FAQ List */}
        <section aria-labelledby="faq-list-heading" className="space-y-5 mb-12">
          <h2 id="faq-list-heading" className="sr-only">
            Questions and Answers
          </h2>
          {FAMIOO_FAQS.map((item, idx) => (
            <article
              key={idx}
              className="bg-[#FCFAF7] border border-[#D8E2D8] rounded-2xl p-6"
            >
              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mb-2">
                {item.question}
              </h3>
              <p className="text-[#5C574F] text-sm sm:text-base leading-relaxed">
                {item.answer}
              </p>
              {item.link && (
                <div className="mt-3">
                  <a
                    href={`/${item.link.route}`}
                    onClick={(e) => handleLinkClick(e, item.link!.route)}
                    className="text-xs font-semibold text-[#2D4734] hover:text-[#5A7A61] underline underline-offset-2"
                  >
                    {item.link.label}
                  </a>
                </div>
              )}
            </article>
          ))}
        </section>

        {/* Bottom CTA & Support Link */}
        <section className="bg-[#FCFAF7] border border-[#D8E2D8] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mb-1">
              Still have a question?
            </h2>
            <p className="text-sm text-[#5C574F]">
              Visit{' '}
              <a
                href="/support"
                onClick={(e) => handleLinkClick(e, 'support')}
                className="text-[#2D4734] font-semibold underline"
              >
                Famioo Support
              </a>{' '}
              or email{' '}
              <a
                href="mailto:hello@famioo.app"
                className="text-[#2D4734] font-semibold underline"
              >
                hello@famioo.app
              </a>
              .
            </p>
          </div>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <span>Start 7-day free trial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </section>
      </div>
    </main>
  );
};
