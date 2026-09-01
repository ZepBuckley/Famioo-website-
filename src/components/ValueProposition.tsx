import React from 'react';
import { Pin, Sparkles, Image as ImageIcon, HeartHandshake, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const ValueProposition: React.FC = () => {
  const cards = [
    {
      id: 'scattered-info',
      icon: Pin,
      title: 'Scattered Information',
      description:
        'No more endless scrolling through chat apps to find that one important school date or recipe link.',
      badge: 'Unified Vault',
    },
    {
      id: 'mental-load',
      icon: Sparkles,
      title: 'Mental Load',
      description:
        'Share the cognitive burden of running a household with transparent, shared tasks and schedules.',
      badge: 'Shared Rhythm',
    },
    {
      id: 'lost-memories',
      icon: ImageIcon,
      title: 'Lost Memories',
      description:
        'Keep precious moments safe in a private vault, away from the algorithms and public eye.',
      badge: 'Private Memories',
    },
  ];

  return (
    <section id="about" className="bg-[#FFFFFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-3xl my-8">
      {/* Header text */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal text-[#1A1A2E] tracking-tight mb-5">
          A softer way to stay{' '}
          <span className="italic text-[#1A1A2E] font-normal underline decoration-[#6B8F71]/40 underline-offset-8">
            close.
          </span>
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed max-w-2xl mx-auto">
          Modern family life can be chaotic. Famioo replaces the noise with a
          calm, organized sanctuary.
        </p>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl p-8 sm:p-9 shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-[#E5E7EB] flex flex-col justify-between group"
            >
              <div>
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-[#EBF2EC] text-[#6B8F71] flex items-center justify-center mb-6 group-hover:bg-[#6B8F71] group-hover:text-white transition-colors duration-300">
                  <IconComp className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Card Title */}
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mb-3">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-[#6B7280]">
                <span className="font-medium text-[#6B8F71]">{card.badge}</span>
                <span className="text-[#1A1A2E] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more →
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
