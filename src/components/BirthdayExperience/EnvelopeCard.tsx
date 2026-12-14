import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Trash2, Heart, Lock } from 'lucide-react';
import type { FriendMessage } from '../../config/birthdayData';

interface EnvelopeCardProps {
  friend: FriendMessage;
  likesCount?: number;
  isLocked?: boolean;
  onOpen: () => void;
  onLike?: (id: string, e: React.MouseEvent) => void;
  onDelete?: (id: string) => void;
  index: number;
}

export const EnvelopeCard: React.FC<EnvelopeCardProps> = ({
  friend,
  likesCount = 0,
  isLocked = false,
  onOpen,
  onLike,
  onDelete,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.04, y: -6 }}
      onClick={onOpen}
      className="group relative cursor-pointer"
    >
      {/* 3D Physical Envelope Presentation */}
      <div
        className={`relative w-full min-h-[235px] rounded-2xl bg-gradient-to-br ${friend.envelopeColor.bg} border-2 ${friend.envelopeColor.border} shadow-[0_12px_30px_-5px_rgba(0,0,0,0.1)] group-hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.2)] transition-all p-4 sm:p-5 flex flex-col justify-between overflow-hidden`}
      >
        {/* Subtle envelope paper texture & angled flap shadows */}
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/20 clip-envelope-flap pointer-events-none" />

        {/* Delete / Trash Button in Top Left Corner */}
        {onDelete && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(friend.id);
            }}
            title="Remove this letter"
            className="absolute top-3 left-3 z-30 w-7 h-7 rounded-full bg-stone-900/60 hover:bg-rose-600 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all shadow-md cursor-pointer hover:scale-110 active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Envelope Stamp in top right corner */}
        <div className="absolute top-3.5 right-3.5 w-11 h-13 rounded border border-dashed border-stone-400 bg-white/80 flex flex-col items-center justify-center shadow-xs">
          <span className="text-sm">{friend.envelopeColor.sealIcon}</span>
          <span className="text-[8px] font-mono uppercase text-stone-500 font-bold tracking-tighter">
            AIR MAIL
          </span>
        </div>

        {/* Envelope Header (Status & Recipient) */}
        <div className="relative z-10">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 bg-rose-100/90 px-2 py-0.5 rounded-full border border-rose-300 animate-pulse">
              {isLocked ? <Lock className="w-3 h-3" /> : <Mail className="w-3 h-3" />}
              <span>{isLocked ? 'Sealed & Locked' : 'Sealed Secret'}</span>
            </span>
          </div>
          {friend.relationship ? (
            <p className="text-[11px] font-mono text-stone-500 mt-2 uppercase tracking-wider">
              {friend.relationship}
            </p>
          ) : (
            <p className="text-[11px] font-mono text-stone-400 mt-2 uppercase tracking-wider">
              Birthday Message
            </p>
          )}
        </div>

        {/* Sender Name in Handwritten Serif */}
        <div className="relative z-10 text-center my-auto">
          <p className="text-xs text-stone-500 font-serif italic">From</p>
          <p className="font-['Caveat',cursive] text-3xl sm:text-4xl font-bold text-stone-900 group-hover:text-rose-700 transition-colors">
            {friend.senderName}
          </p>
          <p className="text-[11px] text-stone-500 mt-0.5 truncate max-w-[200px] mx-auto italic">
            "{friend.previewHint}"
          </p>
        </div>

        {/* Wax Seal & Heart Reaction in Bottom Row */}
        <div className="relative z-10 flex items-center justify-between pt-2 border-t border-black/5">
          {onLike ? (
            <button
              type="button"
              onClick={(e) => onLike(friend.id, e)}
              title="Like this message"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 hover:bg-rose-50 text-rose-700 border border-rose-200/80 text-[11px] font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
              <span>{likesCount}</span>
            </button>
          ) : (
            <span className="text-[10px] text-stone-400 font-mono">{friend.date}</span>
          )}

          <motion.div
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className={`w-10 h-10 rounded-full ${friend.envelopeColor.seal} shadow-md flex items-center justify-center text-white text-base border-2 border-yellow-300/80`}
          >
            {friend.envelopeColor.sealIcon}
          </motion.div>

          <span className="text-xs font-semibold text-stone-600 group-hover:text-stone-950 flex items-center gap-1">
            {isLocked ? (
              <>
                <Lock className="w-3 h-3 text-rose-600" />
                <span>Sealed</span>
              </>
            ) : (
              'Tap to open'
            )}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
