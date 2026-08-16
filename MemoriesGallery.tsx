import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ChevronLeft, ChevronRight, Maximize2, Calendar, Image as ImageIcon } from 'lucide-react';
import { MemoryItem } from '../types';

interface MemoriesGalleryProps {
  memories: MemoryItem[];
}

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({ memories }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! + 1) % memories.length);
  }, [selectedIdx, memories.length]);

  const handlePrev = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! - 1 + memories.length) % memories.length);
  }, [selectedIdx, memories.length]);

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handleClose, handleNext, handlePrev]);

  return (
    <section id="memories" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#050811] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
            <span>TIMELESS MOMENTS</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-slate-100 mb-4">
            OUR MEMORIES
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Every snapshot tells a story of brotherhood, laughter, and milestones we will cherish forever. Click any memory to expand.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {memories.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedIdx(idx)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 shadow-[0_15px_35px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `assets/brother-${(idx % 5) + 1}.svg`;
                  }}
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                {/* Expand icon hover badge */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-950/70 backdrop-blur-md border border-amber-500/30 flex items-center justify-center text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Date Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-[11px] font-medium text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-amber-400" />
                  <span>{item.date}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <h3 className="font-cinzel text-base sm:text-lg font-bold text-slate-100 group-hover:text-amber-300 transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom gold accent hover line */}
              <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/95 backdrop-blur-xl p-4 sm:p-6"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-slate-900/80 border border-slate-700 text-slate-200 hover:text-amber-400 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Content Card (Stop propagation so click inside doesn't close) */}
            <div
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Frame */}
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-h-[70vh] rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-[0_25px_80px_rgba(0,0,0,0.9)] bg-slate-950 flex items-center justify-center"
              >
                <img
                  src={memories[selectedIdx].image}
                  alt={memories[selectedIdx].title}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `assets/brother-${(selectedIdx % 5) + 1}.svg`;
                  }}
                />
              </motion.div>

              {/* Caption Card */}
              <div className="mt-4 text-center max-w-2xl px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center justify-center gap-2 text-xs text-amber-300 font-semibold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{memories[selectedIdx].date}</span>
                </div>
                <h4 className="font-cinzel text-lg sm:text-xl font-bold text-slate-100 mb-1">
                  {memories[selectedIdx].title}
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm">
                  {memories[selectedIdx].description}
                </p>
                <span className="text-[11px] text-slate-500 mt-2 block">
                  Photo {selectedIdx + 1} of {memories.length} • Use Arrow Keys to navigate
                </span>
              </div>

              {/* Navigation Controls */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-amber-400 hover:border-amber-400 transition-all cursor-pointer"
                aria-label="Previous Memory"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-amber-400 hover:border-amber-400 transition-all cursor-pointer"
                aria-label="Next Memory"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
