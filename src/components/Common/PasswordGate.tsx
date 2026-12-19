import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Sparkles, ArrowRight, Crown } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { soundEffects } from '../../utils/soundEffects';
import { fireGrandBirthdayConfetti } from '../../utils/confetti';

interface PasswordGateProps {
  onUnlock: () => void;
}

const SITE_PASSCODE = '19122007';

export const PasswordGate: React.FC<PasswordGateProps> = ({ onUnlock }) => {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (passcode.trim() === SITE_PASSCODE) {
      setError('');
      soundEffects.playLevelWinSound();
      fireGrandBirthdayConfetti();
      onUnlock();
      return;
    }

    soundEffects.playHitSound();
    setError('Incorrect password. Please try again.');
    setShakeKey((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 py-10 overflow-hidden bg-[#faf7f2] dark:bg-[#08070d] text-[#2c2523] dark:text-[#f3f4f6] transition-colors duration-500">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-rose-500/20 via-amber-400/15 to-purple-600/20 blur-3xl" />
      </div>

      {/* Theme switcher */}
      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle variant="floating" />
      </div>

      {/* Lock Card */}
      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={
          shakeKey > 0
            ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -8, 8, -4, 4, 0] }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: shakeKey > 0 ? 0.45 : 0.6 }}
        className="relative z-10 max-w-md w-full rounded-3xl bg-white/95 dark:bg-[#14121d]/95 backdrop-blur-xl p-7 sm:p-9 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.45)] border border-amber-300/60 dark:border-amber-500/30"
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 via-amber-500 to-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/25">
              <Lock className="w-7 h-7" />
            </div>
            <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-md border-2 border-white dark:border-[#14121d]">
              <Crown className="w-3.5 h-3.5" />
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300/70 dark:border-amber-500/40 text-[11px] font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3" />
            <span>Private Birthday Surprise</span>
          </span>

          <h1 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
            For Samyuktha (Sam) ✨
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            Enter the secret password to unlock the birthday surprise.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="site-passcode"
              className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="site-passcode"
                type={showPasscode ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                required
                placeholder="Enter password..."
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError('');
                }}
                className="w-full pl-4 pr-11 py-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#0d0c14] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/40 text-base tracking-widest outline-none transition-all font-semibold"
              />
              <button
                type="button"
                onClick={() => setShowPasscode((prev) => !prev)}
                aria-label={showPasscode ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white transition-colors cursor-pointer"
              >
                {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 text-center">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-rose-900/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Unlock Surprise</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};
