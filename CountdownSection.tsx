import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, PartyPopper, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CountdownSectionProps {
  birthdayDate: string;
  brotherName: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  birthdayDate,
  brotherName
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isBirthdayToday: false
  });

  const [hasCelebrated, setHasCelebrated] = useState<boolean>(false);

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(birthdayDate).getTime();
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isBirthdayToday: true
        });

        if (!hasCelebrated) {
          confetti({
            particleCount: 80,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#eab308', '#f59e0b', '#38bdf8', '#ec4899']
          });
          setHasCelebrated(true);
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isBirthdayToday: false
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [birthdayDate, hasCelebrated]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#eab308', '#fef08a', '#3b82f6', '#ec4899', '#10b981']
    });
  };

  const timeUnits = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-56 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>CELEBRATING TIME</span>
        </div>

        <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl font-bold tracking-wider text-slate-100 mb-3">
          THE COUNTDOWN TO YOUR SPECIAL DAY
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-10">
          Every second brings us closer to celebrating another unforgettable year of laughter and memories with {brotherName || 'my brother'}.
        </p>

        {/* Live Countdown Display */}
        {timeLeft.isBirthdayToday ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-950 border border-amber-400/50 shadow-[0_0_50px_rgba(234,179,8,0.3)] max-w-2xl mx-auto text-center"
          >
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400/40 mx-auto flex items-center justify-center mb-4 text-amber-300">
              <PartyPopper className="w-8 h-8 animate-bounce" />
            </div>
            <h3 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-gold-gradient mb-3">
              IT&apos;S YOUR DAY! 🎉
            </h3>
            <p className="text-slate-300 text-base sm:text-lg mb-6">
              Today we celebrate YOU! Wishing you the happiest birthday filled with joy and blessings.
            </p>
            <button
              onClick={triggerCelebration}
              className="px-6 py-3 rounded-full bg-amber-400 text-slate-950 font-cinzel font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-amber-300 transition-all cursor-pointer"
            >
              🎉 Pop Confetti Again!
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {timeUnits.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Border glow */}
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-amber-500/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

                <div className="relative rounded-2xl bg-[#090e1a]/90 backdrop-blur-md border border-slate-800 group-hover:border-amber-500/40 p-5 sm:p-6 flex flex-col items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all">
                  
                  {/* Decorative golden tick line */}
                  <div className="w-8 h-0.5 bg-amber-500/40 rounded-full mb-3" />

                  {/* Counter Number */}
                  <span className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold text-slate-100 tracking-tight mb-1 tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>

                  {/* Unit Label */}
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-amber-300/80 uppercase">
                    {unit.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Date Reminder Note */}
        <div className="mt-8 inline-flex items-center gap-2 text-xs text-slate-400">
          <Calendar className="w-4 h-4 text-amber-400" />
          <span>
            Birthday Target: {new Date(birthdayDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </div>

      </div>
    </section>
  );
};
