import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Heart,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Trash2,
  Plus,
  Upload,
  Link as LinkIcon,
  RotateCcw,
  Camera,
  Check,
  Loader2,
  Lock,
} from 'lucide-react';
import { BIRTHDAY_DATA, SCRAPBOOK_NOTES_LOCKED } from '../../config/birthdayData';
import type { BirthdayPhoto } from '../../config/birthdayData';
import { soundEffects } from '../../utils/soundEffects';
import { firePaperTearParticles, fireGrandBirthdayConfetti } from '../../utils/confetti';
import {
  supabase,
  SCRAPBOOK_BUCKET,
  isUuid,
  getLocalHiddenIds,
  fetchDeletedDefaultIds,
  markDefaultItemDeleted,
  clearDeletedDefaultIds,
  type SupabaseMemoryRow,
} from '../../lib/supabase';

// Available decorative tape colors for scrapbook styling
const TAPE_OPTIONS = [
  { name: 'Royal Gold', color: 'rgba(251, 191, 36, 0.85)', border: '#f59e0b' },
  { name: 'Rose Pink', color: 'rgba(244, 114, 182, 0.85)', border: '#ec4899' },
  { name: 'Lavender', color: 'rgba(167, 139, 250, 0.85)', border: '#8b5cf6' },
  { name: 'Emerald', color: 'rgba(52, 211, 153, 0.85)', border: '#10b981' },
  { name: 'Sky Blue', color: 'rgba(56, 189, 248, 0.85)', border: '#0284c7' },
];

/**
 * Compresses an uploaded image file into an optimized JPEG Blob and preview Data URL.
 * Resizes large dimensions to max 1200px for fast Supabase Storage uploads.
 */
