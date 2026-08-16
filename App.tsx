import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { DEFAULT_CONFIG } from './config';
import { BirthdayConfig } from './types';
import { BackgroundParticles } from './components/BackgroundParticles';
import { OpeningIntro } from './components/OpeningIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { PhotoRevealSection } from './components/PhotoRevealSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { MemoryTimeline } from './components/MemoryTimeline';
import { SpecialMessageSection } from './components/SpecialMessageSection';
import { InteractiveCake } from './components/InteractiveCake';
import { SurpriseGift } from './components/SurpriseGift';
import { BrotherAppreciation } from './components/BrotherAppreciation';
import { FinalBirthdayReveal } from './components/FinalBirthdayReveal';
import { FooterSection } from './components/FooterSection';
import { CustomizerModal } from './components/CustomizerModal';

export default function App() {
  const [config, setConfig] = useState<BirthdayConfig>(() => {
    const saved = localStorage.getItem('brother_birthday_config_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_CONFIG;
      }
    }
    return DEFAULT_CONFIG;
  });

  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [customizerOpen, setCustomizerOpen] = useState<boolean>(false);

  const handleSaveConfig = (newConfig: BirthdayConfig) => {
    setConfig(newConfig);
    localStorage.setItem('brother_birthday_config_v1', JSON.stringify(newConfig));
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CONFIG);
    localStorage.removeItem('brother_birthday_config_v1');
  };

  const handleStartSurprise = () => {
    const countdownEl = document.querySelector('#countdown');
    if (countdownEl) {
      countdownEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#04060c] text-slate-100 relative font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Background Particle Stars & Dust */}
      <BackgroundParticles />

      {/* Opening Intro Experience */}
      <AnimatePresence>
        {showIntro && (
          <OpeningIntro
            brotherName={config.brotherName}
            musicFile={config.musicFile}
            onComplete={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Experience content */}
      <div className="relative z-10">
        {/* Navigation Bar */}
        <Navbar
          musicFile={config.musicFile}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        {/* 1. Hero Section */}
        <HeroSection
          brotherName={config.brotherName}
          subTitle={config.subTitle}
          heroPhoto={config.heroPhoto}
          onStartSurprise={handleStartSurprise}
        />

        {/* 2. Birthday Countdown Section */}
        <CountdownSection
          birthdayDate={config.birthdayDate}
          brotherName={config.brotherName}
        />

        {/* 3. Photo Reveal: The Star of Today */}
        <PhotoRevealSection
          starPhoto={config.starPhoto}
          brotherName={config.brotherName}
        />

        {/* 4. Memories Gallery & Fullscreen Lightbox */}
        <MemoriesGallery memories={config.memories} />

        {/* 5. Memory Timeline: From Then to Now */}
        <MemoryTimeline
          timeline={config.timeline}
          brotherName={config.brotherName}
        />

        {/* 6. Special Message Letter */}
        <SpecialMessageSection
          mainMessage={config.mainMessage}
          brotherName={config.brotherName}
        />

        {/* 7. Interactive Birthday Cake with Blowable Candles */}
        <InteractiveCake brotherName={config.brotherName} />

        {/* 8. 3D Surprise Gift Box */}
        <SurpriseGift
          giftMessage={config.giftMessage}
          brotherName={config.brotherName}
        />

        {/* 9. Brother Appreciation Cards */}
        <BrotherAppreciation
          cards={config.appreciation}
          brotherName={config.brotherName}
        />

        {/* 10. Final Birthday Climax Reveal */}
        <FinalBirthdayReveal
          finalPhoto={config.finalPhoto}
          brotherName={config.brotherName}
        />

        {/* 11. Footer Section & Replay */}
        <FooterSection
          brotherName={config.brotherName}
          onReplay={handleReplay}
        />
      </div>

      {/* Personalize / Customizer Modal */}
      <CustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        config={config}
        onSaveConfig={handleSaveConfig}
        onResetConfig={handleResetConfig}
      />
    </div>
  );
}
