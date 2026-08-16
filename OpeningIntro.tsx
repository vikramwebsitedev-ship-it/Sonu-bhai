import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Play } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';

interface OpeningIntroProps {
  brotherName: string;
  onComplete: () => void;
  musicFile?: string;
}

export const OpeningIntro: React.FC<OpeningIntroProps> = ({
  brotherName,
  onComplete,
  musicFile
}) => {
  const [phase, setPhase] = useState<number>(0);
  // phase 0: "Something Special Is Waiting For You..."
  // phase 1: "For My Brother ❤️" (with name)
  // phase 2: Ready to enter / button reveal

  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 1800);

    const t2 = setTimeout(() => {
      setPhase(2);
    }, 3800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleStart = () => {
    audioEngine.playCelebrationChimes();
    // Start background music seamlessly on user gesture
    audioEngine.play(musicFile);
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03060c] px-6 text-center overflow-hidden"
    >
      {/* Background Soft Golden Radial Aura */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />

      {/* Decorative Golden Ambient Stars */}
      <div className="absolute top-1/4 left-1/5 text-amber-300/40 animate-pulse">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="absolute bottom-1/3 right-1/5 text-amber-300/30 animate-pulse" style={{ animationDelay: '1s' }}>
        <Sparkles className="w-6 h-6" />
      </div>

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Phase 0: First sentence */}
        <AnimatePresence mode="wait">
          {phase >= 0 && (
            <motion.div
              key="phase0"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="mb-6"
            >
              <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-amber-200/70 font-medium">
                Something Special Is Waiting For You...
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 1: Reveal "For My Brother ❤️" */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              key="phase1"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/20 text-amber-300 text-xs font-semibold tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>SPECIAL BIRTHDAY TRIBUTE</span>
              </div>

              <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-3 flex items-center justify-center flex-wrap gap-x-3">
                <span>FOR MY BROTHER</span>
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="inline-block text-rose-500"
                >
                  <Heart className="w-8 h-8 sm:w-12 sm:h-12 inline fill-rose-500 text-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" />
                </motion.span>
              </h1>

              {brotherName && (
                <p className="text-lg sm:text-2xl font-playfair italic text-amber-200/90 font-medium tracking-wide">
                  Honoring {brotherName} on his most special day
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 2: Enter Experience Button */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              key="phase2"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 flex flex-col items-center"
            >
              <button
                id="enter-experience-btn"
                onClick={handleStart}
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-cinzel font-bold text-sm sm:text-base tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(234,179,8,0.4)] hover:shadow-[0_0_50px_rgba(234,179,8,0.7)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-3"
              >
                <span>OPEN SURPRISE</span>
                <Play className="w-4 h-4 fill-slate-950 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-slate-400/70 tracking-widest uppercase mt-4">
                Click to unlock full cinematic experience & audio
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Skip button for convenience */}
      <button
        onClick={handleStart}
        className="absolute bottom-8 text-xs text-slate-500 hover:text-amber-300/80 transition-colors uppercase tracking-widest cursor-pointer"
      >
        Skip Intro →
      </button>
    </motion.div>
  );
};
