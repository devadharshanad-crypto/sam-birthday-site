import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Trophy, Heart, Sparkles, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Zap, Shuffle } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti, firePaperTearParticles, fireHeartBurst } from '../../utils/confetti';

// ============================================================================
// PAC-MAN MAZE DATA & PROCEDURAL LAYOUTS
// ============================================================================
// 0: empty corridor, 1: wall, 2: cake dot, 3: power cake, 4: ghost house, 5: ghost gate
// Grid size: 19 columns x 21 rows

const BASE_MAZES: number[][][] = [
  // MAZE VARIATION 1: The Grand Birthday Ballroom
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,3,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,3,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,2,1,1,1,1,1,2,1,2,1,1,2,1],
    [1,2,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,1],
    [1,1,1,1,2,1,1,1,0,1,0,1,1,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,1,2,1,0,0,0], // Warp tunnel
    [1,1,1,1,2,1,0,1,1,5,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,4,4,4,1,0,0,2,0,0,0,0], // Warp tunnel center
    [1,1,1,1,2,1,0,1,1,1,1,1,0,1,2,1,1,1,1],
    [0,0,0,1,2,1,0,0,0,0,0,0,0,1,2,1,0,0,0], // Warp tunnel
    [1,1,1,1,2,1,0,1,1,1,1,1,0,1,2,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,2,1],
    [1,3,2,1,2,2,2,2,2,0,2,2,2,2,2,1,2,3,1],
    [1,1,2,1,2,1,2,1,1,1,1,1,2,1,2,1,2,1,1],
    [1,2,2,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,2,1,2,1,1,1,1,1,1,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  // MAZE VARIATION 2: The Midnight Celebration Labyrinth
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
    [1,1,1,1,2,1,0,1,1,5,1,1,0,1,2,1,1,1,1],
    [0,0,0,0,2,0,0,1,4,4,4,1,0,0,2,0,0,0,0],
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
  // MAZE VARIATION 3: The Confetti Plaza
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
    [0,0,0,0,2,0,0,1,1,5,1,1,0,0,2,0,0,0,0],
    [1,1,1,1,2,1,0,1,4,4,4,1,0,1,2,1,1,1,1],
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
  nickname: string;
  color: string;
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  personality: 'chaser' | 'ambusher' | 'flanker' | 'wildcard';
  isScared: boolean;
  isEaten: boolean;
  speech: string;
  speechTimer: number;
}

