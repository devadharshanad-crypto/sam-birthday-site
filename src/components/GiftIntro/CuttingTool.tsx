import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CuttingToolProps {
  active: boolean;
  isCutting: boolean;
  cutCount: number;
  maxCuts: number;
}

export const CuttingTool: React.FC<CuttingToolProps> = ({ active, isCutting, cutCount, maxCuts }) => {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    if (!active) return;

    let counter = 0;
    const handlePointerMove = (e: PointerEvent | MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      setPos({ x: clientX, y: clientY });

      // Add sparkle trail
      counter++;
      if (counter % 3 === 0) {
        const id = Date.now() + Math.random();
        setTrail((prev) => [...prev.slice(-8), { x: clientX, y: clientY, id }]);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, [active]);

  if (!active || pos.x < 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Sparkle particle trail */}
      {trail.map((pt) => (
        <motion.div
          key={pt.id}
          initial={{ opacity: 0.9, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2, y: pt.y - 15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
          style={{ left: pt.x, top: pt.y }}
        />
      ))}

      {/* Decorative Stylized Gift Cutter */}
      <motion.div
        className="absolute"
        style={{
          left: pos.x,
          top: pos.y,
          transform: 'translate(-15%, -85%)',
        }}
        animate={{
          rotate: isCutting ? [0, -12, 10, -5, 0] : [-2, 2, -2],
          scale: isCutting ? 1.15 : 1,
        }}
        transition={{
          rotate: { repeat: isCutting ? 0 : Infinity, duration: 2, ease: 'easeInOut' },
          scale: { duration: 0.2 },
        }}
      >
        <svg
          width="74"
          height="74"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
        >
          <defs>
            {/* Blade metallic gradient */}
            <linearGradient id="bladeGrad" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#e2e8f0" />
              <stop offset="70%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            {/* Gold Handle gradient */}
            <linearGradient id="goldHandle" x1="50" y1="50" x2="90" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="30%" stopColor="#f59e0b" />
              <stop offset="70%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            {/* Ruby Gem gradient */}
            <radialGradient id="gemGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="60%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>

          {/* Sharp Decorative Blade */}
          <path
            d="M24 76 L72 28 L78 34 L30 82 Z"
            fill="url(#bladeGrad)"
            stroke="#64748b"
            strokeWidth="1.5"
          />

          {/* Cutting Edge Shimmer */}
          <line
            x1="22"
            y1="78"
            x2="70"
            y2="30"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Golden Handle Body */}
          <path
            d="M65 35 L85 15 C88 12 93 12 96 15 C99 18 99 23 96 26 L76 46 Z"
            fill="url(#goldHandle)"
            stroke="#92400e"
            strokeWidth="1.5"
          />

          {/* Decorative Ruby Jewel on Handle */}
          <circle cx="84" cy="22" r="5" fill="url(#gemGrad)" stroke="#ffd700" strokeWidth="1" />

          {/* Blade Tip Sparkle */}
          <circle cx="22" cy="78" r="4" fill="#fef08a" className="animate-ping opacity-80" />
          <circle cx="22" cy="78" r="2.5" fill="#ffffff" />

          {/* Decorative Ribbon on Handle */}
          <path
            d="M88 26 C92 34 85 40 92 48"
            stroke="#f43f5e"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Floating Cut Tool Badge */}
        <div className="absolute -bottom-2 -left-6 bg-amber-500/90 backdrop-blur-md text-amber-950 text-[10px] font-bold px-2 py-0.5 rounded-full shadow border border-amber-200 tracking-wider">
          CUTTER {cutCount}/{maxCuts}
        </div>
      </motion.div>
    </div>
  );
};
