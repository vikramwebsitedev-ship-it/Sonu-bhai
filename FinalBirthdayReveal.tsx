import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Crown, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FinalBirthdayRevealProps {
  finalPhoto: string;
  brotherName: string;
}

export const FinalBirthdayReveal: React.FC<FinalBirthdayRevealProps> = ({
  finalPhoto,
  brotherName
}) => {
  const triggerGrandConfetti = () => {
    // Grand fireworks confetti burst
    const end = Date.now() + 2 * 1000;
    const colors = ['#fef08a', '#eab308', '#ca8a04', '#38bdf8', '#f43f5e'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  return (
    <section id="climax" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#03050a] overflow-hidden">
      {/* Majestic Golden Halo Glow behind the subject */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-amber-500/20 via-yellow-600/15 to-blue-900/10 rounded-full blur-[160px] pointer-events-none animate-pulse" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-8"
        >
          <Crown className="w-4 h-4 text-amber-400" />
          <span>THE GRAND CELEBRATION</span>
        </motion.div>

        {/* Climax Portrait Frame with Radiant Golden Rim */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-sm mx-auto mb-12"
        >
          {/* Pulsing Sunburst Ring */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-amber-400/40 via-yellow-300/30 to-amber-600/40 blur-2xl opacity-75 animate-pulse pointer-events-none" />

          {/* Golden Circular Frame */}
          <div className="relative aspect-square w-72 sm:w-80 mx-auto rounded-full p-2.5 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_60px_rgba(234,179,8,0.5)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 border-2 border-slate-900">
              <img
                src={finalPhoto}
                alt={brotherName ? `Happy Birthday ${brotherName}` : "Brother Celebration Portrait"}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "assets/brother-1.svg";
                }}
              />
            </div>

            {/* Sparkle Badges around circle */}
            <div className="absolute -top-2 right-4 w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg animate-bounce">
              <Sparkles className="w-5 h-5 fill-slate-950" />
            </div>
          </div>
        </motion.div>

        {/* Grand Typography: HAPPY BIRTHDAY, BRO! 🎉 */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-cinzel text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100 mb-6"
        >
          HAPPY BIRTHDAY, {brotherName ? brotherName.toUpperCase() : 'BRO'}! 🎉
        </motion.h2>

        {/* Climax Mantra */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-2 mb-10"
        >
          <p className="font-cinzel text-xl sm:text-3xl md:text-4xl font-bold tracking-widest text-gold-gradient">
            KEEP SHINING.
          </p>
          <p className="font-cinzel text-xl sm:text-3xl md:text-4xl font-bold tracking-widest text-gold-gradient">
            KEEP SMILING.
          </p>
          <p className="font-cinzel text-xl sm:text-3xl md:text-4xl font-bold tracking-widest text-gold-gradient">
            KEEP BEING YOU.
          </p>
        </motion.div>

        {/* Interactive Confetti trigger */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          onClick={triggerGrandConfetti}
          className="px-8 py-4 rounded-full bg-slate-900/90 hover:bg-slate-800 border-2 border-amber-400 text-amber-300 font-cinzel font-bold text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(234,179,8,0.3)] hover:shadow-[0_0_45px_rgba(234,179,8,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer flex items-center gap-3 mx-auto"
        >
          <PartyPopper className="w-5 h-5 text-amber-400" />
          <span>LAUNCH GRAND FIREWORKS ✨</span>
        </motion.button>

      </div>
    </section>
  );
};
