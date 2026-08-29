import React from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const WorldCupBallSelector = ({ selectedBall, onNext, onPrev }) => {
  return (
    <div className="flex flex-col items-center select-none mt-2">
      <div className="bento-panel px-5 py-3 border border-secondary-fixed-dim/60 shadow-[0_0_20px_rgba(241,193,0,0.2)] clip-corner flex flex-col items-center min-w-[260px] text-center">
        <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.25em]">
          OFFICIAL WORLD CUP MATCH BALL
        </span>

        {/* Year Carousel Selector (◀ 2022 ▶) */}
        <div className="flex items-center justify-between w-full my-1">
          <button
            onClick={() => {
              audioService.playClick();
              onPrev();
            }}
            onMouseEnter={() => audioService.playHover()}
            className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim flex items-center justify-center font-display-lg text-lg transition-all active:scale-95 clip-corner-sm"
          >
            ◀
          </button>

          <motion.div
            key={selectedBall.year}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="font-display-lg text-3xl font-bold text-secondary-fixed-dim tracking-widest drop-shadow-[0_0_10px_rgba(241,193,0,0.5)] px-4"
          >
            {selectedBall.year}
          </motion.div>

          <button
            onClick={() => {
              audioService.playClick();
              onNext();
            }}
            onMouseEnter={() => audioService.playHover()}
            className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim flex items-center justify-center font-display-lg text-lg transition-all active:scale-95 clip-corner-sm"
          >
            ▶
          </button>
        </div>

        {/* Ball Official Name & Edition */}
        <motion.div
          key={selectedBall.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center mt-0.5"
        >
          <span className="font-headline-lg text-base text-on-surface uppercase italic font-bold tracking-wider">
            {selectedBall.name}
          </span>
          <span className="font-label-caps text-[9px] text-primary-fixed-dim uppercase tracking-widest">
            {selectedBall.edition}
          </span>
        </motion.div>
      </div>
    </div>
  );
};
