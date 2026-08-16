import React from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface FooterSectionProps {
  brotherName: string;
  onReplay: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ brotherName, onReplay }) => {
  return (
    <footer className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#020307] border-t border-slate-800/80 text-center overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        
        {/* Memory Quote */}
        <div className="space-y-1">
          <p className="font-playfair italic text-lg sm:text-xl text-slate-300">
            &ldquo;One day. One memory. One unforgettable birthday.&rdquo;
          </p>
          <p className="text-xs text-slate-500 tracking-widest uppercase">
            Dedicated with honor & celebration
          </p>
        </div>

        {/* Replay Button */}
        <div>
          <button
            onClick={onReplay}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 text-slate-300 hover:text-amber-300 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer shadow-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Experience</span>
          </button>
        </div>

        {/* Made with Love note */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for {brotherName || 'my brother'}.
          </span>
          <span className="hidden sm:inline">•</span>
          <span>A Forever Tribute</span>
        </div>

      </div>
    </footer>
  );
};
