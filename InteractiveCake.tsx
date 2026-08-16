import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wind, Flame, RotateCcw, Heart, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audioSynth';

interface InteractiveCakeProps {
  brotherName: string;
}

export const InteractiveCake: React.FC<InteractiveCakeProps> = ({ brotherName }) => {
  const [candlesBlown, setCandlesBlown] = useState<boolean>(false);
  const [isBlowing, setIsBlowing] = useState<boolean>(false);

  const handleBlowCandles = () => {
    if (candlesBlown) return;

    setIsBlowing(true);
    audioEngine.playCelebrationChimes();

    setTimeout(() => {
      setCandlesBlown(true);
      setIsBlowing(false);

      // Multi-angle Dual Confetti Burst
      const count = 200;
      const defaults = {
        origin: { y: 0.7 }
      };

      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      };

      // Left Cannon
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ['#fef08a', '#eab308', '#ca8a04', '#38bdf8', '#f43f5e']
      });

      // Right Cannon
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ['#fef08a', '#eab308', '#ca8a04', '#38bdf8', '#f43f5e']
      });

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    }, 450);
  };

  const handleRelight = () => {
    audioEngine.playSparkleSound();
    setCandlesBlown(false);
  };

  return (
    <section id="cake" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#04060c] overflow-hidden">
      {/* Screen Dims briefly when blowing */}
      <AnimatePresence>
        {isBlowing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Warm Ambient Cake Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>SPECIAL BIRTHDAY RITUAL</span>
        </div>

        <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-3">
          MAKE A WISH 🎂
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-12">
          Close your eyes, make your deepest wish, and blow out the candles to unlock another year of happiness.
        </p>

        {/* 3D Animated Birthday Cake Illustration & Candles */}
        <div className="relative max-w-sm mx-auto mb-10 select-none">
          
          {/* Candle Flames Area */}
          <div className="flex justify-center items-end gap-5 sm:gap-7 mb-2 h-16 relative z-20">
            {[0, 1, 2, 3].map((candleIndex) => (
              <div key={candleIndex} className="flex flex-col items-center">
                {/* Flame or Extinguished smoke */}
                <AnimatePresence mode="wait">
                  {!candlesBlown ? (
                    <motion.div
                      key="flame"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0, y: -10, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative w-4 h-6 mb-1"
                    >
                      {/* Outer Golden Glow */}
                      <div className="absolute -inset-1 rounded-full bg-amber-400/50 blur-sm animate-pulse" />
                      {/* Flame Body */}
                      <div className="w-4 h-6 rounded-full bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-100 shadow-[0_0_15px_#f59e0b] animate-flame" />
                      {/* Core Blue spark */}
                      <div className="absolute bottom-0 left-1.5 w-1 h-1.5 bg-blue-300 rounded-full" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -25, scale: 1.5 }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                      className="w-2 h-4 mb-1 rounded-full bg-slate-400/40 blur-[1px]"
                    />
                  )}
                </AnimatePresence>

                {/* Candle Stick */}
                <div className="w-2.5 h-10 rounded-t-sm bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 shadow-md border-t border-amber-100" />
              </div>
            ))}
          </div>

          {/* Cake Top Tier */}
          <div className="relative z-10 w-44 h-14 mx-auto rounded-2xl bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 shadow-[0_10px_20px_rgba(0,0,0,0.6)] border-t border-amber-100 flex items-center justify-center">
            {/* Frosting Drips */}
            <div className="absolute -bottom-1 left-3 right-3 flex justify-around">
              <span className="w-3 h-3 bg-amber-100 rounded-full shadow-sm" />
              <span className="w-4 h-4 bg-amber-100 rounded-full shadow-sm" />
              <span className="w-3 h-3 bg-amber-100 rounded-full shadow-sm" />
              <span className="w-4 h-4 bg-amber-100 rounded-full shadow-sm" />
              <span className="w-3 h-3 bg-amber-100 rounded-full shadow-sm" />
            </div>
            <span className="font-cinzel text-[10px] font-bold text-slate-900 tracking-widest uppercase">
              {brotherName || 'BHAI'}
            </span>
          </div>

          {/* Cake Middle Tier */}
          <div className="relative w-64 h-16 mx-auto -mt-2 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 border-t-2 border-amber-400 shadow-[0_15px_30px_rgba(0,0,0,0.7)] flex items-center justify-center">
            <span className="font-cinzel text-xs font-extrabold text-gold-gradient tracking-[0.25em] uppercase">
              ★ HAPPY BIRTHDAY ★
            </span>
          </div>

          {/* Cake Base Tier */}
          <div className="relative w-80 h-20 mx-auto -mt-2 rounded-2xl bg-gradient-to-b from-amber-600 via-amber-800 to-amber-950 border-t border-amber-300 shadow-[0_20px_40px_rgba(0,0,0,0.85)] flex items-center justify-center">
            <div className="flex items-center gap-4 text-amber-200/90 text-xs font-semibold tracking-widest">
              <span>✦</span>
              <span>FOREVER BROTHER</span>
              <span>✦</span>
            </div>
          </div>

          {/* Cake Plate Stand */}
          <div className="w-96 h-4 mx-auto -mt-1 rounded-full bg-gradient-to-r from-slate-700 via-slate-400 to-slate-700 shadow-2xl border-t border-slate-300" />
        </div>

        {/* Wish Granted Result / Action Button */}
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {candlesBlown ? (
              <motion.div
                key="wish-granted"
                initial={{ opacity: 0, scale: 0.85, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-950 border border-amber-400/50 shadow-[0_0_50px_rgba(234,179,8,0.3)] max-w-lg mx-auto"
              >
                <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-300 mx-auto flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
                </div>
                
                <h3 className="font-cinzel text-2xl sm:text-4xl font-extrabold text-gold-gradient mb-2">
                  WISH GRANTED ✨
                </h3>

                <p className="text-slate-200 text-base sm:text-lg font-playfair italic mb-6">
                  &ldquo;May all your dreams turn into reality, and may every step of your life be filled with success, laughter and peace.&rdquo;
                </p>

                <button
                  onClick={handleRelight}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-amber-300 text-xs font-semibold tracking-wider transition-all mx-auto cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Light Candles Again</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="blow-button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button
                  id="blow-candles-btn"
                  onClick={handleBlowCandles}
                  className="group px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-cinzel font-bold text-sm sm:text-base tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(234,179,8,0.4)] hover:shadow-[0_0_55px_rgba(234,179,8,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 cursor-pointer"
                >
                  <Wind className="w-5 h-5 transition-transform group-hover:scale-125" />
                  <span>BLOW THE CANDLES</span>
                </button>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-3">
                  (Tap the button to extinguish flames and make your wish)
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
