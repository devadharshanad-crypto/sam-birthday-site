import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, X, Heart, HeartHandshake } from 'lucide-react';
import { BIRTHDAY_DATA } from '../../config/birthdayData';
import type { FriendMessage } from '../../config/birthdayData';
import { EnvelopeCard } from './EnvelopeCard';
import { soundEffects } from '../../utils/soundEffects';
import { fireHeartBurst } from '../../utils/confetti';

export const BirthdayMessageGallery: React.FC = () => {
  const [activeMessage, setActiveMessage] = useState<FriendMessage | null>(null);
  const [openedIds, setOpenedIds] = useState<Set<string>>(new Set());

  const friends = BIRTHDAY_DATA.messagesSection.friends;

  const handleOpenEnvelope = (friend: FriendMessage) => {
    setActiveMessage(friend);
    setOpenedIds((prev) => new Set([...prev, friend.id]));

    // Sound and heart burst
    soundEffects.playEnvelopeOpenSound();
    fireHeartBurst(0.5, 0.45);
  };

  const handleClose = () => {
    setActiveMessage(null);
  };

  return (
    <section id="messages" className="relative py-24 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 border border-rose-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Mail className="w-3.5 h-3.5 text-rose-600" />
          <span>Chapter 2: Secret Letters</span>
        </div>
        <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          {BIRTHDAY_DATA.messagesSection.heading}
        </h2>
        <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
          {BIRTHDAY_DATA.messagesSection.subheading}
        </p>

        {/* Counter showing how many messages Den has opened */}
        <div className="mt-6 inline-flex items-center gap-3 bg-white/80 backdrop-blur-md px-5 py-2 rounded-full border border-stone-200 shadow-xs">
          <HeartHandshake className="w-4 h-4 text-rose-500" />
          <span className="text-xs sm:text-sm font-semibold text-stone-700">
            Opened {openedIds.size} of {friends.length} secret letters
          </span>
          {/* Progress bar */}
          <div className="w-20 h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-500 rounded-full"
              style={{ width: `${(openedIds.size / friends.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Sealed Envelopes */}
      <div className={`grid grid-cols-1 ${friends.length === 2 ? 'sm:grid-cols-2 max-w-2xl mx-auto' : friends.length === 3 ? 'sm:grid-cols-3 max-w-5xl mx-auto' : 'sm:grid-cols-2 lg:grid-cols-4'} gap-6 sm:gap-8`}>
        {friends.map((friend: FriendMessage, index: number) => (
          <EnvelopeCard
            key={friend.id}
            friend={friend}
            isOpened={openedIds.has(friend.id)}
            onOpen={() => handleOpenEnvelope(friend)}
            index={index}
          />
        ))}
      </div>

      {/* =========================================================================
          UNFOLDING LETTER MODAL
          ========================================================================= */}
      <AnimatePresence>
        {activeMessage && (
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

                {/* Sign-off & Signature */}
                <div className="mt-8 pt-4 border-t border-amber-900/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-rose-700 font-semibold">
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>Sent with endless love</span>
                  </div>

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
                  <span>Fold & Store Letter</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