export const PacmanGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

  // Grid constants
  const cols = 19;
  const rows = 21;
  const tileSize = 22;

  // Active grid matrix
  const gridRef = useRef<number[][]>([]);
  const dotsRemainingRef = useRef<number>(0);

  // Player state
  const playerRef = useRef({
    x: 9,
    y: 16,
    dirX: 0,
    dirY: 0,
    nextDirX: 0,
    nextDirY: 0,
    speed: 0.12,
    mouthAngle: 0.2,
    mouthDir: 1,
  });

  // Friends / Ghosts state
  const friendsRef = useRef<FriendGhost[]>([
    {
      id: 'maya',
      name: 'Maya',
      nickname: 'Bestie',
      color: '#f43f5e', // Pink
      x: 9,
      y: 9,
      dirX: 0,
      dirY: -1,
      personality: 'chaser',
      isScared: false,
      isEaten: false,
      speech: 'Group hug! ❤️',
      speechTimer: 0,
    },
    {
      id: 'alex',
      name: 'Alex',
      nickname: 'Roaster',
      color: '#f59e0b', // Gold / Amber
      x: 8,
      y: 10,
      dirX: 1,
      dirY: 0,
      personality: 'ambusher',
      isScared: false,
      isEaten: false,
      speech: 'Drinks on you! 😂',
      speechTimer: 0,
    },
    {
      id: 'sam',
      name: 'Sam & Elena',
      nickname: 'Squad',
      color: '#a855f7', // Purple
      x: 9,
      y: 10,
      dirX: -1,
      dirY: 0,
      personality: 'flanker',
      isScared: false,
      isEaten: false,
      speech: 'Pincer move! 🎉',
      speechTimer: 0,
    },
    {
      id: 'jordan',
      name: 'Jordan',
      nickname: 'Cheerleader',
      color: '#10b981', // Emerald
      x: 10,
      y: 10,
      dirX: 1,
      dirY: 0,
      personality: 'wildcard',
      isScared: false,
      isEaten: false,
      speech: 'Happy Birthday! 🎂',
      speechTimer: 0,
    },
  ]);

  const powerCakeTimerRef = useRef<number>(0);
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

    // Deep clone and add procedural item variations
    const grid: number[][] = base.map((row, rIdx) =>
      row.map((cell) => {
        // Procedurally place power cakes in random open corners
        if (cell === 3) return 3;
        if (cell === 2) {
          // 2% chance of special bonus birthday cupcake
          if (Math.random() < 0.02 && rIdx > 4 && rIdx < 17) return 6;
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

    // Reset player position
    playerRef.current.x = 9;
    playerRef.current.y = 16;
    playerRef.current.dirX = 0;
    playerRef.current.dirY = 0;
    playerRef.current.nextDirX = 0;
    playerRef.current.nextDirY = 0;

    // Reset friends
    friendsRef.current.forEach((f, idx) => {
      f.x = 8 + (idx % 3);
      f.y = 9 + Math.floor(idx / 3);
      f.dirX = idx % 2 === 0 ? 1 : -1;
      f.dirY = 0;
      f.isScared = false;
      f.isEaten = false;
    });

    const modifiers = [
      'Warm-Up Round ✨',
      'Cake Rush: Double Treats! 🍰',
      'Confetti Sprint: Super Speed! ⚡',
      'Friends Gathering: Extra Agile! 🏃‍♀️',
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

  // Direction handler
  const setDirection = useCallback((dx: number, dy: number) => {
    if (gameStateRef.current === 'idle') {
      startNewGame();
      return;
    }
    playerRef.current.nextDirX = dx;
    playerRef.current.nextDirY = dy;
  }, [startNewGame]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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

  // Main game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = cols * tileSize;
    canvas.height = rows * tileSize;

    // Helper: is tile solid wall
    const isWall = (gridX: number, gridY: number) => {
      // Warp tunnels on row 8, 10, 12
      if (gridX < 0 || gridX >= cols) return false;
      if (gridY < 0 || gridY >= rows) return true;
      const cell = gridRef.current[gridY]?.[gridX];
      return cell === 1 || cell === 5;
    };

    const render = () => {
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. DRAW MAZE BACKGROUND & TILES
        const grid = gridRef.current;
        if (grid.length > 0) {
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const cell = grid[r][c];
              const x = c * tileSize;
              const y = r * tileSize;

              if (cell === 1) {
                // Wall tile with glowing neon birthday border
                ctx.fillStyle = '#1e1b4b';
                ctx.fillRect(x, y, tileSize, tileSize);
                ctx.strokeStyle = '#6366f1';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
              } else if (cell === 2) {
                // Regular Birthday Cake Dot
                ctx.fillStyle = '#fde047';
                ctx.beginPath();
                ctx.arc(x + tileSize / 2, y + tileSize / 2, 3, 0, Math.PI * 2);
                ctx.fill();
              } else if (cell === 3) {
                // Super Power-Up Cake (Energizer)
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
              } else if (cell === 5) {
                // Ghost Gate
                ctx.fillStyle = '#ec4899';
                ctx.fillRect(x, y + tileSize / 2 - 2, tileSize, 4);
              }
            }
          }
        }

        // 2. PLAYER LOGIC & RENDERING
        if (gameStateRef.current === 'playing') {
          const player = playerRef.current;

          // Attempt to switch to queued direction if at intersection or cell center
          const nearCenterX = Math.abs(player.x - Math.round(player.x)) < 0.15;
          const nearCenterY = Math.abs(player.y - Math.round(player.y)) < 0.15;

          if (player.nextDirX !== 0 || player.nextDirY !== 0) {
            const targetX = Math.round(player.x) + player.nextDirX;
            const targetY = Math.round(player.y) + player.nextDirY;
            if (!isWall(targetX, targetY) && nearCenterX && nearCenterY) {
              player.x = Math.round(player.x);
              player.y = Math.round(player.y);
              player.dirX = player.nextDirX;
              player.dirY = player.nextDirY;
              player.nextDirX = 0;
              player.nextDirY = 0;
            }
          }

          // Move player forward if next step is clear
          const nextStepX = player.x + player.dirX * player.speed;
          const nextStepY = player.y + player.dirY * player.speed;
          const checkTileX = player.dirX > 0 ? Math.ceil(nextStepX) : Math.floor(nextStepX);
          const checkTileY = player.dirY > 0 ? Math.ceil(nextStepY) : Math.floor(nextStepY);

          if (!isWall(checkTileX, checkTileY)) {
            player.x = nextStepX;
            player.y = nextStepY;
          } else {
            player.x = Math.round(player.x);
            player.y = Math.round(player.y);
          }

          // Warp tunnel wrapping
          if (player.x < -0.5) player.x = cols - 0.5;
          if (player.x > cols - 0.5) player.x = -0.5;

          // Collect dots
          const currentTileX = Math.round(player.x);
          const currentTileY = Math.round(player.y);
          if (grid[currentTileY]?.[currentTileX] === 2) {
            grid[currentTileY][currentTileX] = 0;
            dotsRemainingRef.current -= 1;
            setScore((s) => s + 10);
            soundEffects.playChompSound();
          } else if (grid[currentTileY]?.[currentTileX] === 3) {
            // Power Cake activated!
            grid[currentTileY][currentTileX] = 0;
            dotsRemainingRef.current -= 1;
            setScore((s) => s + 50);
            soundEffects.playPowerPelletSound();
            powerCakeTimerRef.current = Date.now() + 8000;
            friendsRef.current.forEach((f) => {
              if (!f.isEaten) f.isScared = true;
            });
            setBonusNotification('🎉 Sugar Rush! Tag your friends!');
            setTimeout(() => setBonusNotification(null), 2500);
          } else if (grid[currentTileY]?.[currentTileX] === 6) {
            // Bonus Cupcake
            grid[currentTileY][currentTileX] = 0;
            setScore((s) => s + 150);
            soundEffects.playPointSound();
            firePaperTearParticles(0.5, 0.5);
            setBonusNotification('🧁 Bonus Cupcake! +150');
            setTimeout(() => setBonusNotification(null), 2000);
          }

          // Check if power cake mode expired
          if (powerCakeTimerRef.current > 0) {
            const timeLeft = Math.max(0, Math.ceil((powerCakeTimerRef.current - Date.now()) / 1000));
            setScaredTimeLeft(timeLeft);
            if (Date.now() > powerCakeTimerRef.current) {
              powerCakeTimerRef.current = 0;
              setScaredTimeLeft(0);
              friendsRef.current.forEach((f) => {
                f.isScared = false;
              });
            }
          }

          // Check round victory
          if (dotsRemainingRef.current <= 0) {
            setGameState('victory');
            gameStateRef.current = 'victory';
            soundEffects.playLevelWinSound();
            fireGrandBirthdayConfetti();
          }
        }

        // Draw Player: The Birthday Girl (Den!)
        const p = playerRef.current;
        const px = p.x * tileSize + tileSize / 2;
        const py = p.y * tileSize + tileSize / 2;

        ctx.save();
        ctx.translate(px, py);

        // Rotate face in movement direction
        let angle = 0;
        if (p.dirX === 1) angle = 0;
        if (p.dirX === -1) angle = Math.PI;
        if (p.dirY === 1) angle = Math.PI / 2;
        if (p.dirY === -1) angle = -Math.PI / 2;
        ctx.rotate(angle);

        // Animated Pac-Girl chomp mouth
        p.mouthAngle += 0.08 * p.mouthDir;
        if (p.mouthAngle > 0.45 || p.mouthAngle < 0.05) p.mouthDir *= -1;

        ctx.fillStyle = '#fed7aa'; // Den skin tone
        ctx.beginPath();
        ctx.arc(0, 0, 10, p.mouthAngle, Math.PI * 2 - p.mouthAngle);
        ctx.lineTo(0, 0);
        ctx.fill();

        // Den's signature glasses & smile
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(3, -3, 3, 0, Math.PI * 2);
        ctx.stroke();

        // Cute Birthday Bow on top
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(-4, -13);
        ctx.lineTo(4, -13);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 3. FRIENDS / GHOSTS AI & RENDERING
        const friends = friendsRef.current;
        friends.forEach((f) => {
          if (gameStateRef.current === 'playing') {
            // Intelligent Chase Algorithm
            const fx = Math.round(f.x);
            const fy = Math.round(f.y);

            // Possible moves: [up, down, left, right]
            const moves = [
              { dx: 0, dy: -1 },
              { dx: 0, dy: 1 },
              { dx: -1, dy: 0 },
              { dx: 1, dy: 0 },
            ].filter((m) => {
              // Cannot reverse directly
              if (m.dx === -f.dirX && m.dy === -f.dirY) return false;
              // Cannot hit wall
              return !isWall(fx + m.dx, fy + m.dy);
            });

            if (moves.length > 0) {
              // Determine target tile based on friend personality
              let targetX = p.x;
              let targetY = p.y;

              if (f.isScared) {
                // Run away from Den!
                targetX = cols - p.x;
                targetY = rows - p.y;
              } else if (f.personality === 'ambusher') {
                // Alex cuts Den off 4 tiles ahead
                targetX = p.x + p.dirX * 4;
                targetY = p.y + p.dirY * 4;
              } else if (f.personality === 'wildcard') {
                // Jordan wanders or chases
                const dist = Math.hypot(f.x - p.x, f.y - p.y);
                if (dist < 5) {
                  targetX = 1;
                  targetY = rows - 2;
                }
              }

              // Pick move with smallest distance to target
              let bestMove = moves[0];
              let bestDist = Infinity;
              moves.forEach((m) => {
                const nx = fx + m.dx;
                const ny = fy + m.dy;
                const d = Math.hypot(nx - targetX, ny - targetY);
                if (d < bestDist) {
                  bestDist = d;
                  bestMove = m;
                }
              });

              f.dirX = bestMove.dx;
              f.dirY = bestMove.dy;
            }

            // Move friend
            const friendSpeed = f.isScared ? 0.07 : 0.095 + round * 0.005;
            f.x += f.dirX * friendSpeed;
            f.y += f.dirY * friendSpeed;

            // Warp tunnel
            if (f.x < -0.5) f.x = cols - 0.5;
            if (f.x > cols - 0.5) f.x = -0.5;

            // Collision with Den
            const distToPlayer = Math.hypot(f.x - p.x, f.y - p.y);
            if (distToPlayer < 0.75) {
              if (f.isScared && !f.isEaten) {
                // Den tags friend!
                f.isEaten = true;
                f.isScared = false;
                f.x = 9;
                f.y = 9; // Send back to clubhouse
                setScore((s) => s + 200);
                soundEffects.playGhostEatSound();
                fireHeartBurst(0.5, 0.4);
                setBonusNotification(`✨ Den tagged ${f.name}! +200`);
                setTimeout(() => setBonusNotification(null), 2000);
              } else if (!f.isScared && !f.isEaten) {
                // Den caught by friend
                soundEffects.playPacDeathSound();
                setLives((l) => {
                  const remaining = l - 1;
                  if (remaining <= 0) {
                    setGameState('gameover');
                    gameStateRef.current = 'gameover';
                  } else {
                    // Reset positions for next life
                    playerRef.current.x = 9;
                    playerRef.current.y = 16;
                    playerRef.current.dirX = 0;
                    playerRef.current.dirY = 0;
                    f.x = 9;
                    f.y = 9;
                  }
                  return remaining;
                });
              }
            }
          }

          // Draw Friend Ghost
          const gx = f.x * tileSize + tileSize / 2;
          const gy = f.y * tileSize + tileSize / 2;

          ctx.save();
          ctx.translate(gx, gy);

          // Body color
          ctx.fillStyle = f.isScared
            ? scaredTimeLeft <= 2 && Math.floor(Date.now() / 200) % 2 === 0
              ? '#ffffff'
              : '#38bdf8'
            : f.color;

          // Ghost dome head
          ctx.beginPath();
          ctx.arc(0, -2, 9, Math.PI, 0, false);
          ctx.lineTo(9, 7);
          // Wavy bottom skirt
          const wave = Math.sin(Date.now() / 100 + gx) * 2;
          ctx.lineTo(6, 5 + wave);
          ctx.lineTo(3, 7);
          ctx.lineTo(0, 5 - wave);
          ctx.lineTo(-3, 7);
          ctx.lineTo(-6, 5 + wave);
          ctx.lineTo(-9, 7);
          ctx.closePath();
          ctx.fill();

          // Ghost Eyes
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-3, -3, 3, 0, Math.PI * 2);
          ctx.arc(3, -3, 3, 0, Math.PI * 2);
          ctx.fill();
          // Pupils looking towards direction
          ctx.fillStyle = f.isScared ? '#f43f5e' : '#1e1b4b';
          ctx.beginPath();
          ctx.arc(-3 + f.dirX * 1.5, -3 + f.dirY * 1.5, 1.6, 0, Math.PI * 2);
          ctx.arc(3 + f.dirX * 1.5, -3 + f.dirY * 1.5, 1.6, 0, Math.PI * 2);
          ctx.fill();

          // Name Tag over Friend
          ctx.font = 'bold 9px sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.strokeText(f.name.split(' ')[0], 0, -13);
          ctx.fillText(f.name.split(' ')[0], 0, -13);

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

  // Save high score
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
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 border border-rose-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Zap className="w-3.5 h-3.5 text-rose-600 animate-bounce" />
          <span>NEW GAME • RETRO ARCADE EDITION</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-black text-stone-900 tracking-tight">
          Pac-Man: Escape Your Friends! 🏃‍♀️💨
        </h2>
        <p className="mt-2 text-stone-600 text-xs sm:text-base leading-relaxed">
          Maya, Alex, Sam & Jordan are chasing Den to give her birthday hugs! Collect all the birthday treats and outsmart them!
        </p>
      </div>

      {/* Main Game Card */}
      <div className="relative max-w-[460px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-400/90 bg-[#0c0a20] p-4">
        {/* Status HUD Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-indigo-950/60 rounded-2xl border border-indigo-500/30 mb-3 text-white text-xs">
          {/* Score & High Score */}
          <div>
            <p className="text-[10px] uppercase font-mono text-indigo-300">Score</p>
            <p className="text-xl font-black text-amber-300">{score}</p>
          </div>

          {/* Round Modifier Badge */}
          <div className="text-center">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-black uppercase">
              <Shuffle className="w-3 h-3" /> Round {round}
            </span>
            <p className="text-[9px] text-indigo-200 mt-0.5 truncate max-w-[120px]">{roundModifier}</p>
          </div>

          {/* Lives (Birthday Hearts) */}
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

        {/* Temporary Notification Banner */}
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
                Use Arrow Keys, WASD, or on-screen buttons to guide Den. Collect all the cake slices before Maya, Alex, Sam & Jordan catch you!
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
              <span className="text-4xl animate-bounce">🎂 Hugged! 😂</span>

              <h3 className="font-['Playfair_Display',serif] text-2xl font-black text-rose-400 mt-2">
                Your Friends Caught You!
              </h3>

              <p className="text-stone-300 text-xs mt-1 max-w-xs italic">
                They just wanted to sing Happy Birthday at the top of their lungs!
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
                Den collected all the birthday treats! Outstanding!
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
        <div className="mt-3 pt-3 border-t border-indigo-950 flex flex-wrap items-center justify-between text-[10px] text-stone-300">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500" /> Maya (Chaser)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> Alex (Ambusher)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-purple-500" /> Sam (Flanker)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Jordan (Wildcard)
          </span>
        </div>
      </div>
    </section>
  );
};
