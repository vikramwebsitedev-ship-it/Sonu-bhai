import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Crown, Heart, ShieldCheck } from 'lucide-react';

interface PhotoRevealSectionProps {
  starPhoto: string;
  brotherName: string;
}

export const PhotoRevealSection: React.FC<PhotoRevealSectionProps> = ({
  starPhoto,
  brotherName
}) => {
  return (
    <section id="star" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#04060d]">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-amber-500/10 via-blue-800/10 to-transparent rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <Crown className="w-4 h-4 text-amber-400" />
            <span>PORTRAIT OF HONOR</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-4"
          >
            THE STAR OF TODAY <span className="text-amber-300">✨</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-amber-200/90 text-lg sm:text-xl font-playfair italic max-w-xl mx-auto"
          >
            &ldquo;One person. A thousand memories.&rdquo;
          </motion.p>
        </div>

        {/* Master Showcase Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Portrait Card with Subtle Parallax Float */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Golden Outer Aura */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500/30 via-amber-300/20 to-blue-600/20 rounded-3xl blur-xl opacity-80" />

              <div className="relative rounded-3xl bg-slate-900 border-2 border-amber-500/40 p-3 shadow-[0_30px_70px_rgba(0,0,0,0.85)]">
                
                {/* Photo container */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src={starPhoto}
                    alt={brotherName ? `${brotherName} - The Star of Today` : "The Star of Today"}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "assets/brother-1.svg";
                    }}
                  />

                  {/* Corner accents */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-400" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-amber-400" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-amber-400" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-400" />

                  {/* Shading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060d] via-transparent to-transparent opacity-60" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Emotional Star Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
              <div className="flex items-center gap-3 text-amber-300 mb-3">
                <Crown className="w-5 h-5" />
                <h3 className="font-cinzel text-lg sm:text-xl font-bold tracking-wide">
                  The Heart of Every Moment
                </h3>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                From childhood mischief to growing into an inspiring individual, your journey is filled with dedication, infectious energy, and genuine warmth. You bring life and laughter to every room you enter.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
              <div className="flex items-center gap-3 text-amber-300 mb-3">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-cinzel text-lg sm:text-xl font-bold tracking-wide">
                  Loyal & Unconditional
                </h3>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Brothers share an unspoken pact—to be each other&apos;s biggest supporter, confidant, and constant guardian through every phase of life.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3 text-xs sm:text-sm text-amber-200">
              <Heart className="w-5 h-5 text-rose-400 shrink-0" />
              <span>
                Today we celebrate you, {brotherName || 'Bhai'}! May your upcoming year shine as brightly as you do.
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
