import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { soundEffects } from '../../utils/soundEffects';

interface ThemeToggleProps {
  className?: string;
  variant?: 'floating' | 'inline';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', variant = 'inline' }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEffects.playPointSound();
    toggleTheme();
  };

  return (
    <button
      onClick={handleToggle}
      title={isDark ? 'Switch to Warm Daylight Mode ☀️' : 'Switch to Midnight Dark Mode 🌙'}
      aria-label="Toggle Dark / Light Mode"
      className={`relative inline-flex items-center justify-center p-2 rounded-full transition-all duration-300 cursor-pointer active:scale-90 ${
        isDark
          ? 'bg-stone-900/90 text-amber-300 border border-amber-500/30 hover:border-amber-400 hover:bg-stone-800 shadow-md shadow-amber-900/20'
          : 'bg-white/90 text-stone-700 border border-stone-200 hover:text-stone-950 hover:bg-white shadow-md'
      } ${className}`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex items-center gap-1.5"
      >
        {isDark ? (
          <>
            <Sun className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '16s' }} />
            {variant === 'inline' && <span className="text-xs font-bold text-amber-200 hidden sm:inline">Light</span>}
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-indigo-600" />
            {variant === 'inline' && <span className="text-xs font-bold text-stone-700 hidden sm:inline">Dark</span>}
          </>
        )}
      </motion.div>
    </button>
  );
};
