import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Trophy, Gamepad2 } from 'lucide-react';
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

  // Game physics state in refs for smooth 60fps requestAnimationFrame loop
  const birdRef = useRef({
    x: 80,
    y: 200,
    velocity: 0,
    radius: 26,
    gravity: 0.38,
    jump: -7.5,
    rotation: 0,
  });

  const pipesRef = useRef<Pipe[]>([]);
  const frameIdRef = useRef<number>(0);
  const lastPipeSpawnRef = useRef<number>(0);
  const gameStateRef = useRef<'idle' | 'playing' | 'gameover'>('idle');
  const scoreRef = useRef<number>(0);

  // Sync state ref
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // Preload Den's face image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = BIRTHDAY_DATA.recipient.avatarUrl;
    img.onload = () => {
      avatarImgRef.current = img;
    };
    img.onerror = () => {
      // Fallback illustrated avatar will be drawn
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

  const startGame = () => {
    setGameState('playing');
    gameStateRef.current = 'playing';
    setScore(0);
    scoreRef.current = 0;
    birdRef.current.y = 200;
    birdRef.current.velocity = 0;
    birdRef.current.rotation = 0;
    pipesRef.current = [];
    lastPipeSpawnRef.current = Date.now();
  };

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

  // Main canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 450);
    let height = (canvas.height = 550);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = Math.min(canvas.parentElement.clientWidth, 600);
      height = canvas.height = 550;
    };
    window.addEventListener('resize', handleResize);

    const pipeColors = ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. SKY & CLOUDS BACKGROUND
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#bae6fd');
      skyGrad.addColorStop(0.5, '#fed7aa');
      skyGrad.addColorStop(1, '#fbcfe8');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle background clouds & festive confetti dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(80, 90, 40, 0, Math.PI * 2);
      ctx.arc(120, 80, 50, 0, Math.PI * 2);
      ctx.arc(160, 90, 40, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(width - 120, 160, 35, 0, Math.PI * 2);
      ctx.arc(width - 80, 150, 45, 0, Math.PI * 2);
      ctx.fill();

      // Ground banner
      const groundHeight = 55;
      const groundY = height - groundHeight;
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(0, groundY, width, groundHeight);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, groundY, width, 6);

      // Festive grass / party border
      for (let i = 0; i < width; i += 24) {
        ctx.fillStyle = i % 48 === 0 ? '#fb7185' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(i + 12, groundY + 14, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. LOGIC UPDATES WHEN PLAYING
      if (gameStateRef.current === 'playing') {
        const bird = birdRef.current;
        bird.velocity += bird.gravity;
        bird.y += bird.velocity;
        bird.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (bird.velocity / 10)));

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
        const spawnInterval = Math.max(1400, 2000 - scoreRef.current * 25);
        if (now - lastPipeSpawnRef.current > spawnInterval) {
          const gap = Math.max(130, 170 - scoreRef.current * 1.5);
          const minPipeHeight = 60;
          const maxPipeHeight = groundY - gap - minPipeHeight;
          const topH = Math.floor(Math.random() * (maxPipeHeight - minPipeHeight)) + minPipeHeight;
          const bottomH = groundY - gap - topH;

          pipesRef.current.push({
            x: width + 20,
            topHeight: topH,
            bottomHeight: bottomH,
            passed: false,
            color: pipeColors[pipesRef.current.length % pipeColors.length],
          });
          lastPipeSpawnRef.current = now;
        }

        // Move pipes & detect collisions
        const pipeSpeed = 2.4 + Math.min(scoreRef.current * 0.05, 2.0);
        const pipeWidth = 58;

        for (let i = pipesRef.current.length - 1; i >= 0; i--) {
          const p = pipesRef.current[i];
          p.x -= pipeSpeed;

          // Check if bird passed pipe
          if (!p.passed && p.x + pipeWidth < bird.x) {
            p.passed = true;
            scoreRef.current += 1;
            setScore(scoreRef.current);
            soundEffects.playPointSound();
          }

          // Collision detection with top pipe (candle/gift column)
          if (
            bird.x + bird.radius > p.x &&
            bird.x - bird.radius < p.x + pipeWidth &&
            bird.y - bird.radius < p.topHeight
          ) {
            triggerGameOver();
          }

          // Collision with bottom pipe
          const bottomPipeTopY = groundY - p.bottomHeight;
          if (
            bird.x + bird.radius > p.x &&
            bird.x - bird.radius < p.x + pipeWidth &&
            bird.y + bird.radius > bottomPipeTopY
          ) {
            triggerGameOver();
          }

          // Remove off-screen pipes
          if (p.x + pipeWidth < -20) {
            pipesRef.current.splice(i, 1);
          }
        }
      }

      // 3. DRAW PIPES (Styled as giant Birthday Candles & Gift Stacks)
      const pipeWidth = 58;
      pipesRef.current.forEach((p) => {
        // Top Candle / Pipe
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(p.x, 0, pipeWidth, p.topHeight, [0, 0, 12, 12]);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Candle flame on bottom of top pipe
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(p.x + pipeWidth / 2, p.topHeight + 6, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(p.x + pipeWidth / 2, p.topHeight + 6, 4, 0, Math.PI * 2);
        ctx.fill();

        // Bottom Candle / Pipe
        const groundY = height - groundHeight;
        const bottomY = groundY - p.bottomHeight;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(p.x, bottomY, pipeWidth, p.bottomHeight, [12, 12, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Candle flame on top of bottom pipe
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(p.x + pipeWidth / 2, bottomY - 6, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(p.x + pipeWidth / 2, bottomY - 6, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      // 4. DRAW DEN'S FACE (The Birthday Bird!)
      const bird = birdRef.current;
      ctx.save();
      ctx.translate(bird.x, bird.y);
      ctx.rotate(bird.rotation);

      // Flapping angel / party cape wings
      const wingFlap = Math.sin(Date.now() / 90) * 8;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.ellipse(-bird.radius + 2, 6, 12, 6 + wingFlap, -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Outer golden halo / border
      ctx.beginPath();
      ctx.arc(0, 0, bird.radius + 3, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      // Clip circle for Den's face
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, bird.radius, 0, Math.PI * 2);
      ctx.clip();

      if (avatarImgRef.current && avatarImgRef.current.complete) {
        ctx.drawImage(
          avatarImgRef.current,
          -bird.radius,
          -bird.radius,
          bird.radius * 2,
          bird.radius * 2
        );
      } else {
        // Fallback Illustrated Birthday Boy Face
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(-bird.radius, -bird.radius, bird.radius * 2, bird.radius * 2);
        // Eyes
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.arc(-8, -4, 3.5, 0, Math.PI * 2);
        ctx.arc(8, -4, 3.5, 0, Math.PI * 2);
        ctx.fill();
        // Big Birthday Smile
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 4, 10, 0.1, Math.PI - 0.1, false);
        ctx.stroke();
        // Rosy cheeks
        ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
        ctx.beginPath();
        ctx.arc(-14, 5, 5, 0, Math.PI * 2);
        ctx.arc(14, 5, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Birthday Party Hat on top of Den's head!
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.moveTo(-14, -bird.radius + 6);
      ctx.lineTo(0, -bird.radius - 20);
      ctx.lineTo(14, -bird.radius + 6);
      ctx.closePath();
      ctx.fill();
      // Party hat stripes
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, -bird.radius - 6);
      ctx.lineTo(7, -bird.radius - 6);
      ctx.stroke();
      // Pompom on hat tip
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -bird.radius - 20, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 5. IN-GAME FLOATING SCORE
      if (gameStateRef.current === 'playing') {
        ctx.font = 'bold 36px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 6;
        ctx.strokeText(`${scoreRef.current}`, width / 2, 60);
        ctx.fillText(`${scoreRef.current}`, width / 2, 60);
      }

      frameIdRef.current = requestAnimationFrame(render);
    };

    frameIdRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameIdRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [triggerGameOver]);


  // Keyboard controls (Space bar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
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
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Gamepad2 className="w-3.5 h-3.5 text-amber-600" />
          <span>Chapter 3: The Mini-Game</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          {BIRTHDAY_DATA.gameSection.heading}
        </h2>
        <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
          {BIRTHDAY_DATA.gameSection.subheading}
        </p>
      </div>

      {/* Main Game Container */}
      <div
        ref={containerRef}
        className="relative max-w-[500px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300/80 bg-stone-900"
      >
        {/* Game Canvas */}
        <canvas
          ref={canvasRef}
          onClick={jump}
          onTouchStart={(e) => {
            e.preventDefault();
            jump();
          }}
          className="w-full h-[550px] cursor-pointer block touch-none"
        />

        {/* OVERLAY: START SCREEN */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-stone-950/75 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
            <motion.div
              initial={{ scale: 0.8, y: -10 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-20 h-20 rounded-full border-4 border-amber-400 overflow-hidden shadow-xl mb-4 bg-white"
            >
              <img
                src={BIRTHDAY_DATA.recipient.avatarUrl}
                alt="Den"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-amber-300">
              FLYING DEN! 🐦
            </h3>

            <p className="text-stone-300 text-xs sm:text-sm mt-2 max-w-xs leading-relaxed">
              Tap the screen or press <kbd className="px-2 py-0.5 rounded bg-stone-800 border border-stone-600 text-amber-300 font-mono text-xs">SPACE</kbd> to flap Den over the birthday candles!
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-amber-200">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Best Score: {highScore}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-stone-950 font-black text-base shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>START PLAYING</span>
            </motion.button>
          </div>
        )}

        {/* OVERLAY: GAME OVER SCREEN */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-stone-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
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

      {/* Under-game customizer hint for replacing Den's photo */}
      <div className="mt-6 text-center">
        <p className="text-xs text-stone-400 font-mono">
          💡 You can customize Den's flying avatar & score comments in <code className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">src/config/birthdayData.ts</code>
        </p>
      </div>
    </section>
  );
};
