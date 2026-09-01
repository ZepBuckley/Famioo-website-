import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingProps {
  onStartTrial: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onStartTrial }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [currency, setCurrency] = useState<'GBP' | 'USD' | 'EUR'>('GBP');

  const prices = {
    GBP: { monthly: '£5', annual: '£48', symbol: '£', period: '/ month' },
    USD: { monthly: '$6', annual: '$58', symbol: '$', period: '/ month' },
    EUR: { monthly: '€6', annual: '€58', symbol: '€', period: '/ month' },
  };

  const currentPrice = prices[currency];

  const features = [
    'Unlimited family members',
    'Unlimited moments & photos',
    'Shared synchronized calendar',
    'Smart tasks & gentle reminders',
    'Monthly curated photo recaps',
    'Family decision polls',
    'Private family sanctuary chat',
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal text-[#1A1A2E] tracking-tight mb-4">
          Simple, honest{' '}
          <span className="italic text-[#1A1A2E] font-normal underline decoration-[#6B8F71]/40 underline-offset-8">pricing</span>
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280]">
          Start free with the essentials, upgrade when you're ready.
        </p>

        {/* Currency & Billing Cycle Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <div className="bg-[#6B8F71] p-1 rounded-full flex items-center text-xs font-semibold border border-[#5A7A61]">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-[#1A1A2E] shadow-2xs'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-white text-[#1A1A2E] shadow-2xs'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <span className="text-[#070808]">Annual</span>
              <span className="bg-white text-[#5A7A61] text-[10px] px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1 bg-[#6B8F71] p-1 rounded-full text-xs font-medium text-white border border-[#5A7A61]">
            {(['GBP', 'USD', 'EUR'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  currency === curr
                    ? 'bg-white text-[#1A1A2E] font-bold shadow-2xs'
                    : curr === 'USD'
                    ? 'text-[#060606] hover:text-white'
                    : curr === 'EUR'
                    ? 'text-[#090909] hover:text-white'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {curr === 'GBP' ? '£' : curr === 'USD' ? '$' : '€'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Card */}
      <div className="max-w-lg mx-auto">
        {/* Famioo+ Full Sanctuary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-8 sm:p-10 shadow-soft border-2 border-[#6B8F71] relative overflow-hidden flex flex-col justify-between"
        >
          {/* Badge at top right */}
          <div className="absolute top-6 right-6">
            <span className="bg-[#6B8F71] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xs">
              7-Day Free Trial
            </span>
          </div>

          <div>
            {/* Plan Header */}
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#5A7A61]">
                Family Plan
              </span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#1A1A2E]">
                  {billingCycle === 'monthly' ? currentPrice.monthly : currentPrice.annual}
                </span>
                <span className="text-sm font-medium text-[#6B7280]">
                  {billingCycle === 'monthly' ? '/ month' : '/ year (all inclusive)'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-2">
                One simple plan for every member in your household.
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3.5 mb-8 pt-4 border-t border-stone-100">
              {features.map((feature, idx) => (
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

          <div>
            {/* Action CTA */}
            <button
              type="button"
              onClick={onStartTrial}
              className="w-full py-3.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-sm font-semibold transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              id="pricing-start-trial-btn"
            >
              Start 7-day free trial
            </button>

            <div className="mt-3 text-center text-xs text-[#6B7280] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6B8F71]" />
              <span>Cancel anytime · No surprise fees</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
