import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Heart, Settings, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';

interface NavbarProps {
  musicFile?: string;
  onOpenCustomizer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ musicFile, onOpenCustomizer }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMusic = async () => {
    const active = await audioEngine.toggleMusic(musicFile);
    setIsPlaying(active);
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Star', href: '#star' },
    { label: 'Memories', href: '#memories' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Message', href: '#message' },
    { label: 'Wish & Cake', href: '#cake' },
    { label: 'Surprise', href: '#surprise' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#05070f]/90 backdrop-blur-md border-b border-amber-500/15 shadow-[0_10px_30px_rgba(0,0,0,0.6)] py-3'
          : 'bg-gradient-to-b from-[#05070f]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="font-cinzel text-lg sm:text-xl font-bold tracking-widest text-slate-100 group-hover:text-amber-300 transition-colors">
            FOR MY BRO
          </span>
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500 group-hover:scale-125 transition-transform" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-xs tracking-[0.15em] uppercase text-slate-300 hover:text-amber-300 font-medium transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Controls: Music & Customizer */}
        <div className="flex items-center space-x-3">
          {/* Music Button */}
          <button
            id="music-toggle-btn"
            onClick={handleToggleMusic}
            aria-label={isPlaying ? "Mute Background Music" : "Play Background Music"}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
              isPlaying
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-500'
            }`}
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span className="hidden sm:inline">♫ MUSIC ON</span>
                {/* Audio visualizer wave bars */}
                <span className="flex items-end gap-0.5 h-3 ml-1">
                  <span className="w-0.5 bg-amber-400 h-2 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-0.5 bg-amber-400 h-3 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-0.5 bg-amber-400 h-1.5 animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">♫ MUSIC</span>
              </>
            )}
          </button>

          {/* Quick Customizer Modal Trigger */}
          <button
            onClick={onOpenCustomizer}
            title="Customize Name, Photos & Message"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/70 hover:bg-slate-800 border border-slate-700/60 hover:border-amber-400/50 text-slate-300 hover:text-amber-200 text-xs transition-all cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline font-medium">Edit / Photos</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900/70 text-slate-300 hover:text-amber-300 border border-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070b14]/95 backdrop-blur-xl border-b border-amber-500/20 px-6 py-5 mt-2 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left py-2 text-sm tracking-widest uppercase text-slate-200 hover:text-amber-300 border-b border-slate-800/60 font-medium"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 flex justify-between items-center">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCustomizer();
              }}
              className="flex items-center gap-2 text-xs text-amber-300 font-semibold uppercase tracking-wider py-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Customize Brother's Photos</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
