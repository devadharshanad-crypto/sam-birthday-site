import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Gift } from 'lucide-react';
import { BirthdayHero } from './BirthdayHero';
import { MemoryGallery } from './MemoryGallery';
import { BirthdayMessageGallery } from './BirthdayMessageGallery';
import { PhotoCollage10x10 } from './PhotoCollage10x10';
import { PacmanGame } from '../Game/PacmanGame';
import { FlappyBirdGame } from '../Game/FlappyBirdGame';
import { MusicController } from '../Common/MusicController';
import { FloatingDecorations } from '../Common/FloatingDecorations';
import { fireGrandBirthdayConfetti } from '../../utils/confetti';
import { soundEffects } from '../../utils/soundEffects';

interface BirthdayExperienceProps {
  onRewrap: () => void;
}

export const BirthdayExperience: React.FC<BirthdayExperienceProps> = ({ onRewrap }) => {
  const handleCelebrateMore = () => {
    soundEffects.playConfettiPop();
    fireGrandBirthdayConfetti();
  };

  return (
    <div className="relative min-h-screen w-full bg-[#faf7f2] dark:bg-[#08070d] text-[#2c2523] dark:text-[#f3f4f6] overflow-x-hidden transition-colors duration-500">
      {/* Ambient background decorations */}
      <FloatingDecorations />

      {/* Floating Header & Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0c0a17]/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-xs transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo / Title */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-2xl animate-spin" style={{ animationDuration: '10s' }}>
              🎁
            </span>
            <div className="flex flex-col">
              <span className="font-['Playfair_Display',serif] text-base sm:text-lg font-black text-rose-950 dark:text-rose-200 tracking-wide">
                SAMYUKTHA'S SURPRISE
              </span>
              <span className="text-[10px] uppercase font-mono text-stone-500 dark:text-stone-400 tracking-wider">
                Digital Birthday Gift
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5 text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300">
            <a
              href="#memories"
              className="hover:text-rose-700 dark:hover:text-rose-400 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
            >
              Memories
            </a>
            <a
              href="#messages"
              className="hover:text-rose-700 dark:hover:text-rose-400 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
            >
              Wishes
            </a>
            <a
              href="#mosaic"
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-bold transition-colors py-1 border-b-2 border-transparent hover:border-amber-400 flex items-center gap-1"
            >
              <span>100 Moments</span>
              <span className="text-[10px] bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300/40 px-1.5 py-0.2 rounded-full">
                10×10
              </span>
            </a>
            <a
              href="#pacman"
              className="text-rose-600 dark:text-rose-400 hover:text-rose-700 font-bold transition-colors py-1 border-b-2 border-transparent hover:border-rose-500 flex items-center gap-1"
            >
              <span>Pac-Man</span>
              <span className="text-[10px] bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 px-1.5 py-0.2 rounded-full">NEW</span>
            </a>
            <a
              href="#playtime"
              className="hover:text-rose-700 dark:hover:text-rose-400 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
            >
              Flying Sam
            </a>
          </nav>
          <MusicController onRewrap={onRewrap} />
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Section 1: Birthday Hero */}
        <BirthdayHero />

        {/* Section 2: Photo Gallery (Three Special Moments) */}
        <MemoryGallery />

        {/* Section 3: Secret Messages From Friends */}
        <BirthdayMessageGallery />

        {/* Section 4: Interactive 10 × 10 Photo Collage (100 Photos Living Mosaic) */}
        <PhotoCollage10x10 />

        {/* Section 5: NEW Pac-Man Game - Escape Your Friends! */}
        <PacmanGame />

        {/* Section 6: Personalized Flappy Bird Game */}
        <FlappyBirdGame />
      </main>

      {/* Heartwarming Footer */}
      <footer className="relative z-10 mt-20 border-t border-stone-200/80 dark:border-stone-800/80 bg-white/60 dark:bg-[#0c0a17]/60 backdrop-blur-sm py-16 px-4 text-center transition-colors duration-500">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950/60 mx-auto flex items-center justify-center text-rose-600 dark:text-rose-400 shadow-inner">
            <Heart className="w-8 h-8 fill-rose-500" />
          </div>

          <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-4xl font-bold text-stone-900 dark:text-white">
            May this year be your happiest chapter yet, Samyuktha!
          </h3>

          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto font-light">
            Crafted with warmth, laughter, and so much love. Thank you for making every day more fun just by being you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCelebrateMore}
              className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>More Confetti! 🎉</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRewrap}
              className="px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Gift className="w-4 h-4 text-amber-400 dark:text-amber-600" />
              <span>Unwrap Again</span>
            </motion.button>
          </div>

          <p className="text-xs text-stone-400 dark:text-stone-500 font-mono pt-8">
            Samyuktha's Birthday Surprise Experience • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};
