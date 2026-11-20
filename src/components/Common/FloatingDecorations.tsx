import React from 'react';
import { motion } from 'framer-motion';

export const FloatingDecorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft Watermark Portrait Silhouette in Page Background */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[550px] h-[750px] opacity-[0.06] blur-sm bg-no-repeat bg-contain pointer-events-none"
        style={{
          backgroundImage: 'url(/den.jpg)',
          backgroundPosition: 'center right',
        }}
      />

      {/* Soft gradient ambient lights */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-rose-200/40 blur-3xl" />
      <div className="absolute top-2/3 -right-20 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 w-72 h-72 rounded-full bg-emerald-200/30 blur-3xl" />

      {/* Floating gentle balloons */}
      <motion.div
        animate={{ y: [0, -35, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 left-[5%] text-4xl opacity-50 filter drop-shadow-md select-none hidden md:block"
      >
        🎈
      </motion.div>
      <motion.div
        animate={{ y: [0, -45, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-48 right-[7%] text-5xl opacity-45 filter drop-shadow-md select-none hidden md:block"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{ y: [0, -25, 0], rotate: [-8, 6, -8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-40 left-[8%] text-3xl opacity-40 filter drop-shadow-md select-none hidden lg:block"
      >
        🎀
      </motion.div>
      <motion.div
        animate={{ y: [0, -40, 0], rotate: [4, -4, 4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
        className="absolute bottom-60 right-[10%] text-4xl opacity-50 filter drop-shadow-md select-none hidden lg:block"
      >
        🎉
      </motion.div>
    </div>
  );
};
