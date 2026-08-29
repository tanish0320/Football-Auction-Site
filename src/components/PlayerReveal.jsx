import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const PlayerReveal = ({ player, lotNumber, totalLots, children }) => {
  const [isRevealing, setIsRevealing] = useState(true);

  useEffect(() => {
    setIsRevealing(true);
    const timer = setTimeout(() => {
      setIsRevealing(false);
    }, player?.rating >= 90 ? 1100 : 800);
    return () => clearTimeout(timer);
  }, [player?.id]);

  if (!player) return null;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {isRevealing ? (
          <motion.div
            key={`reveal-${player.id}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center p-6 bg-surface-container-highest/90 border-2 border-primary-fixed-dim rounded shadow-[0_0_40px_rgba(0,230,60,0.3)] clip-corner max-w-sm"
          >
            <span className="font-label-caps text-xs text-secondary-fixed-dim tracking-[0.3em] uppercase mb-2 animate-pulse">
              INCOMING LOT #{lotNumber} OF {totalLots || 100}
            </span>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-display-lg text-7xl font-bold text-primary-fixed-dim italic drop-shadow-[0_0_20px_rgba(0,230,60,0.8)]"
            >
              {player.rating}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-headline-xl text-3xl text-on-surface uppercase italic mt-1"
            >
              {player.name}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="font-label-caps text-sm text-on-surface-variant uppercase tracking-widest mt-1"
            >
              {player.position} • {player.nationality}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key={`active-${player.id}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex flex-col items-center justify-center"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
