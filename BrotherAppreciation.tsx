import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Laugh, Flame, HeartHandshake, Shield, Heart } from 'lucide-react';
import { AppreciationCard } from '../types';

interface BrotherAppreciationProps {
  cards: AppreciationCard[];
  brotherName: string;
}

export const BrotherAppreciation: React.FC<BrotherAppreciationProps> = ({ cards, brotherName }) => {
  const getIcon = (idx: number) => {
    if (idx === 0) return <Laugh className="w-6 h-6 text-amber-400" />;
    if (idx === 1) return <Flame className="w-6 h-6 text-orange-400" />;
    return <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />;
  };

  return (
    <section id="appreciation" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#04060d] overflow-hidden">
      {/* Background Soft Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>THE ESSENCE OF YOU</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-4">
            WHAT MAKES YOU SPECIAL
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Three sides of the most incredible brother anyone could ever ask for.
          </p>
        </div>

        {/* 3 Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 p-8 shadow-[0_20px_40px_rgba(0,0,0,0.6)] backdrop-blur-sm flex flex-col justify-between"
            >
              {/* Golden Hover Rim Glow */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-b from-amber-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header Icon & Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-amber-500/30 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-amber-400 transition-all duration-300">
                    {getIcon(idx)}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold tracking-wider">
                    {card.badge}
                  </span>
                </div>

                {/* Card Title with Emoji */}
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-amber-300 transition-colors mb-2 flex items-center gap-2">
                  <span>{card.title}</span>
                  <span>{card.emoji}</span>
                </h3>

                {/* Sub-highlight */}
                <p className="text-amber-200/90 text-xs font-semibold uppercase tracking-widest mb-4">
                  {card.highlight}
                </p>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Bottom Decorative flourish */}
              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                <span className="tracking-wider uppercase font-medium">Always {brotherName || 'Bhai'}</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400/60" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
