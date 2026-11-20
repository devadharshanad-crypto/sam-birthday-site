import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Heart, MapPin, Calendar, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import type { BirthdayPhoto } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { firePaperTearParticles } from '../../utils/confetti';

export const MemoryGallery: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({
    'img-1': 12,
    'img-2': 24,
    'img-3': 18,
  });

  const photos = BIRTHDAY_DATA.gallery.photos;

  const handleOpenPhoto = (index: number) => {
    setSelectedPhotoIndex(index);
    soundEffects.playPointSound();
  };

  const handleClose = () => {
    setSelectedPhotoIndex(null);
  };

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    soundEffects.playConfettiPop();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    firePaperTearParticles(rect.left / window.innerWidth, rect.top / window.innerHeight);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
  };

  return (
    <section id="memories" className="relative py-20 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Chapter 1: The Scrapbook</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          {BIRTHDAY_DATA.gallery.heading}
        </h2>
        <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
          {BIRTHDAY_DATA.gallery.subheading}
        </p>
      </div>

      {/* 3 Scrapbook Polaroid Photographs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 items-center">
        {photos.map((photo: BirthdayPhoto, idx: number) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: idx * 0.2 }}
            whileHover={{
              scale: 1.05,
              rotate: 0,
              y: -8,
              transition: { duration: 0.3 },
            }}
            onClick={() => handleOpenPhoto(idx)}
            className="group relative bg-white p-4 pb-6 rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)] border border-stone-200/80 cursor-pointer transition-shadow hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.22)]"
          >
            {/* Scrapbook Masking Tape on Top */}
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 shadow-xs backdrop-blur-xs transform -rotate-2 z-10 opacity-85 pointer-events-none"
              style={{
                backgroundColor: photo.tapeColor,
                clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
              }}
            />

            {/* Placeholder Badge (IMG 1, IMG 2, IMG 3) */}
            <div className="absolute top-6 left-6 z-10 px-2.5 py-1 rounded-md bg-stone-900/75 backdrop-blur-sm text-white font-mono text-[11px] font-bold tracking-wider shadow">
              {photo.placeholderName}
            </div>

            {/* Expand Icon on Hover */}
            <div className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-stone-800 opacity-0 group-hover:opacity-100 transition-opacity shadow">
              <Maximize2 className="w-4 h-4" />
            </div>

            {/* Photo Container */}
            <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-stone-100 mb-4">
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                style={{ objectPosition: photo.id === 'img-1' ? '50% 25%' : 'center' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Polaroid Handwritten Caption & Memory Tag */}
            <div className="px-1 space-y-2">
              <p className="font-['Caveat',cursive] text-2xl text-stone-900 font-bold leading-tight group-hover:text-rose-700 transition-colors">
                {photo.caption}
              </p>

              <div className="flex items-center justify-between text-xs text-stone-500 pt-1 border-t border-stone-100">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-stone-400" />
                  {photo.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  {photo.location}
                </span>
              </div>

              {/* Heart reaction button */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={(e) => handleLike(photo.id, e)}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-all active:scale-95"
                >
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>{likes[photo.id] || 0}</span>
                </button>
                <span className="text-[11px] text-stone-400 font-medium">Click to enlarge</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* =========================================================================
          ELEGANT LIGHTBOX MODAL FOR FULLSCREEN PHOTO VIEW
          ========================================================================= */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* High-res Image */}
              <div className="relative max-h-[60vh] sm:max-h-[65vh] w-full bg-stone-900 flex items-center justify-center overflow-hidden">
                <img
                  src={photos[selectedPhotoIndex].url}
                  alt={photos[selectedPhotoIndex].caption}
                  className="max-h-[60vh] sm:max-h-[65vh] w-full object-contain"
                />
              </div>

              {/* Story & Caption Details */}
              <div className="p-6 sm:p-8 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-md border border-amber-200">
                    {photos[selectedPhotoIndex].placeholderName} • {photos[selectedPhotoIndex].location}
                  </span>
                  <button
                    onClick={(e) => handleLike(photos[selectedPhotoIndex].id, e)}
                    className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-all cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>{likes[photos[selectedPhotoIndex].id] || 0} Likes</span>
                  </button>
                </div>

                <h3 className="font-['Playfair_Display',serif] text-xl sm:text-2xl font-bold text-stone-900">
                  {photos[selectedPhotoIndex].caption}
                </h3>

                <p className="mt-3 text-stone-700 text-sm sm:text-base font-['Caveat',cursive] text-xl leading-relaxed text-stone-800 bg-amber-50/60 p-4 rounded-xl border border-amber-200/60">
                  "{photos[selectedPhotoIndex].note}"
                </p>

                <p className="text-right text-xs text-stone-400 mt-3 font-mono">
                  {photos[selectedPhotoIndex].date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
