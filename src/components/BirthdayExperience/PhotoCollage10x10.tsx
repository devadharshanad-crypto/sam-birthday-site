import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Crown,
  Waves,
  ZoomIn,
  ZoomOut,
  Info,
} from 'lucide-react';
import { COLLAGE_PHOTOS, type CollagePhoto } from '../../config/collageData';
import { soundEffects } from '../../utils/soundEffects';
import { fireHeartBurst } from '../../utils/confetti';

export const PhotoCollage10x10: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Active cursor float coordinates in grid space (col: 1..10, row: 1..10)
  const [cursorPos, setCursorPos] = useState<{ col: number; row: number } | null>(null);
  const [isHovering, setIsHovering] = useState<boolean>(false);

  // Interactive modes
  const [filterMode, setFilterMode] = useState<'all' | 'sam'>('all');
  const [isWaveActive, setIsWaveActive] = useState<boolean>(false);
  const [waveOrigin, setWaveOrigin] = useState<{ col: number; row: number }>({ col: 5.5, row: 5.5 });
  const [waveRadius, setWaveRadius] = useState<number>(-1);
  const [zoomScale, setZoomScale] = useState<number>(1);

  // Lightbox Modal state
  const [selectedPhoto, setSelectedPhoto] = useState<CollagePhoto | null>(null);
  const [likes, setLikes] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('sam_collage_likes');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { 1: 34, 10: 28, 23: 45, 45: 52, 55: 60, 100: 99 };
  });

  useEffect(() => {
    try {
      localStorage.setItem('sam_collage_likes', JSON.stringify(likes));
    } catch {}
  }, [likes]);

  // RequestAnimationFrame ref for fluid cursor tracking
  const rafIdRef = useRef<number | null>(null);

  // Track mouse / touch pointer across the 10x10 grid
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);

    rafIdRef.current = requestAnimationFrame(() => {
      // Convert pixel position to float grid cell coordinates [1..10]
      const col = Math.max(1, Math.min(10, (x / rect.width) * 10 + 0.5));
      const row = Math.max(1, Math.min(10, (y / rect.height) * 10 + 0.5));
      setCursorPos({ col, row });
      setIsHovering(true);
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    setIsHovering(false);
    setCursorPos(null);
  }, []);

  // Trigger Automatic Wave Ripple Effect across the 100 photos
  const triggerWaveEffect = () => {
    if (isWaveActive) return;
    setIsWaveActive(true);
    soundEffects.playConfettiPop();
    setWaveOrigin({ col: 5.5, row: 5.5 });

    let r = 0;
    const interval = setInterval(() => {
      r += 0.5;
      setWaveRadius(r);
      if (r > 12) {
        clearInterval(interval);
        setIsWaveActive(false);
        setWaveRadius(-1);
      }
    }, 60);
  };

  // Open Lightbox
  const handlePhotoClick = (photo: CollagePhoto) => {
    setSelectedPhoto(photo);
    soundEffects.playPointSound();
  };

  const handleCloseLightbox = () => {
    setSelectedPhoto(null);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = COLLAGE_PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
    const nextPhoto = COLLAGE_PHOTOS[(currentIndex + 1) % COLLAGE_PHOTOS.length];
    setSelectedPhoto(nextPhoto);
    soundEffects.playPointSound();
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = COLLAGE_PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
    const prevPhoto = COLLAGE_PHOTOS[(currentIndex - 1 + COLLAGE_PHOTOS.length) % COLLAGE_PHOTOS.length];
    setSelectedPhoto(prevPhoto);
    soundEffects.playPointSound();
  };

  const handleLikePhoto = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    soundEffects.playPointSound();
    fireHeartBurst(0.5, 0.45);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight') {
        const idx = COLLAGE_PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
        setSelectedPhoto(COLLAGE_PHOTOS[(idx + 1) % COLLAGE_PHOTOS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = COLLAGE_PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
        setSelectedPhoto(COLLAGE_PHOTOS[(idx - 1 + COLLAGE_PHOTOS.length) % COLLAGE_PHOTOS.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="mosaic"
      ref={containerRef}
      className="relative py-24 px-3 sm:px-6 lg:px-8 bg-[#050508] text-white overflow-hidden border-t border-b border-white/5"
    >
      {/* Ambient Celestial Glows in the background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Dynamic Cursor Spotlight (Follows mouse across the collage section) */}
      {isHovering && cursorPos && (
        <div
          className="absolute pointer-events-none transition-opacity duration-300 w-[600px] h-[600px] rounded-full blur-[90px] -translate-x-1/2 -translate-y-1/2 opacity-70 z-0"
          style={{
            left: `${((cursorPos.col - 0.5) / 10) * 100}%`,
            top: `${((cursorPos.row - 0.5) / 10) * 100}%`,
            background: 'radial-gradient(circle, rgba(244,63,94,0.18) 0%, rgba(245,158,11,0.1) 40%, transparent 70%)',
          }}
        />
      )}

      {/* Section Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-950/80 to-purple-950/80 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-lg shadow-rose-950/40">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} />
          <span>Chapter 3: The 100 Moments Mosaic</span>
        </div>

        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-stone-100 to-stone-400 tracking-tight leading-tight">
          10 × 10 Living Photo Collage
        </h2>

        <p className="mt-4 text-stone-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Exactly 100 moments celebrating Samyuktha. Move your mouse or touch the grid to feel the organic lens
          magnification and dynamic 3D depth!
        </p>

        {/* Interactive Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {/* Wave Ripple Button */}
          <button
            onClick={triggerWaveEffect}
            disabled={isWaveActive}
            title="Trigger a fluid ripple wave across all 100 photos"
            className="px-4 py-2 rounded-full bg-stone-900/90 hover:bg-stone-800 border border-white/10 hover:border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <Waves className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>{isWaveActive ? 'Wave Flowing...' : 'Ripple Wave 🌊'}</span>
          </button>

          {/* Filter Sam's Portraits */}
          <button
            onClick={() => setFilterMode(filterMode === 'all' ? 'sam' : 'all')}
            className={`px-4 py-2 rounded-full border text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 cursor-pointer ${
              filterMode === 'sam'
                ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white border-amber-300 shadow-lg shadow-amber-500/20'
                : 'bg-stone-900/90 hover:bg-stone-800 text-stone-300 border-white/10'
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>{filterMode === 'sam' ? "Showing Sam's Moments 👑" : 'Highlight Sam ✨'}</span>
          </button>

          {/* Zoom In/Out for Touch Devices / Precision */}
          <div className="inline-flex items-center gap-1 bg-stone-900/90 border border-white/10 rounded-full px-2 py-1 shadow-md">
            <button
              onClick={() => setZoomScale((z) => Math.max(0.8, +(z - 0.2).toFixed(1)))}
              disabled={zoomScale <= 0.8}
              title="Zoom out"
              className="p-1 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1.5 text-stone-300">{Math.round(zoomScale * 100)}%</span>
            <button
              onClick={() => setZoomScale((z) => Math.min(1.4, +(z + 0.2).toFixed(1)))}
              disabled={zoomScale >= 1.4}
              title="Zoom in"
              className="p-1 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Photo Counter */}
          <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-stone-400 text-xs font-mono">
            100 / 100 Photos Active
          </div>
        </div>
      </div>

      {/* =========================================================================
          THE 10 × 10 INTERACTIVE PHOTO COLLAGE GRID CONTAINER
          ========================================================================= */}
      <div className="relative z-10 max-w-6xl mx-auto flex justify-center items-center overflow-visible py-6">
        <div
          ref={gridRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative grid grid-cols-10 grid-rows-10 gap-1 sm:gap-1.5 md:gap-2 p-2 sm:p-3 md:p-4 rounded-3xl bg-[#090812]/90 border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-transform duration-300 select-none touch-none"
          style={{
            width: 'min(94vw, 920px)',
            height: 'min(94vw, 920px)',
            transform: `scale(${zoomScale})`,
            perspective: '1200px',
            transformStyle: 'preserve-3d',
          }}
        >
          {COLLAGE_PHOTOS.map((photo) => {
            const isSamPhoto = photo.tag === 'sam';
            const isDimmed = filterMode === 'sam' && !isSamPhoto;

            // Compute proximity metrics to cursor
            let proximityFactor = 0;
            let tiltX = 0;
            let tiltY = 0;

            if (isHovering && cursorPos) {
              const dx = photo.col - cursorPos.col;
              const dy = photo.row - cursorPos.row;
              const dist = Math.sqrt(dx * dx + dy * dy);

              // Proximity radius in cell units (covers roughly 3 neighboring rows/cols)
              const maxRadius = 3.2;
              if (dist < maxRadius) {
                // Organic cubic falloff
                const norm = 1 - dist / maxRadius;
                proximityFactor = Math.pow(norm, 1.3);

                // Subtle organic 3D tilt facing away from cursor like a curved lens
                tiltY = +(dx * proximityFactor * 9).toFixed(2);
                tiltX = +(-dy * proximityFactor * 9).toFixed(2);
              }
            }

            // Wave effect calculation
            let waveBonus = 0;
            if (isWaveActive && waveRadius >= 0) {
              const dx = photo.col - waveOrigin.col;
              const dy = photo.row - waveOrigin.row;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const waveDiff = Math.abs(dist - waveRadius);
              if (waveDiff < 1.2) {
                waveBonus = (1 - waveDiff / 1.2) * 0.4;
              }
            }

            // Final calculated transform properties
            const combinedFactor = Math.min(1, proximityFactor + waveBonus);
            const scale = 1 + combinedFactor * 0.42; // Up to 1.42x on direct hover
            const translateZ = Math.round(combinedFactor * 32); // Floats 32px forward in 3D
            const zIndex = Math.round(combinedFactor * 45) + (isSamPhoto ? 2 : 1);
            const brightness = 0.88 + combinedFactor * 0.35;

            return (
              <div
                key={photo.id}
                onClick={() => handlePhotoClick(photo)}
                className="group relative w-full h-full aspect-square rounded-md sm:rounded-lg md:rounded-xl overflow-visible cursor-pointer transition-all will-change-transform"
                style={{
                  zIndex,
                  transform: `translate3d(0, 0, ${translateZ}px) scale(${scale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
                  transition: isHovering
                    ? 'transform 0.08s ease-out, filter 0.12s ease-out'
                    : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease-out',
                }}
              >
                {/* Image Tile */}
                <div
                  className={`relative w-full h-full rounded-md sm:rounded-lg md:rounded-xl overflow-hidden border transition-all duration-300 shadow-md ${
                    combinedFactor > 0.4
                      ? 'border-rose-400/80 shadow-[0_10px_25px_-3px_rgba(244,63,94,0.4)] ring-2 ring-rose-400/50'
                      : isSamPhoto
                      ? 'border-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.25)]'
                      : 'border-white/10 hover:border-white/30'
                  } ${isDimmed ? 'opacity-25 grayscale' : 'opacity-100'}`}
                  style={{
                    filter: `brightness(${brightness}) contrast(${1 + combinedFactor * 0.1})`,
                  }}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{
                      objectPosition: isSamPhoto ? '50% 25%' : 'center',
                    }}
                  />

                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-1 pointer-events-none">
                    <span className="text-[8px] sm:text-[9px] font-bold text-white truncate drop-shadow">
                      {photo.title}
                    </span>
                  </div>

                  {/* Crown badge for Samyuktha's special portraits */}
                  {isSamPhoto && (
                    <div className="absolute top-0.5 right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-amber-500/90 text-stone-950 flex items-center justify-center shadow-xs pointer-events-none">
                      <Crown className="w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[2.5]" />
                    </div>
                  )}

                  {/* Photo Index indicator on high proximity */}
                  {combinedFactor > 0.6 && (
                    <div className="absolute top-1 left-1 px-1 py-0.2 rounded bg-black/70 backdrop-blur-xs text-[8px] font-mono text-stone-300 font-bold pointer-events-none">
                      #{photo.id.toString().padStart(3, '0')}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explanatory hint banner below grid */}
      <div className="relative z-10 max-w-xl mx-auto mt-6 text-center">
        <p className="text-xs text-stone-400 flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-stone-400" />
          <span>Tap or click any of the 100 photographs to view full size with story & heartfelt notes.</span>
        </p>
      </div>

      {/* =========================================================================
          LUXURY LIGHTBOX MODAL FOR DETAILED 100-PHOTO EXPLORATION
          ========================================================================= */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#110f1c] rounded-3xl overflow-hidden shadow-2xl border border-white/10 text-white"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseLightbox}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Navigation Arrows */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* High-res Image Display */}
              <div className="relative max-h-[60vh] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="max-h-[60vh] w-full object-contain"
                />
                {selectedPhoto.tag === 'sam' && (
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 text-stone-950 font-bold text-xs shadow-md">
                    <Crown className="w-3.5 h-3.5" />
                    <span>Birthday Queen Samyuktha</span>
                  </div>
                )}
              </div>

              {/* Details & Interactive Heart Bar */}
              <div className="p-6 sm:p-8 bg-gradient-to-b from-[#110f1c] to-[#0a0814]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-rose-400 bg-rose-950/60 border border-rose-500/30 px-3 py-1 rounded-md">
                      MOMENT #{selectedPhoto.id.toString().padStart(3, '0')} OF 100
                    </span>
                    <span className="text-xs text-stone-400 font-mono">
                      Row {selectedPhoto.row}, Col {selectedPhoto.col}
                    </span>
                  </div>

                  {/* Heart Reaction */}
                  <button
                    onClick={(e) => handleLikePhoto(selectedPhoto.id, e)}
                    className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-rose-900/40 text-rose-300 border border-rose-500/30 hover:bg-rose-900/60 transition-all cursor-pointer active:scale-95"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-400" />
                    <span>{likes[selectedPhoto.id] || 0} Loves</span>
                  </button>
                </div>

                <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white">
                  {selectedPhoto.title}
                </h3>

                <p className="mt-2 text-stone-300 text-sm sm:text-base leading-relaxed font-['Caveat',cursive] text-2xl text-stone-200 bg-white/5 p-4 rounded-xl border border-white/5">
                  "{selectedPhoto.caption}"
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-stone-500 font-mono">
                  <span>Press ← / → keys to navigate</span>
                  <span>100 Moments Collage</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
