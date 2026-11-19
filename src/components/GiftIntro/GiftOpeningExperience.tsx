import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Scissors, Gift, ChevronRight } from 'lucide-react';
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

    // If final cut reached: Trigger Cinematic Opening!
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
    }, 400);

    // After cinematic animation completes, transition to revealed website
    setTimeout(() => {
      onUnwrapped();
    }, 2400);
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
      // Meaningful swipe/slice performed!
      performCut(dragStart.x, dragStart.y, endX, endY);
    } else {
      // Tap or small drag: perform a satisfying diagonal slice centered at click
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

  // Preset quick cut trigger when tapping designated ribbon / tear zones
  const handleZoneCut = (_zoneIndex?: number) => {
    if (!hasStarted || cuts.length >= maxCuts || isCinematicOpening) return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    const sliceCoords = [
      { sx: w * 0.2, sy: h * 0.45, ex: w * 0.8, ey: h * 0.52 }, // Horizontal ribbon cut
      { sx: w * 0.48, sy: h * 0.15, ex: w * 0.52, ey: h * 0.85 }, // Vertical ribbon cut
      { sx: w * 0.25, sy: h * 0.25, ex: w * 0.65, ey: h * 0.4 }, // Top-left diagonal tear
      { sx: w * 0.75, sy: h * 0.65, ex: w * 0.35, ey: h * 0.8 }, // Bottom-right tear
      { sx: w * 0.3, sy: h * 0.7, ex: w * 0.7, ey: h * 0.3 }, // Center cross final slice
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
      className="fixed inset-0 z-40 w-screen h-screen overflow-hidden select-none touch-none flex items-center justify-center bg-[#1c0d16]"
    >
      {/* Decorative Custom Cutter Tool */}
      <CuttingTool
        active={hasStarted && cuts.length < maxCuts && !isCinematicOpening}
        isCutting={isDragging}
        cutCount={cuts.length}
        maxCuts={maxCuts}
      />

      {/* BACKGROUND AMBIENT GLOW & PARTICLES */}
      <div className="absolute inset-0 bg-radial from-rose-950/60 via-[#180913] to-[#0a0307] pointer-events-none" />

      {/* Floating ambient sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-200/70 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
            style={{
              width: `${(i % 3) * 2 + 3}px`,
              height: `${(i % 3) * 2 + 3}px`,
              left: `${(i * 19) % 100}%`,
              top: `${(i * 27) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.9, 0.2],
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
          THE PHYSICAL GIFT BOX & LUXURY WRAPPING PAPER
          ========================================================================= */}
      <motion.div
        animate={
          isCinematicOpening
            ? {
                scale: [1, 1.05, 1.8],
                opacity: [1, 1, 0],
              }
            : {
                scale: hasStarted ? [1, 1.008, 1] : 1,
              }
        }
        transition={{
          duration: isCinematicOpening ? 2.2 : 4,
          repeat: isCinematicOpening ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-full h-full max-w-5xl max-h-[92vh] mx-auto p-4 sm:p-8 flex items-center justify-center"
      >
        {/* INNER GLOW VISIBLE AS WRAPPING TEARS */}
        <div className="absolute inset-6 rounded-3xl bg-gradient-to-tr from-amber-400 via-rose-300 to-amber-100 shadow-[0_0_80px_rgba(251,191,36,0.6)] flex items-center justify-center overflow-hidden">
          <div className="text-center p-8 text-amber-950 font-serif opacity-80">
            <span className="text-4xl sm:text-6xl animate-pulse">🎂</span>
            <p className="mt-2 text-xl font-bold tracking-widest uppercase">Unwrapping Den's World...</p>
          </div>
        </div>

        {/* 4 QUADRANTS OF WRAPPING PAPER (Peel away outward on 5th cut) */}
        <div className="relative w-full h-full rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border-2 border-amber-500/30">
          
          {/* QUADRANT 1: Top Left */}
          <motion.div
            animate={
              isCinematicOpening
                ? { x: '-110%', y: '-110%', rotate: -25, opacity: 0 }
                : {}
            }
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-[#881337] via-[#9f1239] to-[#be123c] origin-top-left z-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.15) 1px, transparent 1px),
                                repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 12px, transparent 12px, transparent 24px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          />

          {/* QUADRANT 2: Top Right */}
          <motion.div
            animate={
              isCinematicOpening
                ? { x: '110%', y: '-110%', rotate: 25, opacity: 0 }
                : {}
            }
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#881337] via-[#9f1239] to-[#be123c] origin-top-right z-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.15) 1px, transparent 1px),
                                repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 12px, transparent 12px, transparent 24px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          />

          {/* QUADRANT 3: Bottom Left */}
          <motion.div
            animate={
              isCinematicOpening
                ? { x: '-110%', y: '110%', rotate: 25, opacity: 0 }
                : {}
            }
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#881337] via-[#9f1239] to-[#be123c] origin-bottom-left z-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.15) 1px, transparent 1px),
                                repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 12px, transparent 12px, transparent 24px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          />

          {/* QUADRANT 4: Bottom Right */}
          <motion.div
            animate={
              isCinematicOpening
                ? { x: '110%', y: '110%', rotate: -25, opacity: 0 }
                : {}
            }
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-[#881337] via-[#9f1239] to-[#be123c] origin-bottom-right z-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(254, 240, 138, 0.15) 1px, transparent 1px),
                                repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 12px, transparent 12px, transparent 24px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          />

          {/* SATIN GOLD RIBBONS CROSSING THE BOX */}
          {/* Vertical Ribbon */}
          <motion.div
            animate={
              cuts.length >= 2 || isCinematicOpening
                ? { scaleY: 0, opacity: 0 }
                : { scaleY: 1 }
            }
            transition={{ duration: 0.5 }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-14 sm:w-20 bg-gradient-to-r from-amber-600 via-amber-300 via-yellow-100 via-amber-300 to-amber-700 shadow-[0_0_25px_rgba(251,191,36,0.5)] z-20 pointer-events-none"
          >
            {/* Ribbon gold edge stitching */}
            <div className="absolute inset-y-0 left-1 w-0.5 border-l-2 border-dashed border-amber-900/40" />
            <div className="absolute inset-y-0 right-1 w-0.5 border-r-2 border-dashed border-amber-900/40" />
          </motion.div>

          {/* Horizontal Ribbon */}
          <motion.div
            animate={
              cuts.length >= 1 || isCinematicOpening
                ? { scaleX: 0, opacity: 0 }
                : { scaleX: 1 }
            }
            transition={{ duration: 0.5 }}
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-14 sm:h-20 bg-gradient-to-b from-amber-600 via-amber-300 via-yellow-100 via-amber-300 to-amber-700 shadow-[0_0_25px_rgba(251,191,36,0.5)] z-20 pointer-events-none"
          >
            {/* Ribbon gold edge stitching */}
            <div className="absolute inset-x-0 top-1 h-0.5 border-t-2 border-dashed border-amber-900/40" />
            <div className="absolute inset-x-0 bottom-1 h-0.5 border-b-2 border-dashed border-amber-900/40" />
          </motion.div>

          {/* VISUAL TEARS & CUT LINES */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-30">
            <defs>
              <filter id="tearGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#fde047" />
              </filter>
            </defs>
            {cuts.map((c, i) => (
              <g key={c.id}>
                {/* Glowing light bursting through cut */}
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
                {/* Jagged ripped paper white border */}
                <line
                  x1={c.startX}
                  y1={c.startY}
                  x2={c.endX}
                  y2={c.endY}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  strokeDasharray="14 6 8 4"
                  strokeLinecap="round"
                />
                {/* Cut tear spark at end */}
                <circle cx={c.endX} cy={c.endY} r="4" fill="#fbbf24" />
                <text
                  x={(c.startX + c.endX) / 2}
                  y={(c.startY + c.endY) / 2 - 10}
                  fill="#fef08a"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="font-mono filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                  CUT #{i + 1}
                </text>
              </g>
            ))}
            {/* Live active dragging cut path */}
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

          {/* CENTRAL 3D SATIN BOW (Disappears when cuts progress) */}
          <motion.div
            animate={
              cuts.length >= 3 || isCinematicOpening
                ? { scale: 0, opacity: 0, rotate: 45 }
                : { scale: [1, 1.04, 1], rotate: [0, 1, 0, -1, 0] }
            }
            transition={{
              scale: { duration: 0.4 },
              rotate: { repeat: Infinity, duration: 6, ease: 'easeInOut' },
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex items-center justify-center"
          >
            {/* Left Loop */}
            <div className="w-16 h-12 sm:w-24 sm:h-16 rounded-full bg-gradient-to-r from-amber-600 to-amber-300 shadow-xl border-2 border-yellow-200 -rotate-35 -mr-4 transform origin-right" />
            {/* Center Knot */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-amber-700 via-amber-200 to-amber-500 shadow-2xl border-2 border-yellow-100 flex items-center justify-center z-10">
              <Sparkles className="w-6 h-6 text-amber-950 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            {/* Right Loop */}
            <div className="w-16 h-12 sm:w-24 sm:h-16 rounded-full bg-gradient-to-l from-amber-600 to-amber-300 shadow-xl border-2 border-yellow-200 rotate-35 -ml-4 transform origin-left" />
          </motion.div>

          {/* =========================================================================
              GIFT TAG & INVITATION CARD
              ========================================================================= */}
          <AnimatePresence>
            {!hasStarted && (
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 z-40 flex items-center justify-center p-4"
              >
                {/* Physical Tag Card */}
                <div className="relative max-w-md w-full bg-[#fdfbf7] text-[#2b1810] rounded-2xl p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border-2 border-amber-200/90 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                  {/* Tag String & Eyelet */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-stone-300 border-4 border-amber-700 shadow-md" />
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-amber-800" />

                  {/* Header badges */}
                  <div className="flex items-center justify-between border-b border-amber-900/10 pb-4 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold tracking-wider uppercase">
                      <Gift className="w-3.5 h-3.5" /> Special Delivery
                    </span>
                    <span className="text-xs font-mono text-amber-800/70 tracking-widest">
                      {BIRTHDAY_DATA.giftScreen.tagTo}
                    </span>
                  </div>

                  {/* Handwritten Recipient Tag */}
                  <div className="space-y-2 mb-6">
                    <p className="font-['Caveat',cursive] text-4xl sm:text-5xl text-rose-800 font-bold leading-tight">
                      For Den ❤️
                    </p>
                    <p className="text-xs sm:text-sm text-stone-600 font-medium">
                      {BIRTHDAY_DATA.giftScreen.introHint}
                    </p>
                  </div>

                  {/* Headline */}
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 leading-snug mb-3">
                    {BIRTHDAY_DATA.giftScreen.headline}
                  </h2>

                  <p className="text-xs text-stone-500 mb-6 leading-relaxed">
                    Tap the button below to take the cutter. Make up to <strong>5 cuts</strong> to peel back the wrapping and discover what's inside!
                  </p>

                  {/* Interactive Unwrap CTA Button */}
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
              ACTIVE CUTTING INTERFACE & PROGRESS BANNER
              ========================================================================= */}
          {hasStarted && !isCinematicOpening && (
            <div className="absolute inset-x-0 top-4 sm:top-8 z-40 flex flex-col items-center pointer-events-none px-4">
              {/* Progress Pill */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-stone-950/85 backdrop-blur-md border border-amber-400/40 text-amber-100 px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3"
              >
                <div className="flex items-center gap-1.5 text-amber-400">
                  <Scissors className="w-4 h-4 animate-bounce" />
                  <span className="font-bold text-sm tracking-wider uppercase">
                    Cuts: {cuts.length} / {maxCuts}
                  </span>
                </div>
                <div className="h-4 w-px bg-amber-400/30" />
                <span className="text-xs sm:text-sm text-stone-300 font-medium">
                  {BIRTHDAY_DATA.giftScreen.cutPrompts[currentPromptIndex]}
                </span>
              </motion.div>

              {/* Quick Cut Helper Buttons for mobile or instant slicing */}
              <div className="mt-3 flex flex-wrap justify-center gap-2 pointer-events-auto">
                <span className="text-[11px] text-amber-200/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                  💡 Drag / swipe anywhere across the gift, or tap a quick slice:
                </span>
                <button
                  onClick={() => handleZoneCut(cuts.length)}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/90 text-stone-950 hover:bg-amber-400 active:scale-95 transition-all shadow cursor-pointer flex items-center gap-1"
                >
                  <Scissors className="w-3 h-3" /> Slice Next Tear!
                </button>
              </div>
            </div>
          )}

          {/* CINEMATIC BURST OVERLAY */}
          {isCinematicOpening && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, times: [0, 0.2, 0.8, 1] }}
              className="absolute inset-0 bg-radial from-amber-200 via-rose-300 to-amber-500 z-50 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.5, rotate: -15 }}
                  animate={{ scale: [0.5, 1.3, 1], rotate: [0, 10, 0] }}
                  transition={{ duration: 1.2 }}
                  className="text-6xl sm:text-8xl"
                >
                  🎁 ✨
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-black text-amber-950 mt-4 tracking-wide"
                >
                  HAPPY BIRTHDAY, DEN!
                </motion.h1>
                <p className="text-stone-800 font-medium mt-2 text-sm sm:text-base">
                  Your special surprise is opening...
                </p>
              </div>
            </motion.div>
          )}

        </div>
      </motion.div>
    </div>
  );
};
