import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles, Heart, Lock, Unlock, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audioSynth';

interface SurpriseGiftProps {
  giftMessage: string;
  brotherName: string;
}

export const SurpriseGift: React.FC<SurpriseGiftProps> = ({ giftMessage, brotherName }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpenGift = () => {
    if (isOpen) return;

    audioEngine.playCelebrationChimes();
    setIsOpen(true);

    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#eab308', '#fef08a', '#ec4899', '#38bdf8']
    });
  };

  const handleClose = () => {
    audioEngine.playSparkleSound();
    setIsOpen(false);
  };

  return (
    <section id="surprise" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#050811] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
          <Gift className="w-3.5 h-3.5 text-amber-400" />
          <span>SPECIAL SECRET</span>
        </div>

        <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-3">
          THERE&apos;S ONE MORE SURPRISE...
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto mb-12">
          A personal token of gratitude and love kept safe inside this box just for you.
        </p>

        {/* 3D Luxury Gift Box Interactive Area */}
        <div className="relative max-w-sm mx-auto mb-10 perspective-1000">
          
          {/* Inner Light Beam when opened */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.4 }}
                exit={{ opacity: 0 }}
                className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-amber-400/40 blur-2xl pointer-events-none z-10"
              />
            )}
          </AnimatePresence>

          {/* Gift Box Container */}
          <div className="relative flex flex-col items-center">
            
            {/* Box Lid (Lifts and rotates when open) */}
            <motion.div
              animate={
                isOpen
                  ? { y: -80, rotateX: -35, rotateZ: -12, opacity: 0.85 }
                  : { y: 0, rotateX: 0, rotateZ: 0, opacity: 1 }
              }
              transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative z-20 w-52 h-14 rounded-t-xl bg-gradient-to-b from-amber-500 via-amber-600 to-amber-700 shadow-xl border-t-2 border-amber-300 flex items-center justify-center cursor-pointer"
              onClick={handleOpenGift}
            >
              {/* Ribbon Bow on Lid */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-amber-200 border-2 border-amber-400 shadow-md flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-700" />
                </div>
              </div>

              {/* Vertical Ribbon */}
              <div className="w-8 h-full bg-amber-200/90 shadow-sm" />
            </motion.div>

            {/* Box Base */}
            <div
              className="relative w-48 h-44 rounded-b-2xl bg-gradient-to-b from-slate-900 via-[#0a0f1d] to-[#04060c] border-2 border-amber-500/40 shadow-[0_25px_50px_rgba(0,0,0,0.85)] flex items-center justify-center overflow-hidden cursor-pointer"
              onClick={handleOpenGift}
            >
              {/* Gold Vertical Ribbon on Box */}
              <div className="absolute inset-y-0 w-8 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 shadow-inner" />
              
              {/* Gold Horizontal Ribbon on Box */}
              <div className="absolute inset-x-0 h-8 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 shadow-inner" />

              {/* Center Seal */}
              <div className="relative z-10 w-12 h-12 rounded-full bg-slate-950 border-2 border-amber-300 flex items-center justify-center shadow-lg text-amber-300">
                {isOpen ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              </div>
            </div>

            {/* Box Shadow */}
            <div className="w-56 h-6 rounded-full bg-black/80 blur-md mx-auto -mt-3" />
          </div>

        </div>

        {/* Revealed Secret Card or Open Button */}
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="revealed-card"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6 }}
                className="relative max-w-lg w-full p-8 rounded-3xl bg-gradient-to-b from-amber-500/15 via-slate-900 to-slate-950 border border-amber-400/50 shadow-[0_0_60px_rgba(234,179,8,0.35)]"
              >
                <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/40 mx-auto flex items-center justify-center mb-4 text-rose-400">
                  <Heart className="w-6 h-6 fill-rose-500 animate-pulse" />
                </div>

                <span className="text-xs uppercase tracking-[0.25em] text-amber-300 font-semibold mb-2 block">
                  A Message for {brotherName || 'My Brother'}
                </span>

                <p className="font-playfair italic text-xl sm:text-2xl text-slate-100 font-medium leading-relaxed mb-6">
                  &ldquo;{giftMessage || "You're not just my brother. You're one of my favorite people in this world. ❤️"}&rdquo;
                </p>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={handleClose}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold tracking-wider transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Wrap Box Again</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="open-gift-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <button
                  id="open-gift-btn"
                  onClick={handleOpenGift}
                  className="group px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-cinzel font-bold text-sm sm:text-base tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(234,179,8,0.4)] hover:shadow-[0_0_55px_rgba(234,179,8,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 cursor-pointer"
                >
                  <Gift className="w-5 h-5 transition-transform group-hover:rotate-12" />
                  <span>OPEN YOUR GIFT 🎁</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
