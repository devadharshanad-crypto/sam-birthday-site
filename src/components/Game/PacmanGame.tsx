import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Trophy, Heart, Sparkles, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Zap, Shuffle } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti, firePaperTearParticles, fireHeartBurst } from '../../utils/confetti';
import { BIRTHDAY_DATA } from '../../config/birthdayData';

// ============================================================================
// PAC-MAN MAZE DATA & PROCEDURAL LAYOUTS (19 cols x 21 rows)
// 0: Walkable open corridor (dots eaten)
// 1: Solid blue wall
// 2: Birthday cake dot (+10 pts)
// 3: Super Power Cake (+50 pts, activates Dance Party / Scared Mode)
// 6: Bonus Golden Cupcake (+150 pts)
// ============================================================================

const BASE_MAZES: number[][][] = [
  // MAZE 1: The Grand Birthday Ballroom (100% Reachable, Fully Verified)
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,3,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,3,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,2,1,1,1,1,1,2,1,2,1,1,2,1],
    [1,2,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,1],
    [1,1,1,1,2,1,1,1,0,0,0,1,1,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,1,2,1,0,0,0], // Warp tunnel row 8
    [1,1,1,1,2,1,0,1,1,0,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,0,0,0,1,0,0,2,0,0,0,0], // Warp tunnel row 10
    [1,1,1,1,2,1,0,1,1,1,1,1,0,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,1,2,1,0,0,0], // Warp tunnel row 12
    [1,1,1,1,2,1,0,1,1,1,1,1,0,1,2,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,3,2,1,2,2,2,2,2,0,2,2,2,2,2,1,2,3,1], // Row 16 col 9: Den Spawn (0)
    [1,1,2,1,2,1,2,1,1,1,1,1,2,1,2,1,2,1,1],
    [1,2,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,2,1,2,1,1,1,1,1,1,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],

  // MAZE 2: The Midnight Celebration Labyrinth
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,3,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,3,1],
    [1,2,1,1,2,1,2,1,2,1,2,1,2,1,2,1,1,2,1],
    [1,2,1,1,2,2,2,1,2,2,2,1,2,2,2,1,1,2,1],
    [1,2,2,2,2,1,1,1,2,1,2,1,1,1,2,2,2,2,1],
    [1,1,1,2,1,1,0,0,2,1,2,0,0,1,1,2,1,1,1],
    [1,2,2,2,2,2,2,1,2,2,2,1,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,0,1,1,2,1,1,1,1,2,1],
    [0,0,0,0,2,1,2,0,0,0,0,0,2,1,2,0,0,0,0],
    [1,1,1,1,2,1,0,1,1,0,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,0,0,0,1,0,0,2,0,0,0,0],
    [1,1,1,1,2,1,0,1,1,1,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,1,2,0,0,0,0,0,2,1,2,0,0,0,0],
    [1,1,1,1,2,1,2,1,1,1,1,1,2,1,2,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,3,2,1,2,2,2,2,2,0,2,2,2,2,2,1,2,3,1],
    [1,1,2,1,2,1,2,1,1,1,1,1,2,1,2,1,2,1,1],
    [1,2,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,2,1,2,1,1,1,1,1,1,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],

  // MAZE 3: The Confetti Plaza
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,1],
    [1,2,1,1,1,2,1,1,1,1,1,1,1,2,1,1,1,2,1],
    [1,2,1,0,1,2,2,2,2,1,2,2,2,2,1,0,1,2,1],
    [1,2,1,1,1,2,1,1,2,1,2,1,1,2,1,1,1,2,1],
    [1,2,2,2,2,2,1,2,2,2,2,2,1,2,2,2,2,2,1],
    [1,1,1,1,2,1,1,2,1,0,1,2,1,1,2,1,1,1,1],
    [0,0,0,1,2,1,2,2,1,0,1,2,2,1,2,1,0,0,0],
    [1,1,1,1,2,1,2,0,0,0,0,0,2,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,1,0,1,1,0,0,2,0,0,0,0],
    [1,1,1,1,2,1,0,1,0,0,0,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,1,0,1,1,1,1,1,0,1,2,0,0,0,0],
    [1,1,1,1,2,1,2,0,0,0,0,0,2,1,2,1,1,1,1],
    [1,2,2,2,2,1,2,1,1,1,1,1,2,1,2,2,2,2,1],
    [1,2,1,1,2,2,2,2,2,1,2,2,2,2,2,1,1,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,3,2,2,2,2,2,2,2,0,2,2,2,2,2,2,2,3,1],
    [1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1],
    [1,2,2,2,1,2,2,2,2,1,2,2,2,2,1,2,2,2,1],
    [1,2,1,1,1,1,1,1,2,1,2,1,1,1,1,1,1,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
];

