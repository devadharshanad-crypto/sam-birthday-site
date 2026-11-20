import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Gift } from 'lucide-react';
import { BirthdayHero } from './BirthdayHero';
import { MemoryGallery } from './MemoryGallery';
import { BirthdayMessageGallery } from './BirthdayMessageGallery';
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
    <div className="relative min-h-screen w-full bg-[#faf7f2] text-[#2c2523] overflow-x-hidden">
      {/* Ambient background decorations */}
      <FloatingDecorations />

      {/* Floating Header & Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-md border-b border-stone-200/60 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo / Title */}
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-spin" style={{ animationDuration: '10s' }}>
              🎁
            </span>
            <div className="flex flex-col">
              <span className="font-['Playfair_Display',serif] text-base sm:text-lg font-black text-rose-950 tracking-wide">
                SAMYUKTHA'S SURPRISE
              </span>
              <span className="text-[10px] uppercase font-mono text-stone-400 tracking-wider">
                Digital Birthday Gift
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-semibold text-stone-600">
            <a
              href="#memories"
              className="hover:text-rose-700 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
            >
              Memories
            </a>
            <a
              href="#messages"
              className="hover:text-rose-700 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
            >
              Birthday Wishes
            </a>
            <a
              href="#pacman"
              className="text-rose-600 hover:text-rose-700 font-bold transition-colors py-1 border-b-2 border-transparent hover:border-rose-500 flex items-center gap-1"
            >
              <span>Pac-Man</span>
              <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.2 rounded-full">NEW</span>
            </a>
            <a
              href="#playtime"
              className="hover:text-rose-700 transition-colors py-1 border-b-2 border-transparent hover:border-rose-400"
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

        {/* Section 4: NEW Pac-Man Game - Escape Your Friends! */}
        <PacmanGame />

        {/* Section 5: Personalized Flappy Bird Game */}
        <FlappyBirdGame />
      </main>

      {/* Heartwarming Footer */}
      <footer className="relative z-10 mt-20 border-t border-stone-200/80 bg-white/60 backdrop-blur-sm py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-rose-100 mx-auto flex items-center justify-center text-rose-600 shadow-inner">
            <Heart className="w-8 h-8 fill-rose-500" />
          </div>

          <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-4xl font-bold text-stone-900">
            May this year be your happiest chapter yet, Samyuktha!
          </h3>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto font-light">
            Crafted with warmth, laughter, and so much love. Thank you for making every day more fun just by being you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCelebrateMore}
              className="px-6 py-3 rounded-full bg-rose-600 text-white font-bold text-xs sm:text-sm shadow-md hover:bg-rose-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>More Confetti! 🎉</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRewrap}
              className="px-6 py-3 rounded-full bg-stone-900 text-white font-semibold text-xs sm:text-sm shadow-md hover:bg-stone-800 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Gift className="w-4 h-4 text-amber-400" />
              <span>Unwrap Again</span>
            </motion.button>
          </div>

          <p className="text-xs text-stone-400 font-mono pt-8">
            Samyuktha's Birthday Surprise Experience • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};
