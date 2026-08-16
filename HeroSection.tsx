import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown, Heart, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  brotherName: string;
  subTitle: string;
  heroPhoto: string;
  onStartSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  brotherName,
  subTitle,
  heroPhoto,
  onStartSurprise
}) => {
  const triggerHeroConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#eab308', '#fef08a', '#38bdf8', '#f43f5e']
    });
    onStartSurprise();
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Cinematic Golden Radial Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-amber-600/15 via-blue-900/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-amber-400/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative luxury corners */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-amber-500/30 rounded-tl-xl pointer-events-none hidden sm:block" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-amber-500/30 rounded-tr-xl pointer-events-none hidden sm:block" />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* Left Column: Big Cinematic Typography & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-5 shadow-[0_0_20px_rgba(234,179,8,0.15)]">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>A Special Birthday Celebration</span>
          </div>

          {/* Main Title: HAPPY BIRTHDAY */}
          <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.08] mb-3">
            <span className="block text-slate-200">HAPPY</span>
            <span className="block text-gold-gradient drop-shadow-[0_4px_30px_rgba(234,179,8,0.35)]">
              BIRTHDAY
            </span>
          </h1>

          {/* MY BROTHER with Heart */}
          <div className="flex items-center gap-3 font-cinzel text-2xl sm:text-4xl md:text-5xl font-bold tracking-wider text-slate-100 mb-4">
            <span>MY BROTHER</span>
            {brotherName && (
              <span className="text-amber-300 font-playfair italic font-medium">
                ({brotherName})
              </span>
            )}
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-rose-500 text-rose-500 inline-block animate-pulse" />
          </div>

          {/* Subline */}
          <p className="text-slate-300 text-base sm:text-xl font-light tracking-wide max-w-lg mb-8 leading-relaxed">
            {subTitle || "Today is all about you."}{' '}
            <span className="text-amber-200/80 font-normal">
              Celebrating every smile, every milestone, and every unforgettable moment together.
            </span>
          </p>

          {/* Premium CTA Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              id="start-surprise-btn"
              onClick={triggerHeroConfetti}
              className="w-full sm:w-auto group px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-cinzel font-bold text-sm sm:text-base tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(234,179,8,0.45)] hover:shadow-[0_0_55px_rgba(234,179,8,0.75)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>START THE SURPRISE</span>
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>

            <a
              href="#memories"
              className="text-xs uppercase tracking-widest text-slate-400 hover:text-amber-300 transition-colors py-2 px-4 cursor-pointer"
            >
              Explore Memories ↓
            </a>
          </div>

          {/* Mini quote ticker */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 flex items-center gap-3 text-xs text-slate-400">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>&ldquo;A brother is a friend given by nature and cherished by heart.&rdquo;</span>
          </div>
        </motion.div>

        {/* Right Column: Main Brother Portrait Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
            
            {/* Luminous Golden Rim Aura behind the Portrait */}
            <div className="absolute -inset-1.5 rounded-[28px] bg-gradient-to-b from-amber-400/40 via-amber-600/20 to-blue-500/30 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Inner Frame */}
            <div className="relative rounded-[24px] overflow-hidden bg-slate-900 border border-amber-500/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] p-2">
              
              {/* Photo Container */}
              <div className="relative aspect-[3/4] w-full rounded-[18px] overflow-hidden bg-slate-950">
                <img
                  src={heroPhoto}
                  alt={brotherName ? `${brotherName}'s Birthday Portrait` : "Brother Portrait"}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to SVG placeholder if file not present
                    (e.target as HTMLImageElement).src = "assets/brother-1.svg";
                  }}
                />

                {/* Subtle soft gradient overlay at bottom for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-transparent opacity-80" />

                {/* Gold Frame Corners */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-amber-400" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-amber-400" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-amber-400" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-amber-400" />

                {/* Badge on Photo */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-amber-500/30 rounded-xl py-2.5 px-3.5 flex items-center justify-between">
                  <div>
                    <p className="font-cinzel text-xs font-bold text-amber-300 tracking-wider">
                      {brotherName || "BHAI"}
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                      The Birthday Star ✨
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-semibold">
                    #1 Brother
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Floating Sparkle */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 backdrop-blur-md flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(234,179,8,0.4)]"
            >
              <Sparkles className="w-5 h-5 fill-amber-300" />
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400">Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-amber-400 animate-bounce" />
      </div>
    </section>
  );
};
