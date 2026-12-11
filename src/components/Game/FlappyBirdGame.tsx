import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Trophy, Gamepad2, ArrowUp } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti } from '../../utils/confetti';

interface Pipe {
  x: number;
  topHeight: number;
  bottomHeight: number;
  passed: boolean;
  color: string;
}

export const FlappyBirdGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('den_flappy_high') || '0', 10);
    } catch {
      return 0;
    }
  });
  const [funnyComment, setFunnyComment] = useState<string>('');

  const avatarImgRef = useRef<HTMLImageElement | null>(null);

  // Physics state
  const birdRef = useRef({
    x: 90,
    y: 220,
    velocity: 0,
    radius: 28,
    gravity: 0.36,
    jump: -7.2,
    rotation: 0,
  });

  const pipesRef = useRef<Pipe[]>([]);
  const frameIdRef = useRef<number>(0);
  const lastPipeSpawnRef = useRef<number>(0);
  const gameStateRef = useRef<'idle' | 'playing' | 'gameover'>('idle');
  const scoreRef = useRef<number>(0);

  // Keep state ref in sync
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // Preload Den's face avatar
  useEffect(() => {
    const img = new Image();
    img.src = BIRTHDAY_DATA.recipient.avatarUrl;
    img.onload = () => {
      avatarImgRef.current = img;
    };
    img.onerror = () => {
      // SVG / Illustrated fallback will be used
      avatarImgRef.current = null;
    };
  }, []);

  const getTierComment = (currentScore: number) => {
    const tiers = BIRTHDAY_DATA.gameSection.scoreTiers;
    for (const tier of tiers) {
      if (currentScore >= tier.min && currentScore <= tier.max) {
        return `${tier.emoji} ${tier.message}`;
      }
    }
    return tiers[0].message;
  };

  const startGame = () => {
    setGameState('playing');
    gameStateRef.current = 'playing';
    setScore(0);
    scoreRef.current = 0;
    birdRef.current.y = 220;
    birdRef.current.velocity = 0;
    birdRef.current.rotation = 0;
    pipesRef.current = [];
    lastPipeSpawnRef.current = Date.now();
  };

  const jump = useCallback(() => {
    if (gameStateRef.current === 'idle') {
      startGame();
      return;
    }
    if (gameStateRef.current === 'playing') {
      birdRef.current.velocity = birdRef.current.jump;
      soundEffects.playFlapSound();
    }
  }, []);

  const triggerGameOver = useCallback(() => {
    setGameState('gameover');
    gameStateRef.current = 'gameover';
    soundEffects.playHitSound();

    const finalScore = scoreRef.current;
    setFunnyComment(getTierComment(finalScore));

    if (finalScore > highScore) {
      setHighScore(finalScore);
      try {
        localStorage.setItem('den_flappy_high', finalScore.toString());
      } catch {
        // ignore
      }
      if (finalScore >= 5) {
        fireGrandBirthdayConfetti();
      }
    }
  }, [highScore]);

  // Main 60fps canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 450;
    let height = 550;

    const resize = () => {
      const containerWidth = containerRef.current?.clientWidth || 450;
      width = Math.min(Math.max(containerWidth, 320), 520);
      height = 550;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const candleColors = ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'];

    const render = () => {
      try {
        ctx.clearRect(0, 0, width, height);

        // 1. SKY & PASTEL SUNSET BACKGROUND
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, '#bae6fd');
        sky.addColorStop(0.5, '#fed7aa');
        sky.addColorStop(1, '#fbcfe8');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);

        // Floating fluffy clouds (drift smoothly)
        const cloudOffset = (Date.now() / 40) % (width + 200);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';

        // Cloud 1
        const c1X = (width - cloudOffset);
        ctx.beginPath();
        ctx.arc(c1X, 80, 32, 0, Math.PI * 2);
        ctx.arc(c1X + 35, 70, 42, 0, Math.PI * 2);
        ctx.arc(c1X + 75, 80, 32, 0, Math.PI * 2);
        ctx.fill();

        // Cloud 2
        const c2X = (width * 1.5 - cloudOffset * 0.7) % (width + 200) - 100;
        ctx.beginPath();
        ctx.arc(c2X, 150, 24, 0, Math.PI * 2);
        ctx.arc(c2X + 28, 142, 32, 0, Math.PI * 2);
        ctx.arc(c2X + 58, 150, 24, 0, Math.PI * 2);
        ctx.fill();

        // Ground platform
        const groundHeight = 55;
        const groundY = height - groundHeight;
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, groundY, width, groundHeight);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(0, groundY, width, 6);

        // Festive confetti scalloped rim on ground
        for (let i = 0; i < width; i += 22) {
          ctx.fillStyle = i % 44 === 0 ? '#fb7185' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(i + 11, groundY + 12, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. LOGIC UPDATES
        const bird = birdRef.current;

        if (gameStateRef.current === 'idle') {
          // Gentle idle bobbing motion
          bird.y = 220 + Math.sin(Date.now() / 250) * 14;
          bird.rotation = Math.sin(Date.now() / 250) * 0.1;
        } else if (gameStateRef.current === 'playing') {
          // Physics
          bird.velocity += bird.gravity;
          bird.y += bird.velocity;
          bird.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, bird.velocity / 10));

          // Floor / Ceiling collisions
          if (bird.y + bird.radius >= groundY) {
            bird.y = groundY - bird.radius;
            triggerGameOver();
          }
          if (bird.y - bird.radius <= 0) {
            bird.y = bird.radius;
            bird.velocity = 0;
          }

          // Spawn pipes
          const now = Date.now();
          const spawnInterval = Math.max(1450, 2100 - scoreRef.current * 25);
          if (now - lastPipeSpawnRef.current > spawnInterval) {
            const gap = Math.max(135, 175 - scoreRef.current * 1.5);
            const minH = 60;
            const maxH = groundY - gap - minH;
            const topH = Math.floor(Math.random() * (maxH - minH)) + minH;
            const bottomH = groundY - gap - topH;

            pipesRef.current.push({
              x: width + 20,
              topHeight: topH,
              bottomHeight: bottomH,
              passed: false,
              color: candleColors[pipesRef.current.length % candleColors.length],
            });
            lastPipeSpawnRef.current = now;
          }

          // Move pipes & collision detection
          const pipeSpeed = 2.4 + Math.min(scoreRef.current * 0.04, 2.0);
          const pipeWidth = 56;

          for (let i = pipesRef.current.length - 1; i >= 0; i--) {
            const p = pipesRef.current[i];
            p.x -= pipeSpeed;

            // Score point
            if (!p.passed && p.x + pipeWidth < bird.x) {
              p.passed = true;
              scoreRef.current += 1;
              setScore(scoreRef.current);
              soundEffects.playPointSound();
            }

            // Top pipe collision
            if (
              bird.x + bird.radius > p.x &&
              bird.x - bird.radius < p.x + pipeWidth &&
              bird.y - bird.radius < p.topHeight
            ) {
              triggerGameOver();
            }

            // Bottom pipe collision
            const bottomPipeY = groundY - p.bottomHeight;
            if (
              bird.x + bird.radius > p.x &&
              bird.x - bird.radius < p.x + pipeWidth &&
              bird.y + bird.radius > bottomPipeY
            ) {
              triggerGameOver();
            }

            // Remove off-screen pipes
            if (p.x + pipeWidth < -30) {
              pipesRef.current.splice(i, 1);
            }
          }
        }

        // 3. DRAW CANDLE OBSTACLES
        const pipeWidth = 56;
        pipesRef.current.forEach((p) => {
          // Top Candle Body
          ctx.save();
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, 0, pipeWidth, p.topHeight);
          // Candle wax highlights
          ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.fillRect(p.x + 4, 0, 6, p.topHeight);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.strokeRect(p.x, 0, pipeWidth, p.topHeight);

          // Top candle flame
          const flameSize = 8 + Math.sin(Date.now() / 80) * 1.5;
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(p.x + pipeWidth / 2, p.topHeight + 8, flameSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(p.x + pipeWidth / 2, p.topHeight + 8, flameSize * 0.5, 0, Math.PI * 2);
          ctx.fill();

          // Bottom Candle Body
          const bottomY = groundY - p.bottomHeight;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, bottomY, pipeWidth, p.bottomHeight);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.fillRect(p.x + 4, bottomY, 6, p.bottomHeight);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.strokeRect(p.x, bottomY, pipeWidth, p.bottomHeight);

          // Bottom candle flame
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(p.x + pipeWidth / 2, bottomY - 8, flameSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(p.x + pipeWidth / 2, bottomY - 8, flameSize * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // 4. DRAW DEN (The Birthday Bird!)
        ctx.save();
        ctx.translate(bird.x, bird.y);
        ctx.rotate(bird.rotation);

        // Flapping wings
        const wingFlap = Math.sin(Date.now() / 80) * 9;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.ellipse(-bird.radius + 3, 5, 14, Math.max(3, 8 + wingFlap), -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Golden halo ring
        ctx.beginPath();
        ctx.arc(0, 0, bird.radius + 3, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();

        // Den's Face Circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, bird.radius, 0, Math.PI * 2);
        ctx.clip();

        let drewImage = false;
        if (avatarImgRef.current && avatarImgRef.current.complete && avatarImgRef.current.naturalWidth > 0) {
          try {
            const img = avatarImgRef.current;
            // Crop directly on Den's face with glasses (centered horizontally, upper-third vertically)
            const cropSize = Math.min(img.naturalWidth * 0.85, img.naturalHeight * 0.52);
            const sx = (img.naturalWidth - cropSize) / 2;
            const sy = Math.max(0, img.naturalHeight * 0.18);
            ctx.drawImage(
              img,
              sx,
              sy,
              cropSize,
              cropSize,
              -bird.radius,
              -bird.radius,
              bird.radius * 2,
              bird.radius * 2
            );
            drewImage = true;
          } catch {
            drewImage = false;
          }
        }

        if (!drewImage) {
          // Illustrated Den Face
          ctx.fillStyle = '#fed7aa';
          ctx.fillRect(-bird.radius, -bird.radius, bird.radius * 2, bird.radius * 2);
          // Eyes
          ctx.fillStyle = '#451a03';
          ctx.beginPath();
          ctx.arc(-8, -4, 3.5, 0, Math.PI * 2);
          ctx.arc(8, -4, 3.5, 0, Math.PI * 2);
          ctx.fill();
          // Smile
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 4, 10, 0.1, Math.PI - 0.1, false);
          ctx.stroke();
          // Cheeks
          ctx.fillStyle = 'rgba(244, 63, 94, 0.5)';
          ctx.beginPath();
          ctx.arc(-14, 5, 5, 0, Math.PI * 2);
          ctx.arc(14, 5, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Party Hat
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.moveTo(-13, -bird.radius + 6);
        ctx.lineTo(0, -bird.radius - 22);
        ctx.lineTo(13, -bird.radius + 6);
        ctx.closePath();
        ctx.fill();
        // Party hat stripe
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-7, -bird.radius - 6);
        ctx.lineTo(7, -bird.radius - 6);
        ctx.stroke();
        // Pompom
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, -bird.radius - 22, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // 5. IN-GAME FLOATING SCORE
        if (gameStateRef.current === 'playing') {
          ctx.font = 'bold 42px monospace';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 6;
          ctx.strokeText(`${scoreRef.current}`, width / 2, 65);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(`${scoreRef.current}`, width / 2, 65);
        }
      } catch (err) {
        console.error('Canvas render error caught:', err);
      }

      frameIdRef.current = requestAnimationFrame(render);
    };

    frameIdRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameIdRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [triggerGameOver]);

  // Spacebar control (ignored while typing or before clicking PLAY NOW)
  useEffect(() => {
    const isTypingTarget = (el: EventTarget | null): boolean => {
      const node = el as HTMLElement | null;
      if (!node) return false;
      const tag = node.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || node.isContentEditable;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target) || isTypingTarget(document.activeElement)) {
        return;
      }
      if (e.code === 'Space' && gameStateRef.current === 'playing') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <section id="playtime" className="relative py-24 px-4 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 text-xs font-semibold uppercase tracking-wider mb-3">
          <Gamepad2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Mini-Game: Flying Sam</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          Flying Sam 🐦✨
        </h2>
        <p className="mt-3 text-stone-600 dark:text-stone-200 text-sm sm:text-base leading-relaxed font-normal">
          {BIRTHDAY_DATA.gameSection.subheading}
        </p>
      </div>

      {/* Main Game Frame */}
      <div
        ref={containerRef}
        className="relative max-w-[500px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300/90 bg-[#bae6fd]"
      >
        {/* Game Canvas */}
        <canvas
          ref={canvasRef}
          onClick={jump}
          onTouchStart={(e) => {
            e.preventDefault();
            jump();
          }}
          className="w-full h-[550px] cursor-pointer block select-none touch-none"
        />

        {/* OVERLAY: START SCREEN */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white">
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="w-24 h-24 rounded-full border-4 border-amber-400 overflow-hidden shadow-2xl mb-4 bg-white flex items-center justify-center"
            >
              <img
                src={BIRTHDAY_DATA.recipient.avatarUrl}
                alt="Sam Avatar"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <h3 className="font-['Playfair_Display',serif] text-3xl font-black text-amber-300 drop-shadow-md">
              FLYING SAM! 🐦
            </h3>

            <p className="text-stone-200 text-xs sm:text-sm mt-2 max-w-xs leading-relaxed">
              Tap anywhere or press <kbd className="px-2 py-0.5 rounded bg-stone-800 border border-stone-600 text-amber-300 font-mono text-xs">SPACE</kbd> to flap Sam over the birthday candles!
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-amber-200 bg-black/40 px-3 py-1 rounded-full border border-amber-400/30">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>High Score: {highScore}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={startGame}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 text-stone-950 font-black text-base shadow-2xl flex items-center gap-2 cursor-pointer hover:shadow-rose-500/40"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>PLAY NOW!</span>
            </motion.button>
          </div>
        )}

        {/* OVERLAY: GAME OVER SCREEN */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white">
            <span className="text-5xl animate-bounce">💥</span>

            <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-rose-400 mt-2">
              {BIRTHDAY_DATA.gameSection.gameOverTitle}
            </h3>

            <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xs italic">
              {BIRTHDAY_DATA.gameSection.gameOverSubtitle}
            </p>

            {/* Funny Milestone Commentary */}
            <div className="mt-4 px-4 py-2.5 rounded-2xl bg-amber-500/20 border border-amber-400/50 text-amber-200 text-sm font-semibold max-w-xs">
              {funnyComment}
            </div>

            {/* Scores */}
            <div className="mt-4 flex items-center justify-center gap-6">
              <div className="text-center">
                <p className="text-[10px] uppercase font-mono text-stone-400">Score</p>
                <p className="text-3xl font-black text-white">{score}</p>
              </div>
              <div className="h-8 w-px bg-stone-700" />
              <div className="text-center">
                <p className="text-[10px] uppercase font-mono text-amber-400">Best</p>
                <p className="text-3xl font-black text-amber-400">{highScore}</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-stone-950 font-black text-sm sm:text-base shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>TRY AGAIN</span>
            </motion.button>
          </div>
        )}
      </div>

      {/* Touch Tap / Flap Helper Button for Mobile */}
      <div className="mt-4 flex flex-col items-center gap-2">
        {gameState === 'playing' && (
          <button
            onClick={jump}
            className="w-full max-w-[500px] py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 text-stone-950 font-bold text-base shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer sm:hidden"
          >
            <ArrowUp className="w-5 h-5 animate-bounce" />
            <span>TAP TO FLAP SAM!</span>
          </button>
        )}
        <p className="text-xs text-stone-400 font-mono text-center">
          💡 You can customize Den's flying avatar & score comments in <code className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">src/config/birthdayData.ts</code>
        </p>
      </div>
    </section>
  );
};
