import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, X, Heart, HeartHandshake, Plus, Send, RotateCcw, Loader2, Lock } from 'lucide-react';
import { BIRTHDAY_DATA, MESSAGES_LOCKED } from '../../config/birthdayData';
import type { FriendMessage } from '../../config/birthdayData';
import { EnvelopeCard } from './EnvelopeCard';
import { soundEffects } from '../../utils/soundEffects';
import { fireHeartBurst, fireGrandBirthdayConfetti } from '../../utils/confetti';
import {
  supabase,
  isUuid,
  getLocalHiddenIds,
  fetchDeletedDefaultIds,
  markDefaultItemDeleted,
  clearDeletedDefaultIds,
  type SupabaseMessageRow,
} from '../../lib/supabase';

const ENVELOPE_THEMES = [
  {
    name: 'Rose Love',
    sealIcon: '❤️',
    color: {
      bg: 'from-rose-100 to-pink-200',
      border: 'border-rose-300',
      accent: 'text-rose-700',
      flap: 'bg-rose-200',
      seal: 'bg-rose-600',
      sealIcon: '❤️',
    },
  },
  {
    name: 'Royal Gold',
    sealIcon: '👑',
    color: {
      bg: 'from-amber-100 to-yellow-200',
      border: 'border-amber-300',
      accent: 'text-amber-800',
      flap: 'bg-amber-200',
      seal: 'bg-amber-600',
      sealIcon: '👑',
    },
  },
  {
    name: 'Starry Purple',
    sealIcon: '✨',
    color: {
      bg: 'from-purple-100 to-indigo-200',
      border: 'border-purple-300',
      accent: 'text-purple-800',
      flap: 'bg-purple-200',
      seal: 'bg-purple-600',
      sealIcon: '✨',
    },
  },
  {
    name: 'Lucky Emerald',
    sealIcon: '🍀',
    color: {
      bg: 'from-emerald-100 to-teal-200',
      border: 'border-emerald-300',
      accent: 'text-emerald-800',
      flap: 'bg-emerald-200',
      seal: 'bg-emerald-600',
      sealIcon: '🍀',
    },
  },
  {
    name: 'Sky Blue',
    sealIcon: '💌',
    color: {
      bg: 'from-sky-100 to-cyan-200',
      border: 'border-sky-300',
      accent: 'text-sky-800',
      flap: 'bg-sky-200',
      seal: 'bg-sky-600',
      sealIcon: '💌',
    },
  },
];

