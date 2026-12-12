import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Link2, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Start on iPhone',
      description:
        'Famioo is launching first on iPhone/iOS via the Apple App Store (currently Waiting for Review). Create your account in the app and start a 7-day free trial.',
      icon: Smartphone,
    },
    {
      number: '2',
      title: 'Invite the family',
      description:
        'Share an invite code with your partner, older kids, or grandparents — up to 5 people on Family Plan, or up to 8 on Family Plan Plus.',
      icon: Link2,
    },
    {
      number: '3',
      title: 'Share & organise',
      description:
        "Start posting moments, adding to the calendar, and organizing your family's rhythm.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal text-[#1A1A2E] tracking-tight mb-4">
          Getting started is simple
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280]">
          Famioo accounts are created and accessed in the iPhone app only. Android is not yet available.
        </p>
      </div>

      {/* 3 Step Stepper */}
      <div className="relative">
        {/* Connecting Horizontal Line on Desktop */}
        <div className="hidden md:block absolute top-10 left-[18%] right-[18%] h-[2px] bg-[#E5E7EB] z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-8 relative z-10">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              {/* Number Circle Badge */}
              <div className="w-20 h-20 rounded-full bg-white border-2 border-[#6B8F71]/30 shadow-soft flex items-center justify-center mb-6 group hover:border-[#6B8F71] transition-colors relative">
                <span className="font-serif-editorial text-3xl font-bold text-[#6B8F71]">
                  {step.number}
                </span>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#EBF2EC] text-[#5A7A61] border border-[#6B8F71]/30 flex items-center justify-center text-xs shadow-2xs">
                  <step.icon className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#1A1A2E] mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