const compressImageFile = (file: File): Promise<{ blob: Blob; previewUrl: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDimension = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const previewUrl = canvas.toDataURL('image/jpeg', 0.85);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve({ blob, previewUrl });
              } else {
                reject(new Error('Failed to compress image blob'));
              }
            },
            'image/jpeg',
            0.85
          );
        } else {
          reject(new Error('Canvas context unavailable'));
        }
      };
      img.onerror = () => reject(new Error('Failed to load image for processing'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

const getStableRotation = (seed: string): number => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const normalized = ((Math.abs(hash) % 60) - 30) / 10; // -3.0 to +2.9 deg
  return Number(normalized.toFixed(1));
};

const formatMemoryDate = (isoDate?: string): string => {
  if (!isoDate) return 'Special Memory';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Special Memory';
  return parsed.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const mapSupabaseMemoryToPhoto = (
  row: Partial<SupabaseMemoryRow> &
    Pick<
      SupabaseMemoryRow,
      'id' | 'title' | 'sender_name' | 'location' | 'tape_color' | 'image_url' | 'likes' | 'created_at'
    >
): BirthdayPhoto => ({
  id: row.id,
  placeholderName: (row.sender_name || 'FRIEND').trim().toUpperCase(),
  url: row.image_url,
  caption: row.title,
  date: formatMemoryDate(row.created_at),
  location: row.location || 'With Sam',
  rotation: getStableRotation(row.id),
  tapeColor: row.tape_color || TAPE_OPTIONS[0].color,
  note: row.story || 'One of the best memories with Samyuktha! ❤️',
});

const HIDDEN_DEFAULTS_KEY = 'sam_hidden_default_memories';

export const MemoryGallery: React.FC = () => {
  const [photos, setPhotos] = useState<BirthdayPhoto[]>(() => {
    const hidden = new Set(getLocalHiddenIds(HIDDEN_DEFAULTS_KEY));
    return BIRTHDAY_DATA.gallery.photos.filter((p) => !hidden.has(p.id));
  });
  const [isLoadingCloud, setIsLoadingCloud] = useState<boolean>(Boolean(supabase));
  const cloudMemoryIdsRef = useRef<Set<string>>(new Set());
  const deletingIdsRef = useRef<Set<string>>(new Set());

  // Likes counter per photo (cloud rows backed by Supabase)
  const [likes, setLikes] = useState<Record<string, number>>({
    'img-1': 0,
  });

  // Load shared memories & deleted default IDs from Supabase
  const fetchMemoriesFromSupabase = async (includeHiddenDefaults = false) => {
    if (!supabase) {
      const hidden = includeHiddenDefaults ? new Set<string>() : new Set(getLocalHiddenIds(HIDDEN_DEFAULTS_KEY));
      setPhotos(BIRTHDAY_DATA.gallery.photos.filter((p) => !hidden.has(p.id)));
      setIsLoadingCloud(false);
      return;
    }

    try {
      setIsLoadingCloud(true);
      // When SCRAPBOOK_NOTES_LOCKED is true, omit `story` so inside memory notes stay sealed until reveal
      const selectColumns = SCRAPBOOK_NOTES_LOCKED
        ? 'id, title, sender_name, location, tape_color, image_url, likes, created_at'
        : '*';

      const [memoriesRes, hiddenIds] = await Promise.all([
        supabase.from('memories').select(selectColumns).order('created_at', { ascending: false }),
        includeHiddenDefaults
          ? Promise.resolve(new Set<string>())
          : fetchDeletedDefaultIds('memory', HIDDEN_DEFAULTS_KEY),
      ]);

      if (memoriesRes.error) {
        console.error('Error fetching Supabase memories:', memoriesRes.error.message);
        return;
      }

      const rows = (memoriesRes.data || []) as unknown as SupabaseMemoryRow[];
      cloudMemoryIdsRef.current = new Set(rows.map((r) => r.id));

      const visibleDefaults = BIRTHDAY_DATA.gallery.photos.filter((p) => !hiddenIds.has(p.id));
      const cloudPhotos = rows.map(mapSupabaseMemoryToPhoto);
      setPhotos([...cloudPhotos, ...visibleDefaults]);

      setLikes((prev) => {
        const merged = { ...prev };
        rows.forEach((row) => {
          merged[row.id] = row.likes ?? 0;
        });
        return merged;
      });
    } catch (err) {
      console.error('Failed to load memories:', err);
    } finally {
      setIsLoadingCloud(false);
    }
  };

  useEffect(() => {
    fetchMemoriesFromSupabase();
  }, []);

  // Lightbox Modal state
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // "Add Memory" Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'upload' | 'url'>('upload');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [caption, setCaption] = useState('');
  const [friendName, setFriendName] = useState('');
  const [location, setLocation] = useState('With Sam');
  const [note, setNote] = useState('');
  const [selectedTapeColor, setSelectedTapeColor] = useState(TAPE_OPTIONS[0].color);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleOpenPhoto = (index: number) => {
    setSelectedPhotoIndex(index);
    soundEffects.playPointSound();
  };

  const handleClose = () => {
    setSelectedPhotoIndex(null);
  };

  const handleLike = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextLikes = (likes[id] || 0) + 1;
    setLikes((prev) => ({ ...prev, [id]: nextLikes }));
    soundEffects.playConfettiPop();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    firePaperTearParticles(rect.left / window.innerWidth, rect.top / window.innerHeight);

    if (supabase && cloudMemoryIdsRef.current.has(id)) {
      const { error } = await supabase
        .from('memories')
        .update({ likes: nextLikes })
        .eq('id', id);

      if (error) {
        console.error('Failed to update memory likes:', error.message);
      }
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null || photos.length === 0) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null || photos.length === 0) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
  };

  // Delete / Trash a photo permanently (Supabase row + storage bucket or deleted_items)
  const handleDeletePhoto = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (deletingIdsRef.current.has(id)) return;
    if (!window.confirm('Remove this photo memory from the scrapbook?')) {
      return;
    }

    deletingIdsRef.current.add(id);
    const targetPhoto = photos.find((p) => p.id === id);
    const isCloud = cloudMemoryIdsRef.current.has(id) || isUuid(id);

    try {
      if (isCloud) {
        if (!supabase) {
          alert('Supabase is not configured. Could not delete memory.');
          return;
        }

        const { error } = await supabase
          .from('memories')
          .delete()
          .eq('id', id);

        if (error) {
          console.error('Supabase delete memory error:', error.message);
          alert(`Failed to delete memory from Supabase: ${error.message}`);
          return;
        }

        cloudMemoryIdsRef.current.delete(id);

        // Remove uploaded image file from `scrapbook-photos` storage bucket if hosted there
        const publicMarker = `/storage/v1/object/public/${SCRAPBOOK_BUCKET}/`;
        if (targetPhoto?.url.includes(publicMarker)) {
          const rawPath = targetPhoto.url.split(publicMarker)[1]?.split('?')[0];
          if (rawPath) {
            const { error: storageError } = await supabase.storage
              .from(SCRAPBOOK_BUCKET)
              .remove([decodeURIComponent(rawPath)]);
            if (storageError) {
              console.warn('Could not delete file from scrapbook-photos storage:', storageError.message);
            }
          }
        }
      } else {
        // Static hardcoded default entry from birthdayData.ts -> persist in `deleted_items`
        await markDefaultItemDeleted('memory', id, HIDDEN_DEFAULTS_KEY);
      }

      setPhotos((prev) => prev.filter((p) => p.id !== id));
      if (selectedPhotoIndex !== null) {
        setSelectedPhotoIndex(null);
      }
      soundEffects.playPointSound();
    } finally {
      deletingIdsRef.current.delete(id);
    }
  };

  // Restore default + cloud memories
  const handleRestoreDefaults = async () => {
    if (window.confirm('Reload scrapbook memories from the cloud & defaults?')) {
      await clearDeletedDefaultIds('memory', HIDDEN_DEFAULTS_KEY);
      await fetchMemoriesFromSupabase(true);
      soundEffects.playConfettiPop();
    }
  };

  // File selection & compression handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessingImage(true);
      const { blob, previewUrl } = await compressImageFile(file);
      setCompressedBlob(blob);
      setImagePreview(previewUrl);
    } catch {
      alert('Could not read image. Please try another photo or use an image URL.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  // Submit new photo memory to Supabase Storage & Database
  const handleAddMemorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!imagePreview.trim()) {
      alert('Please upload a photo or paste an image link first!');
      return;
    }
    if (!caption.trim()) {
      alert('Please write a short title or caption for this memory.');
      return;
    }

    const senderDisplay = friendName.trim() || 'Friend';
    const memoryTitle = caption.trim();
    const memoryLocation = location.trim() || 'With Sam';
    const memoryStory = note.trim() || 'One of the best memories with Samyuktha! ❤️';

    if (!supabase) {
      alert('Supabase is not configured. Please check your environment variables.');
      return;
    }

    try {
      setIsSubmitting(true);
      let finalImageUrl = imagePreview.trim();

      // Upload file blob to Supabase `scrapbook-photos` bucket when uploaded from device
      if (uploadMode === 'upload' && compressedBlob) {
        const fileName = `memory-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
        const { error: uploadError } = await supabase.storage
          .from(SCRAPBOOK_BUCKET)
          .upload(fileName, compressedBlob, {
            contentType: 'image/jpeg',
            upsert: false,
          });

        if (uploadError) {
          throw new Error(`Photo upload failed: ${uploadError.message}`);
        }

        const { data: publicUrlData } = supabase.storage
          .from(SCRAPBOOK_BUCKET)
          .getPublicUrl(fileName);

        finalImageUrl = publicUrlData.publicUrl;
      }

      const selectColumns = SCRAPBOOK_NOTES_LOCKED
        ? 'id, title, sender_name, location, tape_color, image_url, likes, created_at'
        : '*';

      const { data: insertedRow, error: insertError } = await supabase
        .from('memories')
        .insert({
          title: memoryTitle,
          sender_name: senderDisplay,
          location: memoryLocation,
          tape_color: selectedTapeColor,
          story: memoryStory,
          image_url: finalImageUrl,
          likes: 0,
        })
        .select(selectColumns)
        .single();

      if (insertError) {
        throw new Error(`Could not save memory: ${insertError.message}`);
      }

      const savedRow = insertedRow as unknown as SupabaseMemoryRow;
      cloudMemoryIdsRef.current.add(savedRow.id);

      const newMemory = mapSupabaseMemoryToPhoto(savedRow);
      setPhotos((prev) => [newMemory, ...prev]);
      setLikes((prev) => ({ ...prev, [savedRow.id]: savedRow.likes ?? 0 }));
      setIsAddModalOpen(false);

      // Reset Form
      setImagePreview('');
      setCompressedBlob(null);
      setCaption('');
      setFriendName('');
      setLocation('With Sam');
      setNote('');

      soundEffects.playLevelWinSound();
      fireGrandBirthdayConfetti();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong saving your memory.';
      alert(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="memories" className="relative py-20 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Chapter 1: The Scrapbook</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          {BIRTHDAY_DATA.gallery.heading}
        </h2>
        <p className="mt-3 text-stone-600 dark:text-stone-200 text-sm sm:text-base leading-relaxed font-normal">
          {BIRTHDAY_DATA.gallery.subheading}
        </p>

        {/* Action Controls: Add Memory & Restore */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAddModalOpen(true)}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer transition-all"
          >
            <Camera className="w-4 h-4 stroke-[2.5]" />
            <span>Add Your Favorite Memory with Sam 📸✨</span>
          </motion.button>

          {/* Photos Counter */}
          <div className="inline-flex items-center gap-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300 shadow-xs">
            {isLoadingCloud && <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />}
            <span>{photos.length} Cherished Memories</span>
          </div>

          {/* Restore Defaults button */}
          <button
            onClick={handleRestoreDefaults}
            title="Reset to default memories"
            className="px-3 py-2 rounded-full bg-stone-100 dark:bg-stone-800/80 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 text-xs font-medium flex items-center gap-1 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restore Originals</span>
          </button>
        </div>
      </div>

      {/* Empty State when all photos are deleted */}
      {photos.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white/70 dark:bg-[#181818]/90 backdrop-blur-sm rounded-3xl border border-dashed border-amber-300 dark:border-amber-500/30 max-w-xl mx-auto shadow-sm">
          <Camera className="w-12 h-12 text-amber-400 mx-auto mb-3" />
          <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-stone-800 dark:text-white">
            The Scrapbook is Empty!
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-300 mt-1 mb-5">
            Be the first friend to add a photo of you and Samyuktha.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add First Memory</span>
            </button>
            <button
              onClick={handleRestoreDefaults}
              className="px-4 py-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-semibold cursor-pointer flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Restore Defaults</span>
            </button>
          </div>
        </div>
      ) : (
        /* Scrapbook Polaroid Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 items-center">
          {photos.map((photo: BirthdayPhoto, idx: number) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -8,
                transition: { duration: 0.3 },
              }}
              onClick={() => handleOpenPhoto(idx)}
              className="group relative bg-white dark:bg-[#181818] p-4 pb-6 rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)] border border-stone-200/80 dark:border-white/10 cursor-pointer transition-shadow hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.22)]"
            >
              {/* Scrapbook Masking Tape on Top */}
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 shadow-xs backdrop-blur-xs transform -rotate-2 z-10 opacity-85 pointer-events-none"
                style={{
                  backgroundColor: photo.tapeColor || 'rgba(251, 191, 36, 0.85)',
                  clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
                }}
              />

              {/* Delete / Trash Button in Top-Right Corner */}
              <button
                type="button"
                onClick={(e) => handleDeletePhoto(photo.id, e)}
                title="Remove this memory from scrapbook"
                className="absolute top-4 right-4 z-20 w-7 h-7 rounded-full bg-stone-900/60 hover:bg-rose-600 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all shadow-md cursor-pointer hover:scale-110 active:scale-95"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              {/* Contributor / Memory Badge in Top-Left */}
              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-stone-900/75 backdrop-blur-sm text-white font-mono text-[11px] font-bold tracking-wider shadow">
                {photo.placeholderName}
              </div>

              {/* Photo Container */}
              <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-900 mb-4 mt-4">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ objectPosition: photo.id === 'img-1' ? '50% 25%' : 'center' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Expand Pill on Hover */}
                <div className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  <span>Enlarge</span>
                </div>
              </div>

              {/* Polaroid Handwritten Caption & Memory Tag */}
              <div className="px-1 space-y-2">
                <p className="font-['Caveat',cursive] text-2xl text-stone-900 dark:text-white font-bold leading-tight group-hover:text-rose-700 dark:group-hover:text-rose-400 transition-colors">
                  {photo.caption}
                </p>

                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-1 border-t border-stone-100 dark:border-stone-800">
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
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 transition-all active:scale-95 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span>{likes[photo.id] || 0}</span>
                  </button>
                  {SCRAPBOOK_NOTES_LOCKED ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                      <Lock className="w-3 h-3" />
                      <span>Note sealed</span>
                    </span>
                  ) : (
                    <span className="text-[11px] text-stone-400 dark:text-stone-500 font-medium">
                      Click to read note
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* =========================================================================
          MODAL: ADD YOUR FAVORITE MEMORY WITH SAM
          ========================================================================= */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, y: 25 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-white dark:bg-[#181818] rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 dark:border-white/12 my-8 max-h-[92vh] overflow-y-auto text-stone-900 dark:text-white"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-white flex items-center justify-center mx-auto shadow-md mb-2">
                  <Camera className="w-6 h-6" />
                </div>
                <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-stone-900 dark:text-white">
                  Add Your Memory with Sam ❤️
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                  Upload a photo of you and Sam, write your favorite story, and pin it to the scrapbook!
                </p>
              </div>

              <form onSubmit={handleAddMemorySubmit} className="space-y-4">
                {/* Photo Upload Mode Toggle: Upload file vs Image URL */}
                <div className="flex items-center justify-center p-1 bg-stone-100 dark:bg-stone-800 rounded-xl max-w-xs mx-auto">
                  <button
                    type="button"
                    onClick={() => setUploadMode('upload')}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      uploadMode === 'upload'
                        ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm'
                        : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadMode('url');
                      setCompressedBlob(null);
                    }}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      uploadMode === 'url'
                        ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm'
                        : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
                    }`}
                  >
                    <LinkIcon className="w-3.5 h-3.5" />
                    <span>Image Link</span>
                  </button>
                </div>

                {/* Upload from Device / Phone */}
                {uploadMode === 'upload' ? (
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-amber-300 dark:border-amber-500/40 hover:border-amber-500 bg-amber-50/40 dark:bg-amber-950/20 rounded-2xl p-6 text-center cursor-pointer transition-colors"
                    >
                      {imagePreview ? (
                        <div className="relative aspect-video max-h-48 w-full rounded-xl overflow-hidden mx-auto bg-stone-100 dark:bg-stone-900 shadow-inner">
                          <img
                            src={imagePreview}
                            alt="Selected preview"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white text-xs font-bold bg-stone-900/80 px-3 py-1.5 rounded-full">
                              Tap to Choose Another Photo
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-2">
                          <Upload className="w-8 h-8 text-amber-500 mb-2" />
                          <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
                            {isProcessingImage ? 'Optimizing photo...' : 'Tap to choose a photo from your device'}
                          </span>
                          <span className="text-[11px] text-stone-400 dark:text-stone-500 mt-1">
                            JPG, PNG, WEBP (automatically optimized for fast loading)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                      Direct Image URL *
                    </label>
                    <input
                      type="url"
                      placeholder="https://example.com/photo-with-sam.jpg"
                      value={imagePreview}
                      onChange={(e) => setImagePreview(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-900/40 text-sm outline-none transition-all"
                    />
                    {imagePreview && (
                      <div className="mt-2 relative aspect-video max-h-36 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700">
                        <img
                          src={imagePreview}
                          alt="URL preview"
                          className="w-full h-full object-cover"
                          onError={() => alert('Could not load image from this URL. Please verify the link.')}
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Memory Caption */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                    Memory Title / Caption *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Laughing our hearts out at the cafe with Sam 😂"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-900/40 text-sm outline-none transition-all"
                  />
                </div>

                {/* Friend Name & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                      Your Name / Tag
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Harshini, Deva, etc."
                      value={friendName}
                      onChange={(e) => setFriendName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-900/40 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                      Location / Occasion
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rooftop party, Beach trip"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-900/40 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Scrapbook Tape Color Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1.5">
                    Choose Masking Tape Color
                  </label>
                  <div className="flex items-center gap-2">
                    {TAPE_OPTIONS.map((tape) => (
                      <button
                        type="button"
                        key={tape.name}
                        onClick={() => setSelectedTapeColor(tape.color)}
                        className={`h-7 px-3 rounded-md text-xs font-bold text-stone-800 flex items-center gap-1 border-2 transition-all cursor-pointer shadow-xs ${
                          selectedTapeColor === tape.color
                            ? 'ring-2 ring-stone-900 dark:ring-white scale-105 shadow-md'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{
                          backgroundColor: tape.color,
                          borderColor: tape.border,
                        }}
                      >
                        {selectedTapeColor === tape.color && <Check className="w-3 h-3 stroke-[3]" />}
                        <span>{tape.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Story / Memory Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                    The Story Behind This Memory (Write anything!)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Remember when Sam started laughing uncontrollably and made everyone in the room laugh with her? That was unforgettable..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-900/40 text-sm outline-none transition-all leading-relaxed font-['Caveat',cursive] text-xl"
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2.5 rounded-full text-xs font-bold text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || isProcessingImage}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Uploading & Saving...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>Pin to Scrapbook ✨</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          LIGHTBOX MODAL FOR FULLSCREEN PHOTO VIEW (With Corner Trash & Navigation)
          ========================================================================= */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && photos[selectedPhotoIndex] && (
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
              className="relative max-w-3xl w-full bg-white dark:bg-[#181818] rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-white/12 text-stone-900 dark:text-white"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Delete / Trash Button inside Modal */}
              <button
                onClick={() => handleDeletePhoto(photos[selectedPhotoIndex].id)}
                title="Remove this photo from scrapbook"
                className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-stone-900/70 hover:bg-rose-600 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Modal Navigation Arrows */}
              {photos.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 dark:bg-stone-800/90 hover:bg-white dark:hover:bg-stone-700 text-stone-900 dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 dark:bg-stone-800/90 hover:bg-white dark:hover:bg-stone-700 text-stone-900 dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* High-res Image */}
              <div className="relative max-h-[60vh] sm:max-h-[65vh] w-full bg-stone-900 flex items-center justify-center overflow-hidden">
                <img
                  src={photos[selectedPhotoIndex].url}
                  alt={photos[selectedPhotoIndex].caption}
                  className="max-h-[60vh] sm:max-h-[65vh] w-full object-contain"
                />
              </div>

              {/* Story & Caption Details */}
              <div className="p-6 sm:p-8 bg-white dark:bg-[#181818]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 rounded-md border border-amber-200 dark:border-amber-500/40">
                    {photos[selectedPhotoIndex].placeholderName} • {photos[selectedPhotoIndex].location}
                  </span>
                  <button
                    onClick={(e) => handleLike(photos[selectedPhotoIndex].id, e)}
                    className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 transition-all cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>{likes[photos[selectedPhotoIndex].id] || 0} Likes</span>
                  </button>
                </div>

                <h3 className="font-['Playfair_Display',serif] text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
                  {photos[selectedPhotoIndex].caption}
                </h3>

                {SCRAPBOOK_NOTES_LOCKED ? (
                  <div className="mt-3 flex items-center gap-2.5 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-semibold bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-500/30">
                    <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>The story note inside is sealed until Samyuktha's birthday reveal!</span>
                  </div>
                ) : (
                  <p className="mt-3 text-stone-700 dark:text-stone-200 text-sm sm:text-base font-['Caveat',cursive] text-xl leading-relaxed bg-amber-50/60 dark:bg-stone-900/80 p-4 rounded-xl border border-amber-200/60 dark:border-amber-500/30">
                    "{photos[selectedPhotoIndex].note}"
                  </p>
                )}

                <p className="text-right text-xs text-stone-400 dark:text-stone-500 mt-3 font-mono">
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
