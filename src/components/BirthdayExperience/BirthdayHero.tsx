import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ChevronDown, Crown, Star } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { firePaperTearParticles, fireHeartBurst } from '../../utils/confetti';

export const BirthdayHero: React.FC = () => {
  const [candlesBlown, setCandlesBlown] = useState<boolean>(false);
  const [wishMade, setWishMade] = useState<boolean>(false);
  const [heartsCount, setHeartsCount] = useState<number>(142);
  const [activePraise, setActivePraise] = useState<string | null>(null);

  const praises = [
    "👑 The True Birthday Queen!",
    "✨ Radiance Level 1000!",
    "💖 Pure Joy & Elegance!",
    "🎉 Living Legend of the Day!",
    "🌟 Absolutely Stunning!",
    "🎂 Making the World Brighter!",
  ];

  // 3D Card Tilt on Mouse Move
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 220, damping: 20 });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Tap on Den's portrait
  const handlePortraitClick = (e: React.MouseEvent) => {
    setHeartsCount((prev) => prev + 1);
    soundEffects.playConfettiPop();
    const randomPraise = praises[Math.floor(Math.random() * praises.length)];
    setActivePraise(randomPraise);

    const rect = (e.target as HTMLElement).getBoundingClientRect();
    fireHeartBurst(rect.left / window.innerWidth, rect.top / window.innerHeight);

    setTimeout(() => {
      setActivePraise(null);
    }, 2400);
  };

  const handleBlowCandles = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);
    setWishMade(true);
    soundEffects.playConfettiPop();
    firePaperTearParticles(0.5, 0.4);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 overflow-hidden">
      
      {/* =========================================================================
          ATMOSPHERIC INTERACTIVE BACKGROUND WITH DEN'S PHOTO
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Blurred Portrait Glow in Background */}
        <div
          className="absolute inset-0 opacity-20 filter blur-3xl scale-125 transform"
          style={{
            backgroundImage: `url(${BIRTHDAY_DATA.recipient.portraitUrl})`,
            backgroundPosition: '50% 25%',
            backgroundSize: 'cover',
          }}
        />

        {/* Ambient Warm Golden & Emerald Gradients matching Den's royal outfit */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-amber-300/25 via-emerald-200/20 to-rose-300/25 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />

        {/* Floating Sparkles & Light Orbs */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-300/50"
            style={{
              width: `${(i % 3) * 6 + 6}px`,
              height: `${(i % 3) * 6 + 6}px`,
              left: `${(i * 15 + 8) % 100}%`,
              top: `${(i * 22 + 10) % 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.9, 1.3, 0.9],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (i * 0.4) % 2,
            }}
          />
        ))}
      </div>

      {/* Hero Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border border-amber-300 dark:border-amber-500/40 text-stone-900 dark:text-amber-200 text-xs sm:text-sm font-bold mb-6 shadow-sm"
      >
        <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Dedicated to Samyuktha (Sam) • The Birthday Queen</span>
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="relative z-10 font-['Playfair_Display',serif] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-700 via-amber-600 to-rose-600 dark:from-white dark:via-rose-100 dark:to-amber-200 drop-shadow-sm tracking-tight leading-[1.1] max-w-5xl"
      >
        {BIRTHDAY_DATA.recipient.title}
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-10 mt-5 text-base sm:text-xl md:text-2xl text-stone-800 dark:text-stone-100 max-w-3xl leading-relaxed font-medium"
      >
        {BIRTHDAY_DATA.recipient.heroSubtitle}
      </motion.p>

      {/* =========================================================================
          DEN'S INTERACTIVE 3D CELEBRATION PORTRAIT (CENTERPIECE)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.45 }}
        className="relative z-20 mt-10 sm:mt-12 flex flex-col items-center"
      >
        {/* Floating Crown above Den's portrait */}
        <motion.div
          animate={{ y: [-5, 5, -5], rotate: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="relative -mb-6 z-30 flex items-center justify-center filter drop-shadow-[0_8px_16px_rgba(251,191,36,0.9)]"
        >
          <Crown className="w-16 h-16 sm:w-20 sm:h-20 fill-amber-400 text-yellow-100" />
          <Star className="w-4 h-4 fill-white text-white absolute top-2 right-4 animate-ping" />
        </motion.div>

        {/* 3D Tilted Card Container */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handlePortraitClick}
          className="relative group cursor-pointer perspective-[1000px]"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-64 sm:w-80 aspect-3/4 rounded-3xl p-3 bg-gradient-to-tr from-amber-400 via-emerald-200 via-rose-300 to-amber-500 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.35)] transition-shadow duration-300 group-hover:shadow-[0_35px_80px_-10px_rgba(251,191,36,0.5)]"
          >
            {/* Interactive Portrait Photo Frame */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-stone-900 border-2 border-white/80">
              <img
                src={BIRTHDAY_DATA.recipient.portraitUrl}
                alt="Samyuktha Portrait"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                style={{ objectPosition: '50% 25%' }}
              />

              {/* Dynamic Glare Reflection that follows mouse */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, transparent 60%)',
                  left: glareX,
                  top: glareY,
                }}
              />

              {/* Bottom Tag on Photo */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white text-left">
                <span className="font-['Caveat',cursive] text-2xl sm:text-3xl font-bold text-amber-300 leading-tight block">
                  Samyuktha (Sam) ✨
                </span>
                <span className="text-[11px] font-mono text-stone-300 tracking-wider uppercase block">
                  Tap photo to send love & hearts!
                </span>
              </div>
            </div>

            {/* Corner Gold Embellishments */}
            <div className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-tl-xl border-t-3 border-l-3 border-amber-400" />
            <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-tr-xl border-t-3 border-r-3 border-amber-400" />
            <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 rounded-bl-xl border-b-3 border-l-3 border-amber-400" />
            <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-br-xl border-b-3 border-r-3 border-amber-400" />
          </motion.div>

          {/* Floating Praise Speech Bubble when tapped */}
          <AnimatePresence>
            {activePraise && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: -25, scale: 1 }}
                exit={{ opacity: 0, y: -45, scale: 0.8 }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 z-40 bg-rose-600 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-2xl border-2 border-yellow-200 whitespace-nowrap pointer-events-none flex items-center gap-1.5 animate-bounce"
              >
                <span>{activePraise}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Love Counter */}
        <div className="mt-4 flex items-center gap-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full border border-amber-200 dark:border-amber-500/30 shadow-sm text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
          <span>{heartsCount} Birthday Hearts Sent to Sam!</span>
        </div>
      </motion.div>

      {/* =========================================================================
          INTERACTIVE BIRTHDAY CAKE WITH CANDLES TO BLOW OUT
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 mt-12 flex flex-col items-center"
      >
        <div
          onClick={handleBlowCandles}
          title={candlesBlown ? 'Wish made!' : 'Click to blow out candles & make a wish!'}
          className="relative cursor-pointer group p-4 rounded-3xl transition-transform hover:scale-105 active:scale-95"
        >
          {/* Candle Flames */}
          <div className="flex justify-center gap-6 sm:gap-8 mb-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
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
                  <motion.div
                    initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -20, scale: 1.5 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-3 h-3 rounded-full bg-stone-400 blur-xs"
                  />
                )}
                <div
                  className={`w-2.5 h-7 rounded-sm shadow-sm ${
                    i === 0
                      ? 'bg-rose-400'
                      : i === 1
                      ? 'bg-amber-400'
                      : 'bg-emerald-500'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Birthday Cake */}
          <div className="relative flex flex-col items-center">
            <div className="w-28 sm:w-36 h-9 rounded-t-xl bg-gradient-to-b from-rose-200 to-rose-300 border border-rose-400/50 shadow-md flex items-center justify-around px-2">
              <span className="text-xs">🍓</span>
              <span className="text-xs">✨</span>
              <span className="text-xs">🍓</span>
            </div>
            <div className="w-40 sm:w-48 h-12 rounded-xl bg-gradient-to-b from-amber-100 via-rose-100 to-amber-200 border border-amber-300/60 shadow-lg flex items-center justify-around px-4">
              <span className="text-xs">🎂</span>
              <span className="font-['Caveat',cursive] text-rose-900 font-bold text-lg sm:text-xl">
                Sam 👑
              </span>
              <span className="text-xs">🎉</span>
            </div>
            <div className="w-48 sm:w-56 h-3 rounded-full bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300 shadow-md mt-0.5" />
          </div>

          <div className="mt-4">
            <span
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all ${
                wishMade
                  ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-amber-100/95 dark:bg-stone-900/90 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-500/40 group-hover:bg-amber-200 dark:group-hover:bg-stone-800 animate-pulse'
              }`}
            >
              {wishMade ? (
                <>✨ Wish Made! May it come true, Sam! ✨</>
              ) : (
                <>🎂 Tap cake to blow out candles & make a wish!</>
              )}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Navigation Quick Anchors */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 mt-12 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#memories"
          className="px-5 py-2.5 rounded-full bg-white/90 dark:bg-stone-900/90 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>📸</span> Three Special Memories
        </a>
        <a
          href="#messages"
          className="px-5 py-2.5 rounded-full bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900/60 shadow-sm hover:shadow-md text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>💌</span> Friends' Secret Letters
        </a>
        <a
          href="#mosaic"
          className="px-5 py-2.5 rounded-full bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 dark:hover:bg-stone-700 text-amber-300 border border-amber-500/30 shadow-sm hover:shadow-md text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>✨</span> 10×10 Mosaic (100 Photos)
        </a>
        <a
          href="#pacman"
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-black shadow-sm hover:shadow-md text-xs sm:text-sm transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>🏃‍♀️</span> Pac-Man: Escape Friends!
        </a>
        <a
          href="#playtime"
          className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-black shadow-sm hover:shadow-md text-xs sm:text-sm transition-all flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>🐦</span> Flying Sam
        </a>
      </motion.div>

      {/* Scroll Down Prompt */}
      <div className="relative z-10 mt-14 animate-bounce text-stone-400 dark:text-stone-500">
        <a href="#memories" className="inline-flex flex-col items-center text-xs tracking-wider uppercase text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer">
          <span>Scroll down for the memories</span>
          <ChevronDown className="w-4 h-4 mt-1" />
        </a>
      </div>
    </section>
  );
};
