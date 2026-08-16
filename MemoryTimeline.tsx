import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Milestone, Calendar, Heart } from 'lucide-react';
import { TimelineEvent } from '../types';

interface MemoryTimelineProps {
  timeline: TimelineEvent[];
  brotherName: string;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({ timeline, brotherName }) => {
  return (
    <section id="timeline" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#04060d] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Milestone className="w-3.5 h-3.5 text-amber-400" />
            <span>JOURNEY OF A LIFETIME</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-4">
            FROM THEN TO NOW
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Looking back on the milestones, laughter, and unbreakable brotherly bond we share.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Central Vertical Golden Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-amber-400 via-amber-500/60 to-amber-700/20" />

          {/* Timeline Nodes */}
          <div className="space-y-12 sm:space-y-16">
            {timeline.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={event.id || idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Center Milestone Node Orb */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 md:top-auto w-8 h-8 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(234,179,8,0.5)] z-20">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>

                  {/* Content Box (Left or Right on desktop) */}
                  <div className="pl-12 md:pl-0 w-full md:w-[46%]">
                    <div className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-5 sm:p-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1">
                      
                      {/* Badge and Year */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 font-cinzel text-xs font-bold tracking-widest uppercase">
                          {event.era}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-amber-400" />
                          {event.year}
                        </span>
                      </div>

                      {/* Photo inside timeline card */}
                      {event.image && (
                        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-4 bg-slate-950">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `assets/brother-${(idx % 5) + 1}.svg`;
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                        </div>
                      )}

                      {/* Title */}
                      <h3 className="font-cinzel text-base sm:text-lg font-bold text-slate-100 group-hover:text-amber-300 transition-colors mb-2">
                        {event.title}
                      </h3>

                      {/* Story */}
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {event.story}
                      </p>
                    </div>
                  </div>

                  {/* Empty balance spacer for alternating grid layout */}
                  <div className="hidden md:block w-[46%]" />
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Timeline Bottom Sign-off */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs font-medium">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>To many more chapters together with you, {brotherName || 'Bhai'}!</span>
          </div>
        </div>

      </div>
    </section>
  );
};
