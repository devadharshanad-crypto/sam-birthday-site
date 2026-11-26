import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Gift, ChevronRight, Crown, Hand } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti, firePaperTearParticles } from '../../utils/confetti';
import { ThemeToggle } from '../Common/ThemeToggle';

interface TearPoint {
  x: number;
  y: number;
  width: number;
  leftEdge: { x: number; y: number };
  rightEdge: { x: number; y: number };
}

interface CompletedTear {
  id: number;
  points: TearPoint[];
}

interface GiftOpeningExperienceProps {
  onUnwrapped: () => void;
}

export const GiftOpeningExperience: React.FC<GiftOpeningExperienceProps> = ({ onUnwrapped }) => {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [tearCount, setTearCount] = useState<number>(0);
  const [isCinematicOpening, setIsCinematicOpening] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragCurrent, setDragCurrent] = useState<{ x: number; y: number } | null>(null);
  const [tensionPoint, setTensionPoint] = useState<{ x: number; y: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Active in-progress tear stroke
  const activeTearPointsRef = useRef<{ x: number; y: number; time: number }[]>([]);
  const completedTearsRef = useRef<CompletedTear[]>([]);
  const lastAudioPlayRef = useRef<number>(0);

  const maxTears = 2; // Exactly 2 organic hand-pulled tears to unwrap

  // Resize canvas to match display container
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    drawWrappingPaper();
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  // Draw the physical gift wrapping paper on the Canvas
  const drawWrappingPaper = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // 1. Rich Woven Burgundy / Crimson Wrapping Paper Base
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#670d24');
    grad.addColorStop(0.35, '#881337');
    grad.addColorStop(0.7, '#9f1239');
    grad.addColorStop(1, '#530a1c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle Gold Foil Starburst Texture Pattern
    ctx.fillStyle = 'rgba(254, 240, 138, 0.08)';
    const spacing = 48;
    for (let x = 12; x < w; x += spacing) {
      for (let y = 12; y < h; y += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        // Cross sparkle
        ctx.fillRect(x - 3.5, y - 0.5, 7, 1);
        ctx.fillRect(x - 0.5, y - 3.5, 1, 7);
      }
    }

    // 3. Gold Satin Ribbon (Vertical & Horizontal)
    // Horizontal Ribbon
    const hRibbonY = h * 0.48;
    const ribbonThickness = Math.max(38, w * 0.07);
    const hRibbonGrad = ctx.createLinearGradient(0, hRibbonY - ribbonThickness / 2, 0, hRibbonY + ribbonThickness / 2);
    hRibbonGrad.addColorStop(0, '#92400e');
    hRibbonGrad.addColorStop(0.3, '#f59e0b');
    hRibbonGrad.addColorStop(0.5, '#fef08a');
    hRibbonGrad.addColorStop(0.7, '#f59e0b');
    hRibbonGrad.addColorStop(1, '#78350f');
    ctx.fillStyle = hRibbonGrad;
    ctx.fillRect(0, hRibbonY - ribbonThickness / 2, w, ribbonThickness);

    // Vertical Ribbon
    const vRibbonX = w * 0.5;
    const vRibbonGrad = ctx.createLinearGradient(vRibbonX - ribbonThickness / 2, 0, vRibbonX + ribbonThickness / 2, 0);
    vRibbonGrad.addColorStop(0, '#92400e');
    vRibbonGrad.addColorStop(0.3, '#f59e0b');
    vRibbonGrad.addColorStop(0.5, '#fef08a');
    vRibbonGrad.addColorStop(0.7, '#f59e0b');
    vRibbonGrad.addColorStop(1, '#78350f');
    ctx.fillStyle = vRibbonGrad;
    ctx.fillRect(vRibbonX - ribbonThickness / 2, 0, ribbonThickness, h);

    // Stitched Gold Ribbon Edges
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(0, hRibbonY - ribbonThickness / 2 + 3, w, ribbonThickness - 6);
    ctx.strokeRect(vRibbonX - ribbonThickness / 2 + 3, 0, ribbonThickness - 6, h);
    ctx.setLineDash([]);

    // 4. CARVE OUT COMPLETED TEARS USING ORGANIC DECKLED FISSURES
    completedTearsRef.current.forEach((tear) => {
      drawTearGap(ctx, tear.points);
    });

    // 5. Draw active in-progress tear
    if (activeTearPointsRef.current.length > 1) {
      const activeTear = buildDeckledTearPoints(activeTearPointsRef.current);
      drawTearGap(ctx, activeTear);
    }

    ctx.restore();
  }, []);

  // Construct organic, jagged deckle-edge polygon coordinates along the pull path
  const buildDeckledTearPoints = (pts: { x: number; y: number }[]): TearPoint[] => {
    const dpr = window.devicePixelRatio || 1;
    const result: TearPoint[] = [];

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      let nx = 0;
      let ny = 1;

      if (i > 0) {
        const prev = pts[i - 1];
        const dx = p.x - prev.x;
        const dy = p.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        // Perpendicular normal vector
        nx = -dy / len;
        ny = dx / len;
      }

      // Dynamic tear gap width: expands as user pulls along
      const progress = i / Math.max(1, pts.length - 1);
      const baseWidth = (24 + progress * 32) * dpr;

      // Fractal jagged paper fiber tooth jitter (deckled fringe)
      const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const noiseL = ((seed % 1) - 0.5) * 14 * dpr;
      const noiseR = (((seed * 1.618) % 1) - 0.5) * 14 * dpr;

      const halfW = baseWidth / 2;
      const leftX = p.x * dpr + nx * (halfW + noiseL);
      const leftY = p.y * dpr + ny * (halfW + noiseL);
      const rightX = p.x * dpr - nx * (halfW + noiseR);
      const rightY = p.y * dpr - ny * (halfW + noiseR);

      result.push({
        x: p.x * dpr,
        y: p.y * dpr,
        width: baseWidth,
        leftEdge: { x: leftX, y: leftY },
        rightEdge: { x: rightX, y: rightY },
      });
    }

    return result;
  };

  // Carve out the physical tear opening and draw peeled paper deckle flaps
  const drawTearGap = (ctx: CanvasRenderingContext2D, points: TearPoint[]) => {
    if (points.length < 2) return;

    // A. CARVE THE TEAR GAP (Exposes underlying photograph!)
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.moveTo(points[0].leftEdge.x, points[0].leftEdge.y);

    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].leftEdge.x, points[i].leftEdge.y);
    }
    for (let i = points.length - 1; i >= 0; i--) {
      ctx.lineTo(points[i].rightEdge.x, points[i].rightEdge.y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // B. DRAW REALISTIC TORN PAPER FLAPS & WHITE CORE FIBER FRINGE
    ctx.save();
    // Drop shadow beneath curled paper flaps onto the photo below
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 6;

    // White fibrous deckle edge along Left Flap
    ctx.strokeStyle = '#fffdf0';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0].leftEdge.x, points[0].leftEdge.y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].leftEdge.x, points[i].leftEdge.y);
    }
    ctx.stroke();

    // White fibrous deckle edge along Right Flap
    ctx.beginPath();
    ctx.moveTo(points[0].rightEdge.x, points[0].rightEdge.y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].rightEdge.x, points[i].rightEdge.y);
    }
    ctx.stroke();

    // Paper fiber highlights (inner torn pulp texture)
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
  };

  // Grand Opening trigger when 2 physical tears are completed
  const triggerGrandOpening = useCallback(() => {
    setIsCinematicOpening(true);
    soundEffects.playBoxOpenSound();
    soundEffects.playConfettiPop();

    setTimeout(() => {
      fireGrandBirthdayConfetti();
    }, 450);

    // Smooth unwrap completion
    setTimeout(() => {
      onUnwrapped();
    }, 3200);
  }, [onUnwrapped]);

  // Pointer Down: Touch or Mouse Press
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasStarted || tearCount >= maxTears || isCinematicOpening) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDragging(true);
    setTensionPoint({ x, y });
    setDragCurrent({ x, y });
    activeTearPointsRef.current = [{ x, y, time: Date.now() }];
  };

  // Pointer Move: Material Stretch & Progressive Physical Tear
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !tensionPoint) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDragCurrent({ x, y });

    const dx = x - tensionPoint.x;
    const dy = y - tensionPoint.y;
    const distFromStart = Math.hypot(dx, dy);

    // Threshold resistance: Must pull > 22px to physically fracture the paper fibers!
    if (distFromStart > 22) {
      const lastPt = activeTearPointsRef.current[activeTearPointsRef.current.length - 1];
      const distFromLast = lastPt ? Math.hypot(x - lastPt.x, y - lastPt.y) : 999;

      // Sample points every 10px along drag path
      if (distFromLast >= 10) {
        activeTearPointsRef.current.push({ x, y, time: Date.now() });

        // Play tactile tearing audio at throttled rate
        const now = Date.now();
        if (now - lastAudioPlayRef.current > 75) {
          const speed = Math.min(2.5, distFromLast / 8);
          soundEffects.playRealisticTearSound(speed);
          lastAudioPlayRef.current = now;

          // Emit small physical paper tear particles
          firePaperTearParticles(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
        }

        drawWrappingPaper();
      }
    }
  };

  // Pointer Up: Finalize physical tear
  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setTensionPoint(null);
    setDragCurrent(null);

    const pts = activeTearPointsRef.current;
    if (pts.length > 4) {
      // Meaningful tear made!
      const deckledPoints = buildDeckledTearPoints(pts);
      completedTearsRef.current.push({
        id: Date.now(),
        points: deckledPoints,
      });

      const nextTearCount = tearCount + 1;
      setTearCount(nextTearCount);
      activeTearPointsRef.current = [];
      drawWrappingPaper();

      soundEffects.playCutSound(nextTearCount);

      if (nextTearCount >= maxTears) {
        triggerGrandOpening();
      }
    } else {
      // Too short: elastic paper snap back
      activeTearPointsRef.current = [];
      drawWrappingPaper();
    }
  };

  // Quick hand tear helper button
  const handleQuickTear = () => {
    if (!hasStarted || tearCount >= maxTears || isCinematicOpening) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    const paths = [
      // Tear 1: Diagonal rip across the gold ribbon
      [
        { x: w * 0.12, y: h * 0.42 },
        { x: w * 0.32, y: h * 0.46 },
        { x: w * 0.52, y: h * 0.5 },
        { x: w * 0.72, y: h * 0.48 },
        { x: w * 0.9, y: h * 0.54 },
      ],
      // Tear 2: Vertical cross tear peeling the flaps open
      [
        { x: w * 0.46, y: h * 0.15 },
        { x: w * 0.48, y: h * 0.35 },
        { x: w * 0.52, y: h * 0.6 },
        { x: w * 0.5, y: h * 0.88 },
      ],
    ];

    const currentPath = paths[tearCount % paths.length];
    const deckled = buildDeckledTearPoints(currentPath);

    completedTearsRef.current.push({
      id: Date.now(),
      points: deckled,
    });

    const nextTearCount = tearCount + 1;
    setTearCount(nextTearCount);
    drawWrappingPaper();
    soundEffects.playCutSound(nextTearCount);
    soundEffects.playRealisticTearSound(2);

    if (nextTearCount >= maxTears) {
      triggerGrandOpening();
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="fixed inset-0 z-40 w-screen h-screen overflow-hidden select-none touch-none flex items-center justify-center bg-[#070308]"
    >
      {/* Top Right Dark/Light Theme Switcher */}
      <div className="absolute top-4 right-4 z-50 pointer-events-auto">
        <ThemeToggle variant="floating" />
      </div>
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-radial from-rose-950/70 via-[#12050e] to-[#050205] pointer-events-none" />

      {/* Floating ambient sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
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
            ? { scale: [1, 1.04, 1.08] }
            : { scale: hasStarted ? [1, 1.008, 1] : 1 }
        }
        transition={{
          duration: isCinematicOpening ? 1.5 : 4,
          repeat: isCinematicOpening ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-full h-full max-w-4xl max-h-[88vh] mx-auto p-4 sm:p-6 flex items-center justify-center"
      >
        {/* =====================================================================
            INSIDE: SAMYUKTHA'S REVEALED PORTRAIT & GOLDEN CELEBRATION
            (Always underneath the paper, exposed directly through the tear fissures!)
            ===================================================================== */}
        <div className="absolute inset-4 sm:inset-8 rounded-3xl bg-gradient-to-br from-amber-950 via-rose-950 to-stone-950 shadow-[0_0_100px_rgba(251,191,36,0.5)] border-4 border-amber-400/60 flex flex-col items-center justify-center overflow-hidden p-6 text-center z-10">
          {/* Radiant Sunburst Rays */}
          <div
            className="absolute inset-0 opacity-40 animate-spin"
            style={{
              animationDuration: '25s',
              backgroundImage:
                'repeating-conic-gradient(from 0deg, rgba(251, 191, 36, 0.3) 0deg 15deg, transparent 15deg 30deg)',
            }}
          />

          {/* Warm center glow */}
          <div className="absolute w-96 h-96 rounded-full bg-amber-400/30 blur-3xl pointer-events-none" />

          {/* Samyuktha's Portrait & Birthday Crown */}
          <motion.div
            animate={
              isCinematicOpening
                ? { scale: [0.85, 1.08, 1.02], y: [20, -10, 0] }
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

            {/* Samyuktha's Real Photo Framed in Gold */}
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-tr from-amber-500 via-yellow-200 to-rose-400 shadow-[0_0_40px_rgba(251,191,36,0.8)]">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-stone-900 shadow-inner">
                <img
                  src="/den.jpg"
                  alt="Samyuktha Birthday Star"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: '50% 28%' }}
                />
              </div>
              <div className="absolute -bottom-2 right-4 bg-amber-400 text-stone-950 font-black text-xs px-3 py-1 rounded-full shadow-lg border border-white flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>BIRTHDAY QUEEN</span>
              </div>
            </div>

            {/* Headline Text */}
            <div className="mt-4 text-center">
              <h2 className="font-['Playfair_Display',serif] text-2xl sm:text-4xl font-black text-amber-200 drop-shadow-md">
                HAPPY BIRTHDAY, SAMYUKTHA! 🎂
              </h2>
              <p className="text-rose-200 text-xs sm:text-sm font-medium mt-1">
                Your present has officially opened!
              </p>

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
            TOP WRAPPING LAYER: REALISTIC ORGANIC PAPER TEARING CANVAS
            ===================================================================== */}
        <motion.div
          animate={
            isCinematicOpening
              ? {
                  scale: [1, 0.4],
                  rotateZ: [0, 25],
                  opacity: [1, 0],
                  filter: 'blur(8px)',
                }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-4 sm:inset-8 rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-500/40 z-20 pointer-events-none"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
          />

          {/* Tensile Stretch Wrinkle Effect (While pulling before paper tears) */}
          {isDragging && tensionPoint && dragCurrent && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <radialGradient id="stressGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(254, 240, 138, 0.45)" />
                  <stop offset="50%" stopColor="rgba(244, 63, 94, 0.25)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
              {/* Elastic stress aura */}
              <ellipse
                cx={dragCurrent.x}
                cy={dragCurrent.y}
                rx="28"
                ry="18"
                fill="url(#stressGrad)"
              />
              {/* Radiating tension stress lines */}
              {[-35, -15, 0, 15, 35].map((angle, idx) => {
                const rad = (angle * Math.PI) / 180;
                const len = 35;
                return (
                  <line
                    key={idx}
                    x1={tensionPoint.x}
                    y1={tensionPoint.y}
                    x2={dragCurrent.x + Math.cos(rad) * len}
                    y2={dragCurrent.y + Math.sin(rad) * len}
                    stroke="rgba(255, 255, 255, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="4 2"
                  />
                );
              })}
            </svg>
          )}
        </motion.div>

        {/* =========================================================================
            INVITATION TAG CARD (Initial Screen)
            ========================================================================= */}
        <AnimatePresence>
          {!hasStarted && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7, y: -30 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-40 flex items-center justify-center p-4 pointer-events-auto"
            >
              <div className="relative max-w-md w-full bg-[#fdfbf7] dark:bg-[#181818] text-[#2b1810] dark:text-[#f3f4f6] rounded-2xl p-6 sm:p-8 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] border-2 border-amber-200/90 dark:border-amber-500/30 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-stone-300 border-4 border-amber-700 shadow-md" />
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-amber-800" />

                <div className="flex items-center justify-between border-b border-amber-900/10 dark:border-white/10 pb-4 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 text-xs font-semibold tracking-wider uppercase">
                    <Gift className="w-3.5 h-3.5" /> Special Delivery
                  </span>
                  <span className="text-xs font-mono text-amber-800/80 dark:text-amber-400 tracking-widest">
                    {BIRTHDAY_DATA.giftScreen.tagTo}
                  </span>
                </div>

                <div className="space-y-1 mb-5">
                  <p className="font-['Caveat',cursive] text-4xl sm:text-5xl text-rose-800 dark:text-rose-400 font-bold leading-tight">
                    For Samyuktha (Sam) ❤️
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium">
                    {BIRTHDAY_DATA.giftScreen.introHint}
                  </p>
                </div>

                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 dark:text-white leading-snug mb-3">
                  {BIRTHDAY_DATA.giftScreen.headline}
                </h2>

                <p className="text-xs text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                  Press and drag your hand across the wrapping paper to physically rip and tear it open. Feel the natural resistance and tear through the ribbons!
                </p>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setHasStarted(true);
                    soundEffects.playCutSound(0);
                  }}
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
            TACTILE TEARING PROGRESS BANNER & HELPER
            ========================================================================= */}
        {hasStarted && !isCinematicOpening && (
          <div className="absolute inset-x-0 top-3 sm:top-6 z-40 flex flex-col items-center pointer-events-none px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-stone-950/90 backdrop-blur-md border border-amber-400/50 text-amber-100 px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3 pointer-events-auto"
            >
              <div className="flex items-center gap-1.5 text-amber-400">
                <Hand className="w-4 h-4 animate-pulse" />
                <span className="font-bold text-sm tracking-wider uppercase">
                  Tears: {tearCount} / {maxTears}
                </span>
              </div>
              <div className="h-4 w-px bg-amber-400/30" />
              <span className="text-xs sm:text-sm text-stone-200 font-medium">
                {tearCount === 0
                  ? 'Tear 1/2: Pull across the ribbon to rip the paper open ✋📄'
                  : 'Tear 2/2: Final tear! Pull across to rip the package open! 🎁'}
              </span>
            </motion.div>

            {/* Quick Hand Tear Button (Accessibility & Mobile) */}
            <div className="mt-3 flex flex-wrap justify-center gap-2 pointer-events-auto">
              <span className="text-[11px] text-amber-200/90 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">
                💡 Press and drag across with your hand to rip, or tap:
              </span>
              <button
                onClick={handleQuickTear}
                className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 hover:bg-amber-300 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Hand className="w-3.5 h-3.5" />
                <span>Pull & Rip Paper #{tearCount + 1}!</span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
