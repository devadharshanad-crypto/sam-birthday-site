import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GiftOpeningExperience } from './components/GiftIntro/GiftOpeningExperience';
import { BirthdayExperience } from './components/BirthdayExperience/BirthdayExperience';

export const App: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState<boolean>(false);

  const handleUnwrapped = () => {
    setIsRevealed(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRewrap = () => {
    setIsRevealed(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="w-full min-h-screen bg-[#faf7f2] font-sans antialiased text-[#2c2523] selection:bg-rose-200 selection:text-rose-900">
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="gift-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-full"
          >
            <GiftOpeningExperience onUnwrapped={handleUnwrapped} />
          </motion.div>
        ) : (
          <motion.div
            key="revealed-screen"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full min-h-screen"
          >
            <BirthdayExperience onRewrap={handleRewrap} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
