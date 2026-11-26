import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, RotateCcw } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';
import { ThemeToggle } from './ThemeToggle';

interface MusicControllerProps {
  onRewrap?: () => void;
}

export const MusicController: React.FC<MusicControllerProps> = ({ onRewrap }) => {
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isBgmActive, setIsBgmActive] = useState<boolean>(false);

  useEffect(() => {
    setIsMuted(soundEffects.getMuted());
    setIsBgmActive(soundEffects.getBgmPlaying());
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEffects.setMuted(nextMuted);
    if (nextMuted) {
      setIsBgmActive(false);
    }
  };

  const handleToggleBgm = () => {
    if (isMuted) {
      setIsMuted(false);
      soundEffects.setMuted(false);
    }
    const playing = soundEffects.toggleBgm();
    setIsBgmActive(playing);
  };

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Dark / Light Mode Toggle */}
      <ThemeToggle variant="floating" />

      {/* Rewrap / Replay Present Button */}
      {onRewrap && (
        <button
          onClick={onRewrap}
          title="Wrap Present Again (Replay Cut Experience)"
          className="p-2 sm:px-3 sm:py-2 rounded-full bg-white/80 dark:bg-stone-900/90 backdrop-blur-md border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white hover:bg-white dark:hover:bg-stone-800 shadow-md text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Rewrap Present</span>
        </button>
      )}

      {/* Music Toggle */}
      <button
        onClick={handleToggleBgm}
        title={isBgmActive ? 'Pause Birthday Music Box' : 'Play Birthday Music Box'}
        className={`px-3 py-2 rounded-full backdrop-blur-md border shadow-md text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
          isBgmActive
            ? 'bg-rose-500 text-white border-rose-400 shadow-rose-500/30'
            : 'bg-white/80 dark:bg-stone-900/90 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:bg-white dark:hover:bg-stone-800'
        }`}
      >
        <Music className={`w-3.5 h-3.5 ${isBgmActive ? 'animate-bounce' : ''}`} />
        <span className="hidden sm:inline">
          {isBgmActive ? 'Music Playing' : 'Play Music'}
        </span>
        {isBgmActive && (
          <span className="flex items-end gap-0.5 h-3 ml-0.5">
            <span className="w-0.5 h-full bg-white animate-pulse" />
            <span className="w-0.5 h-2 bg-white animate-pulse delay-75" />
            <span className="w-0.5 h-2.5 bg-white animate-pulse delay-150" />
          </span>
        )}
      </button>

      {/* Global Mute Toggle */}
      <button
        onClick={handleToggleMute}
        title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        className="p-2 rounded-full bg-white/80 dark:bg-stone-900/90 backdrop-blur-md border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white hover:bg-white dark:hover:bg-stone-800 shadow-md transition-all active:scale-95 cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-rose-500" />
        ) : (
          <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        )}
      </button>
    </div>
  );
};
