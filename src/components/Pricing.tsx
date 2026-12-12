import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { APP_STORE_URL } from '../config/appStore';
import { AppStoreBadge } from './AppStoreBadge';
import type { AppPageRoute } from './PricingPage';

interface PricingProps {
  onNavigatePage?: (page: AppPageRoute) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigatePage }) => {
  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(target);
    }
  };

  const plans = [
    {
      id: 'family-plan',
      name: 'Family Plan',
      price: '£5',
      capacity: 'Up to 5 people total (including the organiser)',
      badge: '7-Day Free Trial',
      highlighted: false,
      features: [
        'Up to 5 people total, including the organiser',
        'One organiser pays — invited members subscribe free',
        'Shared family moments, photos & videos',
        'Shared synchronized calendar',
        'Smart tasks & gentle reminders',
        'Monthly curated photo recaps',
        'Family decision polls & private chat',
      ],
    },
    {
      id: 'family-plan-plus',
      name: 'Family Plan Plus',
      price: '£7',
      capacity: 'Up to 8 people total (including the organiser)',
      badge: 'Larger Households',
      highlighted: true,
      features: [
        'Up to 8 people total, including the organiser',
        'One organiser pays — invited members subscribe free',
        'Shared family moments, photos & videos',
        'Shared synchronized calendar',
        'Smart tasks & gentle reminders',
        'Monthly curated photo recaps',
        'Family decision polls & private chat',
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal text-[#1A1A2E] tracking-tight mb-4">
          Simple, honest{' '}
          <span className="italic text-[#1A1A2E] font-normal underline decoration-[#6B8F71]/40 underline-offset-8">
            pricing
          </span>
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280]">
          Because family life is worth making easier.
        </p>
        <p className="text-sm text-[#5A7A61] font-medium mt-3">
          One organiser pays for the whole family — invited family members do not each need to subscribe.
        </p>
      </div>

      {/* Two Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-white rounded-3xl p-8 sm:p-10 shadow-soft relative overflow-hidden flex flex-col justify-between ${
              plan.highlighted
                ? 'border-2 border-[#6B8F71]'
                : 'border border-[#E5E7EB]'
            }`}
          >
            {/* Badge at top right */}
            <div className="absolute top-6 right-6">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xs ${
                  plan.highlighted
                    ? 'bg-[#6B8F71] text-white'
                    : 'bg-[#EBF2EC] text-[#5A7A61] border border-[#6B8F71]/30'
                }`}
              >
                {plan.badge}
              </span>
            </div>

            <div>
              {/* Plan Header */}
              <div className="mb-6 pr-24">
                <h3 className="font-sans-ui text-xs font-bold uppercase tracking-widest text-[#5A7A61]">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#1A1A2E]">
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium text-[#6B7280]">
                    / month
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#1A1A2E] font-medium mt-2">
                  {plan.capacity}
                </p>
              </div>

              {/* Checklist */}
              <div className="space-y-3.5 mb-8 pt-4 border-t border-stone-100">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#EBF2EC] text-[#6B8F71] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span className="text-sm text-[#1A1A2E] font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              {/* Action CTA linking directly to Apple App Store */}
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold transition-all shadow-xs active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-1.5"
                id={`pricing-start-trial-btn-${plan.id}`}
              >
                <span>Start 7-day free trial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* App Store Badge, Territory Note & Internal Links */}
      <div className="max-w-2xl mx-auto mt-10 text-center space-y-4">
        <div className="flex justify-center">
          <AppStoreBadge />
        </div>

        <p className="text-xs text-[#6B7280]">
          Prices may vary by App Store territory. iPhone/iOS only (Waiting for Review on the Apple App Store; Android is not yet available).
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#2D4734]">
          <a
            href="/pricing"
            onClick={(e) => handleInternalLink(e, 'pricing')}
            className="hover:text-[#5A7A61] underline underline-offset-2"
          >
            View full pricing &amp; billing details
          </a>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <a
            href="/faq"
            onClick={(e) => handleInternalLink(e, 'faq')}
            className="hover:text-[#5A7A61] underline underline-offset-2"
          >
            Read the Famioo FAQ
          </a>
        </div>
      </div>
    </section>
  );
};
