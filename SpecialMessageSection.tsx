import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Copy, Check } from 'lucide-react';
import { BirthdayConfig } from '../types';

interface SpecialMessageSectionProps {
  mainMessage: BirthdayConfig['mainMessage'];
  brotherName: string;
}

export const SpecialMessageSection: React.FC<SpecialMessageSectionProps> = ({
  mainMessage,
  brotherName
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const fullText = `${mainMessage.salutation}\n\n${mainMessage.paragraphs.join('\n\n')}\n\n${mainMessage.closing}\n${mainMessage.signature}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="message" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#05070e] overflow-hidden">
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>FROM THE HEART</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-3 flex items-center justify-center gap-3">
            <span>FOR MY BROTHER</span>
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-rose-500 text-rose-500 inline-block animate-pulse" />
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Words can never fully capture how much you mean to us, but here is a piece of my heart.
          </p>
        </div>

        {/* Parchment / Luxury Letter Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative group"
        >
          {/* Subtle Outer Golden Rim Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/30 via-yellow-400/20 to-amber-600/30 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />

          <div className="relative rounded-3xl bg-[#090d19]/90 backdrop-blur-xl border border-amber-500/40 p-6 sm:p-10 md:p-14 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
            
            {/* Corner Decorative Ornaments */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-400/60" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-amber-400/60" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-amber-400/60" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-400/60" />

            {/* Letter Salutation */}
            <div className="mb-6">
              <h3 className="font-playfair italic text-2xl sm:text-3xl text-amber-300 font-semibold">
                {mainMessage.salutation || `Dear ${brotherName || 'Bhai'},`}
              </h3>
            </div>

            {/* Letter Body in Elegant Handwritten Style / Serif */}
            <div className="space-y-5 text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed">
              {mainMessage.paragraphs.map((para, i) => (
                <p key={i} className="font-playfair tracking-wide text-slate-200/90 leading-loose">
                  {para}
                </p>
              ))}
            </div>

            {/* Letter Sign-off */}
            <div className="mt-10 pt-6 border-t border-amber-500/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 font-sans mb-1">
                  {mainMessage.closing || "With infinite love & blessings,"}
                </p>
                <p className="font-script text-3xl sm:text-4xl text-amber-300 tracking-wider">
                  {mainMessage.signature || "Your Loving Family ❤️"}
                </p>
              </div>

              {/* Copy Message Action */}
              <button
                onClick={handleCopy}
                className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-400/40 text-xs font-sans text-slate-300 hover:text-amber-200 transition-all cursor-pointer"
                title="Copy tribute message"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Copy Letter</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
