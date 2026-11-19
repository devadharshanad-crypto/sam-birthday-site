import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ChevronDown } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { firePaperTearParticles } from '../../utils/confetti';

export const BirthdayHero: React.FC = () => {
  const [candlesBlown, setCandlesBlown] = useState<boolean>(false);
  const [wishMade, setWishMade] = useState<boolean>(false);

  const handleBlowCandles = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);
    setWishMade(true);
    soundEffects.playConfettiPop();
    firePaperTearParticles(0.5, 0.4);
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-16 pb-12 overflow-hidden">
      {/* Top Special Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-300 text-rose-800 text-xs sm:text-sm font-semibold mb-6 shadow-sm"
      >
        <Sparkles className="w-4 h-4 text-amber-500" />
        <span>Celebration Edition • Dedicated to Den</span>
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="font-['Playfair_Display',serif] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-stone-900 via-rose-900 to-amber-900 tracking-tight leading-[1.1] max-w-5xl"
      >
        {BIRTHDAY_DATA.recipient.title}
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-6 text-base sm:text-xl md:text-2xl text-stone-700 max-w-3xl leading-relaxed font-light"
      >
        {BIRTHDAY_DATA.recipient.heroSubtitle}
      </motion.p>

      {/* Interactive Birthday Cake with Blowable Candles */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-10 sm:mt-12 relative flex flex-col items-center"
      >
        <div
          onClick={handleBlowCandles}
          title={candlesBlown ? 'Wish made!' : 'Click to blow out candles & make a wish!'}
          className="relative cursor-pointer group p-4 rounded-3xl transition-transform hover:scale-105 active:scale-95"
        >
          {/* Candle Flames */}
          <div className="flex justify-center gap-5 sm:gap-7 mb-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
                {/* Flame */}
                {!candlesBlown ? (
                  <motion.div
                    animate={{
                      scaleY: [1, 1.25, 0.9, 1.2, 1],
                      scaleX: [1, 0.85, 1.1, 0.9, 1],
                      rotate: [-2, 3, -3, 2, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.7 + i * 0.15,
                      ease: 'easeInOut',
                    }}
                    className="w-3.5 h-6 rounded-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-100 shadow-[0_0_12px_rgba(251,191,36,0.9)] origin-bottom"
                  />
                ) : (
                  /* Little puff of smoke */
                  <motion.div
                    initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -20, scale: 1.5 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-3 h-3 rounded-full bg-stone-400 blur-xs"
                  />
                )}
                {/* Candle Stick */}
                <div
                  className={`w-2.5 h-7 rounded-sm shadow-sm ${
                    i === 0
                      ? 'bg-rose-400'
                      : i === 1
                      ? 'bg-amber-400'
                      : 'bg-purple-400'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Birthday Cake Tiers */}
          <div className="relative flex flex-col items-center">
            {/* Top Tier */}
            <div className="w-28 sm:w-36 h-9 rounded-t-xl bg-gradient-to-b from-rose-200 to-rose-300 border border-rose-400/50 shadow-md flex items-center justify-around px-2">
              <span className="text-xs">🍓</span>
              <span className="text-xs">✨</span>
              <span className="text-xs">🍓</span>
            </div>
            {/* Bottom Tier */}
            <div className="w-40 sm:w-48 h-12 rounded-xl bg-gradient-to-b from-amber-100 via-rose-100 to-amber-200 border border-amber-300/60 shadow-lg flex items-center justify-around px-4">
              <span className="text-xs">🎂</span>
              <span className="font-['Caveat',cursive] text-rose-900 font-bold text-lg sm:text-xl">
                Den 👑
              </span>
              <span className="text-xs">🎉</span>
            </div>
            {/* Cake Plate */}
            <div className="w-48 sm:w-56 h-3 rounded-full bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300 shadow-md mt-0.5" />
          </div>

          {/* Prompt to blow out candle */}
          <div className="mt-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all ${
                wishMade
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-amber-100/90 text-amber-900 border border-amber-300 group-hover:bg-amber-200 animate-pulse'
              }`}
            >
              {wishMade ? (
                <>✨ Wish Made! May it come true, Den! ✨</>
              ) : (
                <>🎂 Tap the cake to blow out candles & make a wish!</>
              )}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Quick Nav Anchors */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#memories"
          className="px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-stone-800 border border-stone-200 shadow-sm hover:shadow-md text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 hover:-translate-y-0.5"
        >
          <span>📸</span> Special Memories
        </a>
        <a
          href="#messages"
          className="px-5 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 shadow-sm hover:shadow-md text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 hover:-translate-y-0.5"
        >
          <span>💌</span> Friends' Letters
        </a>
        <a
          href="#playtime"
          className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow-sm hover:shadow-md text-xs sm:text-sm transition-all flex items-center gap-2 hover:-translate-y-0.5"
        >
          <span>🎮</span> Play Den's Flight!
        </a>
      </motion.div>

      {/* Subtle Scroll Down Prompt */}
      <div className="mt-14 animate-bounce text-stone-400">
        <a href="#memories" className="inline-flex flex-col items-center text-xs tracking-wider uppercase text-stone-500 hover:text-stone-800">
          <span>Scroll to unwrap memories</span>
          <ChevronDown className="w-4 h-4 mt-1" />
        </a>
      </div>
    </section>
  );
};