interface FriendGhost {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  tileX: number;
  tileY: number;
  targetTileX: number;
  targetTileY: number;
  dirX: number;
  dirY: number;
  speed: number;
  personality: 'chaser' | 'ambusher' | 'flanker' | 'wildcard';
  isScared: boolean;
  isEaten: boolean;
  eatenTimer: number;
}

export const PacmanGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const denFaceImgRef = useRef<HTMLImageElement | null>(null);

  // Preload Den's face image for the Pac-Man character
  useEffect(() => {
    const img = new Image();
    img.src = '/den-face.png';
    img.onload = () => {
      denFaceImgRef.current = img;
    };
  }, []);

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover' | 'victory'>('idle');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('den_pacman_high') || '0', 10);
    } catch {
      return 0;
    }
  });
  const [lives, setLives] = useState<number>(3);
  const [round, setRound] = useState<number>(1);
  const [roundModifier, setRoundModifier] = useState<string>('Warm-Up Round');
  const [scaredTimeLeft, setScaredTimeLeft] = useState<number>(0);
  const [bonusNotification, setBonusNotification] = useState<string | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<{ name: string; text: string } | null>(null);

  // Grid constants
  const cols = 19;
  const rows = 21;
  const tileSize = 22;

  // Active grid matrix
  const gridRef = useRef<number[][]>([]);
  const dotsRemainingRef = useRef<number>(0);

  // Player state: Discrete tile-to-tile movement engine
  const playerRef = useRef({
    x: 9,
    y: 16,
    tileX: 9,
    tileY: 16,
    targetTileX: 9,
    targetTileY: 16,
    dirX: 0,
    dirY: 0,
    nextDirX: 0,
    nextDirY: 0,
    speed: 0.052, // Balanced, comfortable arcade pace
    mouthAngle: 0.2,
    mouthDir: 1,
  });

  // Friends / Ghosts state: Deva & Harshini
  const friendsRef = useRef<FriendGhost[]>([
    {
      id: 'deva',
      name: 'Deva',
      color: '#f43f5e', // Vibrant Rose / Red
      x: 9,
      y: 8,
      tileX: 9,
      tileY: 8,
      targetTileX: 9,
      targetTileY: 8,
      dirX: -1,
      dirY: 0,
      speed: 0.038, // Noticeably slower than Den
      personality: 'chaser',
      isScared: false,
      isEaten: false,
      eatenTimer: 0,
    },
    {
      id: 'harshini',
      name: 'Harshini',
      color: '#a855f7', // Vibrant Purple / Violet
      x: 8,
      y: 8,
      tileX: 8,
      tileY: 8,
      targetTileX: 8,
      targetTileY: 8,
      dirX: 1,
      dirY: 0,
      speed: 0.038,
      personality: 'ambusher',
      isScared: false,
      isEaten: false,
      eatenTimer: 0,
    },
  ]);

  const powerCakeTimerRef = useRef<number>(0);
  const deathFreezeTimerRef = useRef<number>(0);
  const frameIdRef = useRef<number>(0);
  const gameStateRef = useRef<'idle' | 'playing' | 'gameover' | 'victory'>('idle');

  // Sync state
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // Procedural maze setup
  const initProceduralMaze = useCallback((newRound: number) => {
    const mazeIndex = (newRound - 1) % BASE_MAZES.length;
    const base = BASE_MAZES[mazeIndex];

    const grid: number[][] = base.map((row, rIdx) =>
      row.map((cell) => {
        if (cell === 3) return 3;
        if (cell === 2) {
          // 2.5% chance of bonus cupcake
          if (Math.random() < 0.025 && rIdx > 4 && rIdx < 17) return 6;
          return 2;
        }
        return cell;
      })
    );

    let count = 0;
    grid.forEach((row) =>
      row.forEach((cell) => {
        if (cell === 2 || cell === 3 || cell === 6) count++;
      })
    );

    gridRef.current = grid;
    dotsRemainingRef.current = count;

    // Reset player position cleanly to open corridor
    playerRef.current.x = 9;
    playerRef.current.y = 16;
    playerRef.current.tileX = 9;
    playerRef.current.tileY = 16;
    playerRef.current.targetTileX = 9;
    playerRef.current.targetTileY = 16;
    playerRef.current.dirX = 0;
    playerRef.current.dirY = 0;
    playerRef.current.nextDirX = 0;
    playerRef.current.nextDirY = 0;
    playerRef.current.speed = 0.052;

    // Reset friends cleanly to open central corridor (Deva & Harshini)
    const starts = [
      { x: 9, y: 8, dx: -1, dy: 0 },
      { x: 8, y: 8, dx: 1, dy: 0 },
    ];

    friendsRef.current.forEach((f, idx) => {
      const s = starts[idx] || starts[0];
      f.x = s.x;
      f.y = s.y;
      f.tileX = s.x;
      f.tileY = s.y;
      f.targetTileX = s.x;
      f.targetTileY = s.y;
      f.dirX = s.dx;
      f.dirY = s.dy;
      f.speed = 0.038 + Math.min(newRound * 0.002, 0.012);
      f.isScared = false;
      f.isEaten = false;
      f.eatenTimer = 0;
    });

    deathFreezeTimerRef.current = 0;

    const modifiers = [
      'Warm-Up Round ✨',
      'Cake Rush: Double Treats! 🍰',
      'Confetti Sprint: Extra Speed! ⚡',
      'Friends Gathering: Party Mode! 🏃‍♀️',
    ];
    setRoundModifier(modifiers[(newRound - 1) % modifiers.length]);
  }, []);

  // Start / Restart Game
  const startNewGame = useCallback(() => {
    setScore(0);
    setLives(3);
    setRound(1);
    setGameState('playing');
    gameStateRef.current = 'playing';
    initProceduralMaze(1);
    soundEffects.playLevelWinSound();
  }, [initProceduralMaze]);

  const advanceNextRound = useCallback(() => {
    const nextRound = round + 1;
    setRound(nextRound);
    initProceduralMaze(nextRound);
    setGameState('playing');
    gameStateRef.current = 'playing';
    soundEffects.playLevelWinSound();
    fireGrandBirthdayConfetti();
  }, [round, initProceduralMaze]);

  // Set directional input (only moves when game is actively playing)
  const setDirection = useCallback((dx: number, dy: number) => {
    if (gameStateRef.current !== 'playing') {
      return;
    }
    playerRef.current.nextDirX = dx;
    playerRef.current.nextDirY = dy;
  }, []);

  // Keyboard controls (ignored while typing or when game hasn't started)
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
      if (gameStateRef.current !== 'playing') {
        return;
      }

      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        setDirection(0, -1);
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        setDirection(0, 1);
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        e.preventDefault();
        setDirection(1, 0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setDirection]);

  // Main 60fps game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = cols * tileSize;
    canvas.height = rows * tileSize;

    // Strict wall check: only solid tiles '1' are walls.
    // Warp tunnel rows 8, 10, 12 allow passing off screen!
    const isWall = (gridX: number, gridY: number) => {
      if (gridY === 8 || gridY === 10 || gridY === 12) {
        if (gridX < 0 || gridX >= cols) return false; // Allowed warp tunnel
      }
      if (gridY < 0 || gridY >= rows) return true;
      if (gridX < 0 || gridX >= cols) return true;
      return gridRef.current[gridY]?.[gridX] === 1;
    };

    const render = () => {
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. DRAW MAZE TILES
        const grid = gridRef.current;
        if (grid.length > 0) {
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const cell = grid[r][c];
              const x = c * tileSize;
              const y = r * tileSize;

              if (cell === 1) {
                // Neon Indigo Wall with rounded inner styling
                ctx.fillStyle = '#1e1b4b';
                ctx.fillRect(x, y, tileSize, tileSize);
                ctx.strokeStyle = '#6366f1';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
              } else if (cell === 2) {
                // Birthday Cake Dot
                ctx.fillStyle = '#fde047';
                ctx.beginPath();
                ctx.arc(x + tileSize / 2, y + tileSize / 2, 3, 0, Math.PI * 2);
                ctx.fill();
              } else if (cell === 3) {
                // Super Power Cake (Energizer)
                const pulse = Math.sin(Date.now() / 150) * 2;
                ctx.fillStyle = '#f43f5e';
                ctx.beginPath();
                ctx.arc(x + tileSize / 2, y + tileSize / 2, 6.5 + pulse, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(x + tileSize / 2, y + tileSize / 2, 3, 0, Math.PI * 2);
                ctx.fill();
              } else if (cell === 6) {
                // Bonus Golden Cupcake
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('🧁', x + tileSize / 2, y + tileSize / 2);
              }
            }
          }
        }

        // 2. PLAYER TILE-TO-TILE ADVANCEMENT (NEVER CUTS CORNERS)
        if (gameStateRef.current === 'playing') {
          // Check death freeze / hit pause
          if (deathFreezeTimerRef.current > 0) {
            if (Date.now() >= deathFreezeTimerRef.current) {
              // Hit pause finished: reset positions cleanly and resume action
              deathFreezeTimerRef.current = 0;
              playerRef.current.x = 9;
              playerRef.current.y = 16;
              playerRef.current.tileX = 9;
              playerRef.current.tileY = 16;
              playerRef.current.targetTileX = 9;
              playerRef.current.targetTileY = 16;
              playerRef.current.dirX = 0;
              playerRef.current.dirY = 0;
              playerRef.current.nextDirX = 0;
              playerRef.current.nextDirY = 0;

              friendsRef.current.forEach((fr, idx) => {
                const sx = idx === 0 ? 9 : 8;
                fr.x = sx;
                fr.y = 8;
                fr.tileX = sx;
                fr.tileY = 8;
                fr.targetTileX = sx;
                fr.targetTileY = 8;
                fr.dirX = idx === 0 ? -1 : 1;
                fr.dirY = 0;
                fr.isScared = false;
                fr.isEaten = false;
                fr.eatenTimer = 0;
              });
            }
          } else {
            // Normal Player Advancement when not frozen
            const p = playerRef.current;

            // Instant Reverse Direction Check
            if (p.nextDirX === -p.dirX && p.nextDirY === -p.dirY && (p.nextDirX !== 0 || p.nextDirY !== 0)) {
              p.dirX = p.nextDirX;
              p.dirY = p.nextDirY;
              p.nextDirX = 0;
              p.nextDirY = 0;
              const tempX = p.tileX;
              const tempY = p.tileY;
              p.tileX = p.targetTileX;
              p.tileY = p.targetTileY;
              p.targetTileX = tempX;
              p.targetTileY = tempY;
            }

            // If at target tile, choose next tile
            if (p.tileX === p.targetTileX && p.tileY === p.targetTileY) {
              // Check queued direction first
              if (p.nextDirX !== 0 || p.nextDirY !== 0) {
                const checkX = (p.tileX + p.nextDirX + cols) % cols;
                const checkY = p.tileY + p.nextDirY;
                if (!isWall(checkX, checkY)) {
                  p.dirX = p.nextDirX;
                  p.dirY = p.nextDirY;
                  p.nextDirX = 0;
                  p.nextDirY = 0;
                }
              }

              // Move in current direction if open
              if (p.dirX !== 0 || p.dirY !== 0) {
                const nextTileX = (p.tileX + p.dirX + cols) % cols;
                const nextTileY = p.tileY + p.dirY;
                if (!isWall(nextTileX, nextTileY)) {
                  p.targetTileX = nextTileX;
                  p.targetTileY = nextTileY;
                } else {
                  p.dirX = 0;
                  p.dirY = 0; // Stopped at wall
                }
              }
            }

            // Advance towards target tile
            if (p.tileX !== p.targetTileX || p.tileY !== p.targetTileY) {
              const dx = p.targetTileX - p.x;
              const dy = p.targetTileY - p.y;
              const dist = Math.hypot(dx, dy);

              if (dist <= p.speed || dist > 2) {
                // Reached target tile (or wrapped around tunnel)
                p.x = p.targetTileX;
                p.y = p.targetTileY;
                p.tileX = p.targetTileX;
                p.tileY = p.targetTileY;

                // Eat items on newly reached tile
                if (grid[p.tileY]?.[p.tileX] === 2) {
                  grid[p.tileY][p.tileX] = 0;
                  dotsRemainingRef.current -= 1;
                  setScore((s) => s + 10);
                  soundEffects.playChompSound();
                } else if (grid[p.tileY]?.[p.tileX] === 3) {
                  grid[p.tileY][p.tileX] = 0;
                  dotsRemainingRef.current -= 1;
                  setScore((s) => s + 50);
                  soundEffects.playPowerPelletSound();
                  powerCakeTimerRef.current = Date.now() + 8000;
                  friendsRef.current.forEach((f) => {
                    if (!f.isEaten) f.isScared = true;
                  });
                  setBonusNotification('🎉 Sugar Rush! Tag your friends!');
                  setTimeout(() => setBonusNotification(null), 2500);
                } else if (grid[p.tileY]?.[p.tileX] === 6) {
                  grid[p.tileY][p.tileX] = 0;
                  setScore((s) => s + 150);
                  soundEffects.playPointSound();
                  firePaperTearParticles(0.5, 0.5);
                  setBonusNotification('🧁 Bonus Cupcake! +150');
                  setTimeout(() => setBonusNotification(null), 2000);
                }

                // Check round win
                if (dotsRemainingRef.current <= 0) {
                  setGameState('victory');
                  gameStateRef.current = 'victory';
                  soundEffects.playLevelWinSound();
                  fireGrandBirthdayConfetti();
                }
              } else {
                p.x += (dx / dist) * p.speed;
                p.y += (dy / dist) * p.speed;
              }
            }
          }

          // Power Cake Timer
          if (powerCakeTimerRef.current > 0) {
            const timeLeft = Math.max(0, Math.ceil((powerCakeTimerRef.current - Date.now()) / 1000));
            setScaredTimeLeft(timeLeft);
            if (Date.now() > powerCakeTimerRef.current) {
              powerCakeTimerRef.current = 0;
              setScaredTimeLeft(0);
              friendsRef.current.forEach((f) => {
                f.isScared = false;
                f.isEaten = false; // Restore active threat immediately!
              });
            }
          }
        }

        // Draw Player (Den) - Featuring Den's Real Photo Face!
        const p = playerRef.current;
        const px = p.x * tileSize + tileSize / 2;
        const py = p.y * tileSize + tileSize / 2;
        const radius = 10;

        ctx.save();
        ctx.translate(px, py);

        let angle = 0;
        if (p.dirX === 1) angle = 0;
        if (p.dirX === -1) angle = Math.PI;
        if (p.dirY === 1) angle = Math.PI / 2;
        if (p.dirY === -1) angle = -Math.PI / 2;

        p.mouthAngle += 0.08 * p.mouthDir;
        if (p.mouthAngle > 0.45 || p.mouthAngle < 0.05) p.mouthDir *= -1;

        // Hit / Caught Animation if death freeze is active
        if (deathFreezeTimerRef.current > 0) {
          ctx.save();
          const flash = Math.floor(Date.now() / 80) % 2 === 0;
          ctx.shadowColor = '#ef4444';
          ctx.shadowBlur = 18;
          ctx.strokeStyle = flash ? '#ef4444' : '#f59e0b';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(0, 0, radius + 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Sugar Rush glowing aura
        if (powerCakeTimerRef.current > 0) {
          ctx.save();
          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 12;
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, radius + 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Golden Outer Ring / Halo
        ctx.beginPath();
        ctx.arc(0, 0, radius + 1.2, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();

        // Den's Face Circular Photo Avatar
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.clip();

        if (denFaceImgRef.current && denFaceImgRef.current.complete && denFaceImgRef.current.naturalWidth > 0) {
          try {
            ctx.drawImage(denFaceImgRef.current, -radius, -radius, radius * 2, radius * 2);
          } catch {
            ctx.fillStyle = '#fed7aa';
            ctx.fill();
          }
        } else {
          ctx.fillStyle = '#fed7aa';
          ctx.fill();
        }
        ctx.restore();

        // Pac-Man Chomp Mouth Slice (chomps in travel direction!)
        if (p.dirX !== 0 || p.dirY !== 0) {
          ctx.save();
          ctx.rotate(angle);
          ctx.fillStyle = '#0c0a20'; // matches dark maze background
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, radius + 2, -p.mouthAngle, p.mouthAngle, false);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Mini Birthday Crown on Den's head
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(-4, -radius + 1);
        ctx.lineTo(-6, -radius - 4);
        ctx.lineTo(-2, -radius - 2);
        ctx.lineTo(0, -radius - 5);
        ctx.lineTo(2, -radius - 2);
        ctx.lineTo(6, -radius - 4);
        ctx.lineTo(4, -radius + 1);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Golden Ring outline
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();

        // 3. FRIENDS TILE-TO-TILE INTELLIGENT NAVIGATION (DEVA & HARSHINI)
        const friends = friendsRef.current;
        friends.forEach((f) => {
          if (gameStateRef.current === 'playing') {
            // Check ghost revival if recovery timer elapsed
            if (f.isEaten && Date.now() > f.eatenTimer) {
              f.isEaten = false;
              f.isScared = powerCakeTimerRef.current > 0;
            }

            // Only advance friends if not frozen in death animation
            if (deathFreezeTimerRef.current === 0) {
              const currentSpeed = f.isScared ? 0.024 : f.speed;

              // When friend reaches target tile, choose next tile from available corridors
              if (f.tileX === f.targetTileX && f.tileY === f.targetTileY) {
                // Available moves from (tileX, tileY)
                const moves = [
                  { dx: 0, dy: -1 },
                  { dx: 0, dy: 1 },
                  { dx: -1, dy: 0 },
                  { dx: 1, dy: 0 },
                ].filter((m) => {
                  const nextX = (f.tileX + m.dx + cols) % cols;
                  const nextY = f.tileY + m.dy;
                  // Never hit a wall!
                  if (isWall(nextX, nextY)) return false;
                  // Exclude 180-degree reverse unless dead end
                  if (m.dx === -f.dirX && m.dy === -f.dirY) return false;
                  return true;
                });

                // Fallback for dead ends: allow reverse
                const validMoves =
                  moves.length > 0
                    ? moves
                    : [
                        { dx: -f.dirX, dy: -f.dirY },
                      ].filter((m) => !isWall((f.tileX + m.dx + cols) % cols, f.tileY + m.dy));

                if (validMoves.length > 0) {
                  // Calculate target tile according to friend personality
                  let targetX = p.tileX;
                  let targetY = p.tileY;

                  if (f.isScared) {
                    // Run away from Den in Sugar Rush mode!
                    targetX = (cols - 1 - p.tileX);
                    targetY = (rows - 1 - p.tileY);
                  } else if (f.personality === 'ambusher') {
                    // Harshini anticipates Den's path (4 tiles ahead)
                    targetX = (p.tileX + p.dirX * 4 + cols) % cols;
                    targetY = p.tileY + p.dirY * 4;
                  } else {
                    // Deva persistently chases Den's trail
                    targetX = p.tileX;
                    targetY = p.tileY;
                  }

                  // Choose valid move that minimizes distance to target
                  let bestMove = validMoves[0];
                  let bestDist = Infinity;
                  validMoves.forEach((m) => {
                    const nx = (f.tileX + m.dx + cols) % cols;
                    const ny = f.tileY + m.dy;
                    const d = Math.hypot(nx - targetX, ny - targetY);
                    if (d < bestDist) {
                      bestDist = d;
                      bestMove = m;
                    }
                  });

                  f.dirX = bestMove.dx;
                  f.dirY = bestMove.dy;
                  f.targetTileX = (f.tileX + f.dirX + cols) % cols;
                  f.targetTileY = f.tileY + f.dirY;
                }
              }

              // Advance friend smoothly along corridor towards target tile
              if (f.tileX !== f.targetTileX || f.tileY !== f.targetTileY) {
                const dx = f.targetTileX - f.x;
                const dy = f.targetTileY - f.y;
                const dist = Math.hypot(dx, dy);

                if (dist <= currentSpeed || dist > 2) {
                  f.x = f.targetTileX;
                  f.y = f.targetTileY;
                  f.tileX = f.targetTileX;
                  f.tileY = f.targetTileY;
                } else {
                  f.x += (dx / dist) * currentSpeed;
                  f.y += (dy / dist) * currentSpeed;
                }
              }

              // ==============================================================
              // MULTI-LAYER AIRTIGHT COLLISION DETECTION (NEVER MISSES)
              // ==============================================================
              // 1. Calculate distance with tunnel wrapping
              let cdx = Math.abs(f.x - p.x);
              if (p.tileY === 8 || p.tileY === 10 || p.tileY === 12) {
                cdx = Math.min(cdx, cols - cdx);
              }
              const cdy = Math.abs(f.y - p.y);
              const distToPlayer = Math.hypot(cdx, cdy);

              // 2. Direct radius proximity overlap (circles are ~10px + 9px = 19px ~= 0.86 tiles)
              const circleOverlap = distToPlayer < 0.95;

              // 3. Same corridor tile occupancy
              const sameTileOverlap =
                (p.tileX === f.tileX && p.tileY === f.tileY && distToPlayer < 1.25) ||
                (Math.round(p.x) === Math.round(f.x) && Math.round(p.y) === Math.round(f.y) && distToPlayer < 1.15);

              // 4. Head-on corridor crossing (entities passing each other in opposite directions)
              const headOnHorizontal =
                Math.abs(p.y - f.y) < 0.45 &&
                ((p.dirX !== 0 && f.dirX === -p.dirX && cdx < 1.2) ||
                 (p.tileX === f.targetTileX && p.targetTileX === f.tileX && p.tileY === f.tileY));

              const headOnVertical =
                Math.abs(p.x - f.x) < 0.45 &&
                ((p.dirY !== 0 && f.dirY === -p.dirY && cdy < 1.2) ||
                 (p.tileY === f.targetTileY && p.targetTileY === f.tileY && p.tileX === f.tileX));

              const isColliding = circleOverlap || sameTileOverlap || headOnHorizontal || headOnVertical;

              if (isColliding) {
                if (f.isScared && !f.isEaten) {
                  // Den tags friend in Sugar Rush mode!
                  f.isEaten = true;
                  f.isScared = false;
                  f.eatenTimer = Date.now() + 3000; // Recovers after 3 seconds
                  f.x = f.name === 'Deva' ? 9 : 8;
                  f.y = 8;
                  f.tileX = Math.round(f.x);
                  f.tileY = 8;
                  f.targetTileX = f.tileX;
                  f.targetTileY = 8;
                  setScore((s) => s + 200);
                  soundEffects.playGhostEatSound();
                  fireHeartBurst(0.5, 0.4);
                  setBonusNotification(`✨ Sam tagged ${f.name}! +200`);
                  const catchPhrases = [
                    `You caught me, Sam! 🎉`,
                    `Sugar rush too strong! ⚡`,
                    `Happy Birthday, Queen! 🎂`,
                  ];
                  const text = catchPhrases[Math.floor(Math.random() * catchPhrases.length)];
                  setActiveSpeech({ name: f.name, text });
                  setTimeout(() => setBonusNotification(null), 2000);
                  setTimeout(() => setActiveSpeech(null), 2500);
                } else if (!f.isScared && !f.isEaten) {
                  // Sam caught by friend (Deva or Harshini)
                  soundEffects.playPacDeathSound();
                  deathFreezeTimerRef.current = Date.now() + 900; // 900ms visual hit pause

                  const bumpsPhrases = [
                    `Birthday bumps, Sam! 💥😂`,
                    `Time for birthday bumps! 🎂👊`,
                    `Count the birthday bumps! 💥🎉`,
                  ];
                  const text = bumpsPhrases[Math.floor(Math.random() * bumpsPhrases.length)];
                  setActiveSpeech({ name: f.name, text });
                  setTimeout(() => setActiveSpeech(null), 2500);

                  setLives((l) => {
                    const remaining = l - 1;
                    if (remaining <= 0) {
                      setGameState('gameover');
                      gameStateRef.current = 'gameover';
                    }
                    return remaining;
                  });
                }
              }
            }
          }

          // Draw Friend Ghost (Always 100% on Corridor Track!)
          const gx = f.x * tileSize + tileSize / 2;
          const gy = f.y * tileSize + tileSize / 2;

          ctx.save();
          ctx.translate(gx, gy);

          // If friend is eaten, draw only retro floating eyes returning to home base
          if (f.isEaten) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-3, -2, 3.5, 0, Math.PI * 2);
            ctx.arc(3, -2, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(-3 + f.dirX * 1.5, -2 + f.dirY * 1.5, 1.8, 0, Math.PI * 2);
            ctx.arc(3 + f.dirX * 1.5, -2 + f.dirY * 1.5, 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            return;
          }

          // Body Color
          ctx.fillStyle = f.isScared
            ? scaredTimeLeft <= 2 && Math.floor(Date.now() / 200) % 2 === 0
              ? '#ffffff'
              : '#38bdf8'
            : f.color;

          // Ghost Dome & Skirt
          ctx.beginPath();
          ctx.arc(0, -2, 9, Math.PI, 0, false);
          ctx.lineTo(9, 7);
          const wave = Math.sin(Date.now() / 100 + gx) * 2;
          ctx.lineTo(6, 5 + wave);
          ctx.lineTo(3, 7);
          ctx.lineTo(0, 5 - wave);
          ctx.lineTo(-3, 7);
          ctx.lineTo(-6, 5 + wave);
          ctx.lineTo(-9, 7);
          ctx.closePath();
          ctx.fill();

          // Eyes
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-3, -3, 3, 0, Math.PI * 2);
          ctx.arc(3, -3, 3, 0, Math.PI * 2);
          ctx.fill();

          // Pupils
          ctx.fillStyle = f.isScared ? '#f43f5e' : '#1e1b4b';
          ctx.beginPath();
          ctx.arc(-3 + f.dirX * 1.5, -3 + f.dirY * 1.5, 1.5, 0, Math.PI * 2);
          ctx.arc(3 + f.dirX * 1.5, -3 + f.dirY * 1.5, 1.5, 0, Math.PI * 2);
          ctx.fill();

          // Clean Friend Name Tag
          ctx.font = 'bold 9px sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.strokeText(f.name, 0, -13);
          ctx.fillText(f.name, 0, -13);

          ctx.restore();
        });
      } catch (err) {
        console.error('Pacman render error:', err);
      }

      frameIdRef.current = requestAnimationFrame(render);
    };

    frameIdRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameIdRef.current);
    };
  }, [round, scaredTimeLeft]);

  // Save High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      try {
        localStorage.setItem('den_pacman_high', score.toString());
      } catch {}
    }
  }, [score, highScore]);

  return (
    <section id="pacman" className="relative py-20 px-4 max-w-4xl mx-auto">
      {/* Playtime Intro Heading before Arcade Games */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          {BIRTHDAY_DATA.gameSection.heading}
        </h2>
      </div>

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-300 border border-rose-300 dark:border-rose-500/40 text-xs font-bold uppercase tracking-wider mb-2">
          <Zap className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 animate-bounce" />
          <span>NEW GAME • RETRO ARCADE EDITION</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-black text-stone-900 dark:text-white tracking-tight">
          Pac-Man: Escape Your Friends! 🏃‍♀️💨
        </h2>
        <p className="mt-2 text-stone-600 dark:text-stone-200 text-xs sm:text-base leading-relaxed font-normal">
          Deva & Harshini are chasing Sam to give her birthday bumps! Collect all the birthday treats and outsmart them!
        </p>
      </div>

      {/* Main Game Card */}
      <div className="relative max-w-[450px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-400/90 bg-[#0c0a20] p-4">
        {/* Status HUD Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-indigo-950/60 rounded-2xl border border-indigo-500/30 mb-3 text-white text-xs">
          <div>
            <p className="text-[10px] uppercase font-mono text-indigo-300">Score</p>
            <p className="text-xl font-black text-amber-300">{score}</p>
          </div>

          <div className="text-center">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-black uppercase">
              <Shuffle className="w-3 h-3" /> Round {round}
            </span>
            <p className="text-[9px] text-indigo-200 mt-0.5 truncate max-w-[120px]">{roundModifier}</p>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase font-mono text-indigo-300">Lives</p>
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${i < lives ? 'text-rose-500 fill-rose-500' : 'text-stone-700'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Notification Banner */}
        <AnimatePresence>
          {bonusNotification && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-20 inset-x-8 z-30 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-xs py-1.5 px-3 rounded-full text-center shadow-lg border border-yellow-200"
            >
              {bonusNotification}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Speech Bubble */}
        <AnimatePresence>
          {activeSpeech && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-28 left-1/2 -translate-x-1/2 z-30 bg-white text-stone-950 font-bold text-xs py-1 px-3.5 rounded-full shadow-xl border-2 border-amber-400 whitespace-nowrap"
            >
              💬 {activeSpeech.name}: "{activeSpeech.text}"
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Canvas Container */}
        <div className="relative flex justify-center bg-black rounded-2xl overflow-hidden border border-indigo-900/60 shadow-inner">
          <canvas
            ref={canvasRef}
            className="block max-w-full h-auto cursor-pointer touch-none"
          />

          {/* OVERLAY: START SCREEN */}
          {gameState === 'idle' && (
            <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl animate-bounce">🏃‍♀️</span>
                <span className="text-xl">💨</span>
                <span className="text-2xl">👻</span>
                <span className="text-2xl">👻</span>
              </div>

              <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-amber-300">
                ESCAPE YOUR FRIENDS!
              </h3>

              <p className="text-stone-300 text-xs mt-2 max-w-xs leading-relaxed">
                Use Arrow Keys, WASD, or on-screen buttons to guide Sam. Collect all the cake slices before Deva & Harshini catch you!
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-amber-200 bg-white/10 px-3 py-1 rounded-full">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>High Score: {highScore}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startNewGame}
                className="mt-6 px-7 py-3 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500 text-stone-950 font-black text-sm shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>START ESCAPING!</span>
              </motion.button>
            </div>
          )}

          {/* OVERLAY: GAME OVER SCREEN */}
          {gameState === 'gameover' && (
            <div className="absolute inset-0 bg-stone-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <span className="text-4xl animate-bounce">🎂 Birthday Bumps! 😂</span>

              <h3 className="font-['Playfair_Display',serif] text-2xl font-black text-rose-400 mt-2">
                Deva & Harshini Caught You!
              </h3>

              <p className="text-stone-300 text-xs mt-1 max-w-xs italic">
                They caught Sam for the legendary birthday bumps! 💥🎂
              </p>

              <div className="mt-4 flex items-center gap-6">
                <div>
                  <p className="text-[10px] uppercase font-mono text-stone-400">Score</p>
                  <p className="text-2xl font-black text-white">{score}</p>
                </div>
                <div className="h-6 w-px bg-stone-700" />
                <div>
                  <p className="text-[10px] uppercase font-mono text-amber-400">Best</p>
                  <p className="text-2xl font-black text-amber-400">{highScore}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startNewGame}
                className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-stone-950 font-black text-sm shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>PLAY NEW PROCEDURAL MAZE</span>
              </motion.button>
            </div>
          )}

          {/* OVERLAY: VICTORY SCREEN */}
          {gameState === 'victory' && (
            <div className="absolute inset-0 bg-stone-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <span className="text-5xl animate-bounce">🏆</span>

              <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-amber-300 mt-2">
                ROUND {round} CLEARED!
              </h3>

              <p className="text-emerald-300 text-xs mt-1 font-semibold">
                Sam collected all the birthday treats! Outstanding!
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={advanceNextRound}
                className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 text-stone-950 font-black text-sm shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>NEXT PROCEDURAL MAZE (ROUND {round + 1})</span>
              </motion.button>
            </div>
          )}
        </div>

        {/* MOBILE ON-SCREEN ARCADES D-PAD CONTROLS */}
        <div className="mt-4 flex flex-col items-center gap-1 sm:hidden">
          <button
            onClick={() => setDirection(0, -1)}
            className="w-12 h-12 rounded-2xl bg-indigo-900/80 active:bg-rose-500 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setDirection(-1, 0)}
              className="w-12 h-12 rounded-2xl bg-indigo-900/80 active:bg-rose-500 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setDirection(0, 1)}
              className="w-12 h-12 rounded-2xl bg-indigo-900/80 active:bg-rose-500 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
            >
              <ArrowDown className="w-6 h-6" />
            </button>
            <button
              onClick={() => setDirection(1, 0)}
              className="w-12 h-12 rounded-2xl bg-indigo-900/80 active:bg-rose-500 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Legend of Characters */}
        <div className="mt-3 pt-3 border-t border-indigo-950 flex items-center justify-around text-xs text-stone-200">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm shadow-rose-500/50" />
            <strong className="text-white">Deva</strong> (Chaser 🏃‍♂️)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-sm shadow-purple-500/50" />
            <strong className="text-white">Harshini</strong> (Ambusher 🕵️‍♀️)
          </span>
        </div>
      </div>
    </section>
  );
};
