import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Scissors, Gift, ChevronRight, Crown } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti, firePaperTearParticles } from '../../utils/confetti';
import { CuttingTool } from './CuttingTool';

interface CutLine {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  angle: number;
  length: number;
}

interface GiftOpeningExperienceProps {
  onUnwrapped: () => void;
}

export const GiftOpeningExperience: React.FC<GiftOpeningExperienceProps> = ({ onUnwrapped }) => {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [cuts, setCuts] = useState<CutLine[]>([]);
  const [isCinematicOpening, setIsCinematicOpening] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [currentPointer, setCurrentPointer] = useState<{ x: number; y: number } | null>(null);
  const [currentPromptIndex, setCurrentPromptIndex] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const maxCuts = BIRTHDAY_DATA.giftScreen.maxCuts;

  const performCut = useCallback((startX: number, startY: number, endX: number, endY: number) => {
    if (cuts.length >= maxCuts || isCinematicOpening) return;

    const dx = endX - startX;
    const dy = endY - startY;
    const length = Math.hypot(dx, dy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    const newCut: CutLine = {
      id: Date.now() + Math.random(),
      startX,
      startY,
      endX,
      endY,
      angle,
      length: Math.max(length, 120),
    };

    const nextCutCount = cuts.length + 1;
    setCuts((prev) => [...prev, newCut]);
    setCurrentPromptIndex(Math.min(nextCutCount, maxCuts - 1));

    // Sound and particle effects
    soundEffects.playCutSound(nextCutCount);
    const midXNorm = ((startX + endX) / 2) / window.innerWidth;
    const midYNorm = ((startY + endY) / 2) / window.innerHeight;
    firePaperTearParticles(midXNorm, midYNorm);

    // If final cut reached: Trigger Cinematic Paper Tearing & Opening!
    if (nextCutCount >= maxCuts) {
      triggerGrandOpening();
    }
  }, [cuts.length, maxCuts, isCinematicOpening]);

  const triggerGrandOpening = () => {
    setIsCinematicOpening(true);
    soundEffects.playBoxOpenSound();
    soundEffects.playConfettiPop();

    // Fire grand celebratory confetti
    setTimeout(() => {
      fireGrandBirthdayConfetti();
    }, 450);

    // Give user time to see the paper tear completely apart, reveal Den's photo and celebrate
    setTimeout(() => {
      onUnwrapped();
    }, 3200);
  };

  // Start unwrapping mode
  const handleStartUnwrapping = () => {
    setHasStarted(true);
    soundEffects.playCutSound(0);
  };

  // Pointer/Touch event handlers for cutting gestures
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!hasStarted || cuts.length >= maxCuts || isCinematicOpening) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setCurrentPointer({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      setCurrentPointer({ x: e.clientX, y: e.clientY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !dragStart || cuts.length >= maxCuts) {
      setIsDragging(false);
      setDragStart(null);
      setCurrentPointer(null);
      return;
    }

    const endX = e.clientX;
    const endY = e.clientY;
    const dist = Math.hypot(endX - dragStart.x, endY - dragStart.y);

    if (dist > 35) {
      performCut(dragStart.x, dragStart.y, endX, endY);
    } else {
      const sliceLength = 90;
      const angle = (cuts.length % 2 === 0 ? 35 : -35) * (Math.PI / 180);
      const sX = endX - Math.cos(angle) * sliceLength;
      const sY = endY - Math.sin(angle) * sliceLength;
      const eX = endX + Math.cos(angle) * sliceLength;
      const eY = endY + Math.sin(angle) * sliceLength;
      performCut(sX, sY, eX, eY);
    }

    setIsDragging(false);
    setDragStart(null);
    setCurrentPointer(null);
  };

  // Quick cut helper
  const handleZoneCut = (_zoneIndex?: number) => {
    if (!hasStarted || cuts.length >= maxCuts || isCinematicOpening) return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    const sliceCoords = [
      { sx: w * 0.15, sy: h * 0.45, ex: w * 0.85, ey: h * 0.52 }, // Cut 1: Horizontal ribbon
      { sx: w * 0.48, sy: h * 0.15, ex: w * 0.52, ey: h * 0.85 }, // Cut 2: Vertical ribbon
      { sx: w * 0.2, sy: h * 0.25, ex: w * 0.7, ey: h * 0.4 },    // Cut 3: Top-left tear
      { sx: w * 0.8, sy: h * 0.65, ex: w * 0.3, ey: h * 0.8 },    // Cut 4: Bottom-right tear
      { sx: w * 0.25, sy: h * 0.75, ex: w * 0.75, ey: h * 0.25 }, // Cut 5: Final slice across center
    ];

    const coord = sliceCoords[cuts.length % sliceCoords.length];
    performCut(coord.sx, coord.sy, coord.ex, coord.ey);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="fixed inset-0 z-40 w-screen h-screen overflow-hidden select-none touch-none flex items-center justify-center bg-[#13070f]"
    >
      {/* Decorative Custom Cutter Tool */}
      <CuttingTool
        active={hasStarted && cuts.length < maxCuts && !isCinematicOpening}
        isCutting={isDragging}
        cutCount={cuts.length}
        maxCuts={maxCuts}
      />

      {/* AMBIENT BACKGROUND GLOW & PARTICLES */}
      <div className="absolute inset-0 bg-radial from-rose-950/60 via-[#160712] to-[#070206] pointer-events-none" />

      {/* Floating ambient sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
            style={{
              width: `${(i % 3) * 2 + 3}px`,
              height: `${(i % 3) * 2 + 3}px`,
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
            animate={{
              y: [0, -35, 0],
              opacity: [0.2, 0.95, 0.2],
              scale: [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (i * 0.3) % 2,
            }}
          />
        ))}
      </div>

      {/* =========================================================================
          THE PHYSICAL GIFT BOX WITH TORN WRAPPING & REVEALED PHOTO INSIDE
          ========================================================================= */}
      <motion.div
        animate={
          isCinematicOpening
            ? {
                scale: [1, 1.04, 1.08],
              }
            : {
                scale: hasStarted ? [1, 1.008, 1] : 1,
              }
        }
        transition={{
          duration: isCinematicOpening ? 1.5 : 4,
          repeat: isCinematicOpening ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-full h-full max-w-4xl max-h-[90vh] mx-auto p-4 sm:p-6 flex items-center justify-center"
      >
        {/* =====================================================================
            INSIDE THE PRESENT: DEN'S GORGEOUS PHOTO & GOLDEN CELEBRATION
            (Always underneath the paper, exposed as paper tears and shreds!)
            ===================================================================== */}
        <div className="absolute inset-4 sm:inset-8 rounded-3xl bg-gradient-to-br from-amber-950 via-rose-950 to-stone-950 shadow-[0_0_100px_rgba(251,191,36,0.5)] border-4 border-amber-400/60 flex flex-col items-center justify-center overflow-hidden p-6 text-center">
          {/* Radial Golden Sunburst Rays */}
          <div
            className="absolute inset-0 opacity-40 animate-spin"
            style={{
              animationDuration: '25s',
              backgroundImage:
                'repeating-conic-gradient(from 0deg, rgba(251, 191, 36, 0.3) 0deg 15deg, transparent 15deg 30deg)',
            }}
          />

          {/* Golden Warm Center Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-amber-400/30 blur-3xl" />

          {/* Den's Revealed Portrait & Crown */}
          <motion.div
            animate={
              isCinematicOpening
                ? { scale: [0.85, 1.1, 1.05], y: [20, -10, 0] }
                : { scale: 1 }
            }
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative z-20 flex flex-col items-center"
          >
            {/* Animated Golden Crown */}
            <motion.div
              animate={{ y: [-4, 4, -4], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="mb-1 text-amber-300 drop-shadow-[0_4px_12px_rgba(251,191,36,0.8)]"
            >
              <Crown className="w-14 h-14 sm:w-16 sm:h-16 fill-amber-400 text-yellow-100" />
            </motion.div>

            {/* Den's Photo Framed in Gold */}
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-tr from-amber-500 via-yellow-200 to-rose-400 shadow-[0_0_40px_rgba(251,191,36,0.8)]">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-stone-900 shadow-inner">
                <img
                  src="/den.jpg"
                  alt="Den Birthday Star"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: '50% 28%' }}
                />
              </div>
              {/* Sparkle badge */}
              <div className="absolute -bottom-2 right-4 bg-amber-400 text-stone-950 font-black text-xs px-3 py-1 rounded-full shadow-lg border border-white flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>BIRTHDAY QUEEN</span>
              </div>
            </div>

            {/* Celebration Revealed Text */}
            <div className="mt-4 text-center">
              <h2 className="font-['Playfair_Display',serif] text-2xl sm:text-4xl font-black text-amber-200 drop-shadow-md">
                HAPPY BIRTHDAY, SAMYUKTHA! 🎂
              </h2>
              <p className="text-rose-200 text-xs sm:text-sm font-medium mt-1">
                Your present has officially opened!
              </p>

              {/* Ready Button if cinematic sequence finishes */}
              {isCinematicOpening && (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  onClick={onUnwrapped}
                  className="mt-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 text-stone-950 font-black text-sm shadow-xl flex items-center gap-2 mx-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                >
                  <span>Step Inside Sam's Birthday World ❤️</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>

        {/* =====================================================================
            PHYSICAL WRAPPING PAPER SHARDS & FLAPS
            (These physically TEAR, SHRED & FLY APART on cut 5!)
            ===================================================================== */}
        <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-amber-500/30 shadow-2xl pointer-events-none">
          
          {/* PANEL 1: Top-Left Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '-140%',
                    y: '-130%',
                    rotateZ: -45,
                    rotateX: 70,
                    scale: 0.4,
                    opacity: 0,
                  }
                : cuts.length >= 3
                ? { x: '-6%', y: '-6%', rotateZ: -3 }
                : { x: '0%', y: '0%' }
            }
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute top-0 left-0 w-[55%] h-[55%] bg-gradient-to-br from-[#7a0f2b] via-[#9f1239] to-[#be123c] shadow-2xl origin-top-left z-20"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 75% 100%, 0% 85%)',
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.2) 1.5px, transparent 1.5px),
                                repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 14px, transparent 14px, transparent 28px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          >
            {/* Torn White Deckle Edge */}
            <div className="absolute inset-y-0 right-0 w-2 bg-white/40 blur-xs" />
          </motion.div>

          {/* PANEL 2: Top-Right Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '140%',
                    y: '-130%',
                    rotateZ: 45,
                    rotateX: 70,
                    scale: 0.4,
                    opacity: 0,
                  }
                : cuts.length >= 4
                ? { x: '6%', y: '-6%', rotateZ: 3 }
                : { x: '0%', y: '0%' }
            }
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute top-0 right-0 w-[55%] h-[55%] bg-gradient-to-bl from-[#7a0f2b] via-[#9f1239] to-[#be123c] shadow-2xl origin-top-right z-20"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 25% 100%)',
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.2) 1.5px, transparent 1.5px),
                                repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 14px, transparent 14px, transparent 28px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          >
            <div className="absolute inset-y-0 left-0 w-2 bg-white/40 blur-xs" />
          </motion.div>

          {/* PANEL 3: Center-Left Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '-160%',
                    rotateY: -80,
                    scale: 0.35,
                    opacity: 0,
                  }
                : cuts.length >= 2
                ? { x: '-8%', rotateY: -10 }
                : { x: '0%' }
            }
            transition={{ duration: 1.3, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute top-[30%] left-0 w-[45%] h-[45%] bg-gradient-to-r from-[#670d24] to-[#9f1239] shadow-2xl origin-left z-20"
            style={{
              clipPath: 'polygon(0% 0%, 85% 20%, 75% 85%, 0% 100%)',
              backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 12px, transparent 12px, transparent 24px)`,
            }}
          />

          {/* PANEL 4: Center-Right Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '160%',
                    rotateY: 80,
                    scale: 0.35,
                    opacity: 0,
                  }
                : cuts.length >= 2
                ? { x: '8%', rotateY: 10 }
                : { x: '0%' }
            }
            transition={{ duration: 1.3, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute top-[30%] right-0 w-[45%] h-[45%] bg-gradient-to-l from-[#670d24] to-[#9f1239] shadow-2xl origin-right z-20"
            style={{
              clipPath: 'polygon(15% 20%, 100% 0%, 100% 100%, 25% 85%)',
              backgroundImage: `repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 12px, transparent 12px, transparent 24px)`,
            }}
          />

          {/* PANEL 5: Bottom-Left Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '-140%',
                    y: '130%',
                    rotateZ: 45,
                    rotateX: -70,
                    scale: 0.4,
                    opacity: 0,
                  }
                : cuts.length >= 3
                ? { x: '-6%', y: '6%', rotateZ: 3 }
                : { x: '0%', y: '0%' }
            }
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute bottom-0 left-0 w-[55%] h-[55%] bg-gradient-to-tr from-[#7a0f2b] via-[#9f1239] to-[#be123c] shadow-2xl origin-bottom-left z-20"
            style={{
              clipPath: 'polygon(0% 15%, 75% 0%, 100% 100%, 0% 100%)',
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.2) 1.5px, transparent 1.5px),
                                repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 14px, transparent 14px, transparent 28px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          >
            <div className="absolute inset-y-0 right-0 w-2 bg-white/40 blur-xs" />
          </motion.div>

          {/* PANEL 6: Bottom-Right Shard */}
          <motion.div
            animate={
              isCinematicOpening
                ? {
                    x: '140%',
                    y: '130%',
                    rotateZ: -45,
                    rotateX: -70,
                    scale: 0.4,
                    opacity: 0,
                  }
                : cuts.length >= 4
                ? { x: '6%', y: '6%', rotateZ: -3 }
                : { x: '0%', y: '0%' }
            }
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.3, 1] }}
            className="absolute bottom-0 right-0 w-[55%] h-[55%] bg-gradient-to-tl from-[#7a0f2b] via-[#9f1239] to-[#be123c] shadow-2xl origin-bottom-right z-20"
            style={{
              clipPath: 'polygon(25% 0%, 100% 15%, 100% 100%, 0% 100%)',
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.2) 1.5px, transparent 1.5px),
                                repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 14px, transparent 14px, transparent 28px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          >
            <div className="absolute inset-y-0 left-0 w-2 bg-white/40 blur-xs" />
          </motion.div>

          {/* ===================================================================
              GOLD SATIN RIBBONS (Snap & fly away when cut)
              =================================================================== */}
          {/* Vertical Ribbon */}
          <motion.div
            animate={
              cuts.length >= 2 || isCinematicOpening
                ? { scaleY: 0, opacity: 0, rotateZ: 15 }
                : { scaleY: 1 }
            }
            transition={{ duration: 0.6 }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-14 sm:w-20 bg-gradient-to-r from-amber-600 via-amber-300 via-yellow-100 via-amber-300 to-amber-700 shadow-[0_0_30px_rgba(251,191,36,0.6)] z-25 pointer-events-none"
          >
            <div className="absolute inset-y-0 left-1 w-0.5 border-l-2 border-dashed border-amber-900/40" />
            <div className="absolute inset-y-0 right-1 w-0.5 border-r-2 border-dashed border-amber-900/40" />
          </motion.div>

          {/* Horizontal Ribbon */}
          <motion.div
            animate={
              cuts.length >= 1 || isCinematicOpening
                ? { scaleX: 0, opacity: 0, rotateZ: -15 }
                : { scaleX: 1 }
            }
            transition={{ duration: 0.6 }}
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-14 sm:h-20 bg-gradient-to-b from-amber-600 via-amber-300 via-yellow-100 via-amber-300 to-amber-700 shadow-[0_0_30px_rgba(251,191,36,0.6)] z-25 pointer-events-none"
          >
            <div className="absolute inset-x-0 top-1 h-0.5 border-t-2 border-dashed border-amber-900/40" />
            <div className="absolute inset-x-0 bottom-1 h-0.5 border-b-2 border-dashed border-amber-900/40" />
          </motion.div>

          {/* Central Ornate Satin Bow */}
          <motion.div
            animate={
              cuts.length >= 3 || isCinematicOpening
                ? { scale: 0, opacity: 0, rotate: 60 }
                : { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }
            }
            transition={{
              scale: { duration: 0.5 },
              rotate: { repeat: Infinity, duration: 5, ease: 'easeInOut' },
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex items-center justify-center"
          >
            <div className="w-16 h-12 sm:w-24 sm:h-16 rounded-full bg-gradient-to-r from-amber-600 to-amber-300 shadow-xl border-2 border-yellow-200 -rotate-35 -mr-4 transform origin-right" />
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-amber-700 via-amber-200 to-amber-500 shadow-2xl border-2 border-yellow-100 flex items-center justify-center z-10">
              <Sparkles className="w-6 h-6 text-amber-950 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div className="w-16 h-12 sm:w-24 sm:h-16 rounded-full bg-gradient-to-l from-amber-600 to-amber-300 shadow-xl border-2 border-yellow-200 rotate-35 -ml-4 transform origin-left" />
          </motion.div>

          {/* Active cut lines and tear glows */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-30">
            <defs>
              <filter id="tearGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#fde047" />
              </filter>
            </defs>
            {cuts.map((c, i) => (
              <g key={c.id}>
                <line
                  x1={c.startX}
                  y1={c.startY}
                  x2={c.endX}
                  y2={c.endY}
                  stroke="#fef08a"
                  strokeWidth="8"
                  strokeLinecap="round"
                  filter="url(#tearGlow)"
                  opacity="0.9"
                />
                <line
                  x1={c.startX}
                  y1={c.startY}
                  x2={c.endX}
                  y2={c.endY}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  strokeDasharray="12 6 8 4"
                  strokeLinecap="round"
                />
                <circle cx={c.endX} cy={c.endY} r="5" fill="#fbbf24" />
                <text
                  x={(c.startX + c.endX) / 2}
                  y={(c.startY + c.endY) / 2 - 10}
                  fill="#fef08a"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="font-mono filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                  TEAR #{i + 1}
                </text>
              </g>
            ))}

            {/* Live active cut trail when dragging */}
            {isDragging && dragStart && currentPointer && (
              <g>
                <line
                  x1={dragStart.x}
                  y1={dragStart.y}
                  x2={currentPointer.x}
                  y2={currentPointer.y}
                  stroke="#fbbf24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="6 4"
                  filter="url(#tearGlow)"
                />
                <circle cx={currentPointer.x} cy={currentPointer.y} r="6" fill="#fef08a" />
              </g>
            )}
          </svg>

        </div>

        {/* =========================================================================
            GIFT INVITATION TAG CARD (Initial Screen)
            ========================================================================= */}
        <AnimatePresence>
          {!hasStarted && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7, y: -30 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-40 flex items-center justify-center p-4"
            >
              <div className="relative max-w-md w-full bg-[#fdfbf7] text-[#2b1810] rounded-2xl p-6 sm:p-8 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] border-2 border-amber-200/90 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-stone-300 border-4 border-amber-700 shadow-md" />
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-amber-800" />

                <div className="flex items-center justify-between border-b border-amber-900/10 pb-4 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold tracking-wider uppercase">
                    <Gift className="w-3.5 h-3.5" /> Special Delivery
                  </span>
                  <span className="text-xs font-mono text-amber-800/70 tracking-widest">
                    {BIRTHDAY_DATA.giftScreen.tagTo}
                  </span>
                </div>

                <div className="space-y-1 mb-5">
                  <p className="font-['Caveat',cursive] text-4xl sm:text-5xl text-rose-800 font-bold leading-tight">
                    For Samyuktha (Sam) ❤️
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium">
                    {BIRTHDAY_DATA.giftScreen.introHint}
                  </p>
                </div>

                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 leading-snug mb-3">
                  {BIRTHDAY_DATA.giftScreen.headline}
                </h2>

                <p className="text-xs text-stone-500 mb-6 leading-relaxed">
                  Take the golden cutter and make <strong>{maxCuts} slices</strong> across the gift. Watch the paper physically tear open to reveal your surprise!
                </p>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleStartUnwrapping}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white font-bold text-base sm:text-lg shadow-lg shadow-rose-900/30 flex items-center justify-center gap-3 cursor-pointer group"
                >
                  <span>{BIRTHDAY_DATA.giftScreen.buttonText}</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =========================================================================
            CUTTING PROGRESS BANNER & SLICE HELPER BUTTON
            ========================================================================= */}
        {hasStarted && !isCinematicOpening && (
          <div className="absolute inset-x-0 top-3 sm:top-6 z-40 flex flex-col items-center pointer-events-none px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-stone-950/90 backdrop-blur-md border border-amber-400/50 text-amber-100 px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3"
            >
              <div className="flex items-center gap-1.5 text-amber-400">
                <Scissors className="w-4 h-4 animate-bounce" />
                <span className="font-bold text-sm tracking-wider uppercase">
                  Tears: {cuts.length} / {maxCuts}
                </span>
              </div>
              <div className="h-4 w-px bg-amber-400/30" />
              <span className="text-xs sm:text-sm text-stone-200 font-medium">
                {BIRTHDAY_DATA.giftScreen.cutPrompts[currentPromptIndex]}
              </span>
            </motion.div>

            {/* Quick Slice Button */}
            <div className="mt-3 flex flex-wrap justify-center gap-2 pointer-events-auto">
              <span className="text-[11px] text-amber-200/90 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">
                💡 Drag/swipe cutter across gift, or tap quick slice:
              </span>
              <button
                onClick={() => handleZoneCut(cuts.length)}
                className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 hover:bg-amber-300 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Slice Tear #{cuts.length + 1}!</span>
              </button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};
