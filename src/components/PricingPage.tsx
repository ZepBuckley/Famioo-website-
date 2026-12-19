import React from 'react';
import { ArrowLeft, ArrowRight, Check, HelpCircle, Smartphone, ShieldCheck } from 'lucide-react';
import { APP_STORE_URL, FAMIOO_CORE_DESCRIPTION } from '../config/appStore';
import { AppStoreBadge } from './AppStoreBadge';

export type AppPageRoute =
  | 'home'
  | 'pricing'
  | 'faq'
  | 'blog'
  | 'blog-organise-family-life'
  | 'blog-vs-whatsapp'
  | 'blog-chores-by-age'
  | 'privacy'
  | 'terms'
  | 'support';

interface PricingPageProps {
  onNavigate: (route: AppPageRoute) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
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

  const plans = [
    {
      id: 'family-plan',
      name: 'Family Plan',
      price: '£5',
      capacity: 'Up to 5 people total, including the organiser.',
      badge: '7-Day Free Trial',
      highlighted: false,
      features: [
        'Up to 5 people total including the organiser',
        'One organiser pays for the whole family',
        'Invited family members do not each need to subscribe',
        'Private family photos, moments & Monthly Recap',
        'Shared plans, calendar & shared family tasks',
        'Family polls and chat in one private place',
      ],
    },
    {
      id: 'family-plan-plus',
      name: 'Family Plan Plus',
      price: '£7',
      capacity: 'Up to 8 people total, including the organiser.',
      badge: 'Larger Households',
      highlighted: true,
      features: [
        'Up to 8 people total including the organiser',
        'One organiser pays for the whole family',
        'Invited family members do not each need to subscribe',
        'Private family photos, moments & Monthly Recap',
        'Shared plans, calendar & shared family tasks',
        'Family polls and chat in one private place',
      ],
    },
  ];

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#D8E2D8]">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Famioo</span>
          </a>

          <nav aria-label="Related pages" className="flex items-center gap-3 text-xs font-semibold">
            <a
              href="/faq"
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="px-3.5 py-1.5 rounded-full bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Read FAQ
            </a>
            <a
              href="/support"
              onClick={(e) => handleLinkClick(e, 'support')}
              className="px-3.5 py-1.5 rounded-full bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Support
            </a>
          </nav>
        </div>

        {/* Page Header (Single H1) */}
        <header className="text-center max-w-3xl mx-auto mb-12">
          <p className="font-extrabold text-[#2D4734] text-sm tracking-wide mb-3">
            Famioo Pricing
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-[#1A1A2E] leading-[1.12] mb-5">
            Family Plan &amp; Family Plan Plus
          </h1>
          <p className="text-base sm:text-lg text-[#5C574F] leading-relaxed">
            {FAMIOO_CORE_DESCRIPTION}
          </p>
        </header>

        {/* Two Plan Cards */}
        <section aria-labelledby="plans-heading" className="mb-12">
          <h2 id="plans-heading" className="sr-only">
            Famioo Subscription Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-[#FCFAF7] rounded-3xl p-8 sm:p-10 shadow-soft relative overflow-hidden flex flex-col justify-between ${
                  plan.highlighted
                    ? 'border-2 border-[#6B8F71]'
                    : 'border border-[#D8E2D8]'
                }`}
              >
                <div className="absolute top-6 right-6">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${
                      plan.highlighted
                        ? 'bg-[#6B8F71] text-white'
                        : 'bg-[#EBF2EC] text-[#2D4734] border border-[#6B8F71]/30'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <div>
                  <div className="mb-6 pr-24">
                    <h3 className="font-sans-ui text-xs font-bold uppercase tracking-widest text-[#2D4734]">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#1A1A2E]">
                        {plan.price}
                      </span>
                      <span className="text-sm font-medium text-[#5C574F]">
                        / month
                      </span>
                    </div>
                    <p className="text-sm text-[#1A1A2E] font-medium mt-2">
                      {plan.capacity}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8 pt-4 border-t border-[#E5E1D8]">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#EBF2EC] text-[#2D4734] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <span className="text-sm text-[#1A1A2E]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center">
                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold transition-all shadow-xs active:scale-[0.98] inline-flex items-center justify-center gap-1.5"
                    id={`pricing-page-cta-${plan.id}`}
                  >
                    <span>Start 7-day free trial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Billing, Trial & Availability Facts */}
        <section
          aria-labelledby="billing-details-heading"
          className="max-w-3xl mx-auto bg-[#FCFAF7] border border-[#D8E2D8] rounded-3xl p-7 sm:p-9 space-y-5"
        >
          <h2
            id="billing-details-heading"
            className="font-serif-editorial text-2xl font-bold text-[#1A1A2E]"
          >
            How Famioo subscriptions work
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-[#5C574F] leading-relaxed">
            <p className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#2D4734] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#1A1A2E]">One organiser pays for the whole family.</strong>{' '}
                Invited family members do not each need to subscribe.
              </span>
            </p>
            <p>
              <strong className="text-[#1A1A2E]">7-day free trial starts in the iPhone app.</strong>{' '}
              Subscription auto-renews unless cancelled in App Store settings. Prices may vary by App Store territory.
            </p>
            <p className="flex items-start gap-2.5">
              <Smartphone className="w-5 h-5 text-[#2D4734] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#1A1A2E]">Platform availability:</strong>{' '}
                Famioo is launching first on iPhone/iOS via the Apple App Store (currently Waiting for Review prior to manual release). Android is not yet available.
              </span>
            </p>
          </div>

          <div className="pt-4 border-t border-[#E5E1D8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <AppStoreBadge />

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-[#2D4734]">
              <a
                href="/faq"
                onClick={(e) => handleLinkClick(e, 'faq')}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Read the Famioo FAQ</span>
              </a>
              <a
                href="/terms"
                onClick={(e) => handleLinkClick(e, 'terms')}
                className="hover:underline"
              >
                Terms of Use
              </a>
              <a
                href="/privacy"
                onClick={(e) => handleLinkClick(e, 'privacy')}
                className="hover:underline"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