const formatMessageDate = (isoDate?: string): string => {
  if (!isoDate) return 'Just now';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Just now';
  return parsed.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const mapSupabaseMessageToFriend = (row: Partial<SupabaseMessageRow> & Pick<SupabaseMessageRow, 'id' | 'sender_name' | 'envelope_style' | 'likes' | 'created_at'>): FriendMessage => {
  const matchedTheme =
    ENVELOPE_THEMES.find((t) => t.name === row.envelope_style) || ENVELOPE_THEMES[0];

  return {
    id: row.id,
    senderName: row.sender_name,
    relationship: '',
    previewHint: 'Birthday message inside ✨',
    message: row.message_text || '',
    envelopeColor: matchedTheme.color,
    signature: `— ${row.sender_name}`,
    date: formatMessageDate(row.created_at),
  };
};

const HIDDEN_DEFAULT_MESSAGES_KEY = 'sam_hidden_default_messages';

export const BirthdayMessageGallery: React.FC = () => {
  const [activeMessage, setActiveMessage] = useState<FriendMessage | null>(null);

  // Friends messages merged from Supabase + visible static defaults
  const [friends, setFriends] = useState<FriendMessage[]>(() => {
    const hidden = new Set(getLocalHiddenIds(HIDDEN_DEFAULT_MESSAGES_KEY));
    return BIRTHDAY_DATA.messagesSection.friends.filter((f) => !hidden.has(f.id));
  });
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [isLoadingCloud, setIsLoadingCloud] = useState<boolean>(Boolean(supabase));
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [sealedNotice, setSealedNotice] = useState<string | null>(null);
  const cloudMessageIdsRef = useRef<Set<string>>(new Set());
  const deletingIdsRef = useRef<Set<string>>(new Set());
  const noticeTimerRef = useRef<number | null>(null);

  // Modal State for Adding a New Message
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);

  const fetchMessagesFromSupabase = async (includeHiddenDefaults = false) => {
    if (!supabase) {
      const hidden = includeHiddenDefaults
        ? new Set<string>()
        : new Set(getLocalHiddenIds(HIDDEN_DEFAULT_MESSAGES_KEY));
      setFriends(BIRTHDAY_DATA.messagesSection.friends.filter((f) => !hidden.has(f.id)));
      setIsLoadingCloud(false);
      return;
    }

    try {
      setIsLoadingCloud(true);
      // When MESSAGES_LOCKED is true, omit `message_text` so locked messages stay private until unlocked
      const selectColumns = MESSAGES_LOCKED
        ? 'id, sender_name, envelope_style, likes, created_at'
        : '*';

      const [messagesRes, hiddenIds] = await Promise.all([
        supabase.from('messages').select(selectColumns).order('created_at', { ascending: false }),
        includeHiddenDefaults
          ? Promise.resolve(new Set<string>())
          : fetchDeletedDefaultIds('message', HIDDEN_DEFAULT_MESSAGES_KEY),
      ]);

      if (messagesRes.error) {
        console.error('Error fetching Supabase messages:', messagesRes.error.message);
        return;
      }

      const rows = (messagesRes.data || []) as unknown as SupabaseMessageRow[];
      cloudMessageIdsRef.current = new Set(rows.map((r) => r.id));

      const visibleDefaults = BIRTHDAY_DATA.messagesSection.friends.filter(
        (f) => !hiddenIds.has(f.id)
      );
      const cloudMessages = rows.map(mapSupabaseMessageToFriend);
      setFriends([...cloudMessages, ...visibleDefaults]);

      setLikes((prev) => {
        const merged = { ...prev };
        rows.forEach((row) => {
          merged[row.id] = row.likes ?? 0;
        });
        return merged;
      });
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setIsLoadingCloud(false);
    }
  };

  useEffect(() => {
    fetchMessagesFromSupabase();
  }, []);

  const showSealedNotice = (text: string) => {
    setSealedNotice(text);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setSealedNotice(null);
    }, 3500);
  };

  const handleOpenEnvelope = (friend: FriendMessage) => {
    if (MESSAGES_LOCKED) {
      soundEffects.playPointSound();
      showSealedNotice(
        `🔒 ${friend.senderName}'s message is sealed and locked until Sam's birthday reveal!`
      );
      return;
    }

    setActiveMessage(friend);

    // Sound and heart burst
    soundEffects.playEnvelopeOpenSound();
    fireHeartBurst(0.5, 0.45);
  };

  const handleClose = () => {
    setActiveMessage(null);
  };

  const handleLikeMessage = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextLikes = (likes[id] || 0) + 1;
    setLikes((prev) => ({ ...prev, [id]: nextLikes }));
    soundEffects.playConfettiPop();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    fireHeartBurst(rect.left / window.innerWidth, rect.top / window.innerHeight);

    if (supabase && cloudMessageIdsRef.current.has(id)) {
      const { error } = await supabase
        .from('messages')
        .update({ likes: nextLikes })
        .eq('id', id);

      if (error) {
        console.error('Failed to update message likes:', error.message);
      }
    }
  };

  const handleDeleteLetter = async (id: string) => {
    if (deletingIdsRef.current.has(id)) return;
    if (!window.confirm('Permanently remove this message?')) {
      return;
    }

    deletingIdsRef.current.add(id);
    const isCloud = cloudMessageIdsRef.current.has(id) || isUuid(id);

    try {
      if (isCloud) {
        if (!supabase) {
          alert('Supabase is not configured. Could not delete message.');
          return;
        }

        const { error } = await supabase
          .from('messages')
          .delete()
          .eq('id', id);

        if (error) {
          console.error('Supabase delete message error:', error.message);
          alert(`Failed to delete message from Supabase: ${error.message}`);
          return;
        }

        cloudMessageIdsRef.current.delete(id);
      } else {
        // Static hardcoded default entry from birthdayData.ts -> persist in `deleted_items`
        await markDefaultItemDeleted('message', id, HIDDEN_DEFAULT_MESSAGES_KEY);
      }

      if (activeMessage?.id === id) {
        setActiveMessage(null);
      }
      setFriends((prev) => prev.filter((f) => f.id !== id));
      soundEffects.playPointSound();
    } finally {
      deletingIdsRef.current.delete(id);
    }
  };

  const handleRestoreDefaults = async () => {
    if (window.confirm('Reload messages from the cloud?')) {
      await clearDeletedDefaultIds('message', HIDDEN_DEFAULT_MESSAGES_KEY);
      await fetchMessagesFromSupabase(true);
      soundEffects.playConfettiPop();
    }
  };

  const handleAddLetterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!senderName.trim() || !messageText.trim()) return;

    if (!supabase) {
      alert('Supabase is not configured. Please check your environment variables.');
      return;
    }

    const theme = ENVELOPE_THEMES[selectedThemeIndex] || ENVELOPE_THEMES[0];

    try {
      setIsSubmitting(true);
      const selectColumns = MESSAGES_LOCKED
        ? 'id, sender_name, envelope_style, likes, created_at'
        : '*';

      const { data: insertedRow, error } = await supabase
        .from('messages')
        .insert({
          sender_name: senderName.trim(),
          envelope_style: theme.name,
          message_text: messageText.trim(),
          likes: 0,
        })
        .select(selectColumns)
        .single();

      if (error) {
        throw new Error(`Could not save message: ${error.message}`);
      }

      const savedRow = insertedRow as unknown as SupabaseMessageRow;
      cloudMessageIdsRef.current.add(savedRow.id);

      const newLetter = mapSupabaseMessageToFriend(savedRow);
      setFriends((prev) => [newLetter, ...prev]);
      setLikes((prev) => ({ ...prev, [savedRow.id]: savedRow.likes ?? 0 }));
      setIsAddModalOpen(false);
      setSenderName('');
      setMessageText('');
      soundEffects.playEnvelopeOpenSound();
      fireGrandBirthdayConfetti();
      if (MESSAGES_LOCKED) {
        showSealedNotice('🔒 Your message has been sealed & locked for Samyuktha!');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong saving your message.';
      alert(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="messages" className="relative py-24 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-300 border border-rose-300 dark:border-rose-500/40 text-xs font-semibold uppercase tracking-wider mb-3">
          <Mail className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
          <span>Chapter 2: Messages</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          {BIRTHDAY_DATA.messagesSection.heading}
        </h2>
        <p className="mt-3 text-stone-600 dark:text-stone-200 text-sm sm:text-base leading-relaxed font-normal">
          {MESSAGES_LOCKED
            ? "Personal birthday messages from friends celebrating Sam. All envelopes are sealed & locked until Samyuktha's birthday!"
            : BIRTHDAY_DATA.messagesSection.subheading}
        </p>

        {/* Action Controls: Add Message & Counter */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAddModalOpen(true)}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Write a Message to Sam ✉️✨</span>
          </motion.button>

          {/* Total sealed messages counter */}
          <div className="inline-flex items-center gap-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md px-5 py-2 rounded-full border border-stone-200 dark:border-stone-800 shadow-xs">
            {isLoadingCloud ? (
              <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
            ) : MESSAGES_LOCKED ? (
              <Lock className="w-4 h-4 text-rose-500" />
            ) : (
              <HeartHandshake className="w-4 h-4 text-rose-500" />
            )}
            <span className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300">
              {friends.length} Sealed Messages
            </span>
          </div>
        </div>

        {/* Sealed Lock Toast Notice */}
        <AnimatePresence>
          {sealedNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-950/90 text-rose-100 border border-rose-500/40 text-xs sm:text-sm font-semibold shadow-lg"
            >
              <span>{sealedNotice}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Empty State when all messages are deleted */}
      {friends.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white/70 dark:bg-[#181818]/90 backdrop-blur-sm rounded-3xl border border-dashed border-rose-200 dark:border-rose-500/30 max-w-xl mx-auto shadow-sm">
          <Mail className="w-12 h-12 text-rose-300 mx-auto mb-3" />
          <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-stone-800 dark:text-white">
            No Messages Yet!
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-300 mt-1 mb-5">
            Be the first friend to leave a sealed birthday message for Sam.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Write First Message
            </button>
            <button
              onClick={handleRestoreDefaults}
              className="px-4 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs border border-stone-300 cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restore Defaults
            </button>
          </div>
        </div>
      ) : (
        /* Grid of Sealed Envelopes */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {friends.map((friend: FriendMessage, index: number) => (
            <EnvelopeCard
              key={friend.id}
              friend={friend}
              likesCount={likes[friend.id] || 0}
              isLocked={MESSAGES_LOCKED}
              onOpen={() => handleOpenEnvelope(friend)}
              onLike={handleLikeMessage}
              onDelete={handleDeleteLetter}
              index={index}
            />
          ))}
        </div>
      )}

      {/* =========================================================================
          MODAL: WRITE A NEW SECRET LETTER FOR SAM
          ========================================================================= */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white dark:bg-[#181818] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-rose-200/90 dark:border-rose-500/30 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">✉️</span>
                <h3 className="font-['Playfair_Display',serif] text-2xl font-black text-rose-950 dark:text-rose-300">
                  Write a Message to Sam
                </h3>
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
                Your message will be sealed with a wax stamp and placed in Chapter 2 for Sam to open!
              </p>

              <form onSubmit={handleAddLetterSubmit} className="space-y-4">
                {/* Sender Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul, Priya, Ananya..."
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/40 text-sm outline-none transition-all font-medium"
                  />
                </div>

                {/* Envelope Color Theme Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1.5">
                    Choose Envelope Style & Wax Seal
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {ENVELOPE_THEMES.map((th, idx) => (
                      <button
                        type="button"
                        key={th.name}
                        onClick={() => setSelectedThemeIndex(idx)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all cursor-pointer bg-gradient-to-br ${th.color.bg} ${
                          selectedThemeIndex === idx
                            ? 'border-rose-600 ring-2 ring-rose-300 scale-105 shadow-md'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <span className="text-lg">{th.sealIcon}</span>
                        <span className="text-[9px] font-bold text-stone-700 mt-0.5 truncate max-w-full">
                          {th.name.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Letter Content Textarea */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                    Your Birthday Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Dear Samyuktha, Wishing you the happiest birthday ever!..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#121212] text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/40 text-sm outline-none transition-all leading-relaxed font-['Caveat',cursive] text-xl"
                  />
                </div>

                {/* Submit & Cancel Buttons */}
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
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending to Cloud...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Seal & Deliver Message ✨</span>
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
          UNFOLDING LETTER MODAL
          ========================================================================= */}
      <AnimatePresence>
        {!MESSAGES_LOCKED && activeMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          >
            {/* Parchment Letter Container */}
            <motion.div
              initial={{ scale: 0.8, y: 50, rotateX: 30 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.8, y: 40, opacity: 0 }}
              transition={{ type: 'spring', damping: 22, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-[#fcf9f2] text-stone-900 rounded-3xl p-6 sm:p-10 shadow-2xl border-4 border-amber-200/90 overflow-hidden"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.04) 0%, transparent 80%)`,
              }}
            >
              {/* Decorative Wax Seal Stamp on Top */}
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-full ${activeMessage.envelopeColor.seal} text-white flex items-center justify-center text-sm shadow-md border-2 border-yellow-200`}
                >
                  {activeMessage.envelopeColor.sealIcon}
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase text-stone-400 font-bold tracking-widest">
                    Confidential Letter
                  </p>
                  <p className="text-xs font-semibold text-stone-700">
                    From {activeMessage.senderName}
                    {activeMessage.relationship && activeMessage.relationship.trim() !== '' && (
                      <span className="text-stone-500 font-normal"> ({activeMessage.relationship})</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200/70 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Letter Content */}
              <div className="pt-14 pb-4">
                {/* Salutation */}
                <div className="mb-6 border-b border-amber-900/10 pb-3 flex items-baseline justify-between">
                  <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-black text-rose-950">
                    Dearest Samyuktha,
                  </h3>
                  <span className="text-xs font-mono text-stone-400">
                    {activeMessage.date}
                  </span>
                </div>

                {/* Handwritten Heartfelt Message Body */}
                <div className="space-y-4 font-['Caveat',cursive] text-2xl sm:text-3xl text-stone-800 leading-relaxed sm:leading-loose">
                  <p>
                    "{activeMessage.message}"
                  </p>
                </div>

                {/* Sign-off & Like Button & Signature */}
                <div className="mt-8 pt-4 border-t border-amber-900/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => handleLikeMessage(activeMessage.id, e)}
                    className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 transition-all cursor-pointer active:scale-95 shadow-xs"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>{likes[activeMessage.id] || 0} Loves</span>
                  </button>

                  <p className="font-['Caveat',cursive] text-2xl sm:text-3xl font-bold text-amber-900">
                    {activeMessage.signature}
                  </p>
                </div>
              </div>

              {/* Fold & Close Button */}
              <div className="mt-6 text-center">
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-full bg-stone-900 text-white font-semibold text-xs sm:text-sm hover:bg-stone-800 transition-all shadow cursor-pointer inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Fold & Store Message</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
