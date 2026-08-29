import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { audioService } from '../services/audioService';

export const SoldOverlay = ({ soldRecord, soldInfo, isUnsold: isUnsoldProp }) => {
  const activeRecord = soldRecord || soldInfo || null;
  if (!activeRecord) return null;

  const player = activeRecord.player || {};
  const status = activeRecord.status || (isUnsoldProp ? 'UNSOLD' : 'SOLD');
  const winner = activeRecord.winner || null;
  const winningBid = activeRecord.winningBid || 0;
  const isSold = status === 'SOLD' && winner;

  useEffect(() => {
    if (isSold) {
      audioService.playSold();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00e63c', '#ffe08b', '#ffffff']
        });
      } catch (e) {}
    }
  }, [isSold]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md select-none p-4">
      <motion.div 
        initial={{ scale: 0.7, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
        className="w-full max-w-lg bento-panel border-4 border-primary-fixed-dim p-8 shadow-[0_0_50px_rgba(0,230,60,0.5)] clip-corner text-center relative overflow-hidden"
      >
        {/* Top Hammer Icon */}
        <div className="w-16 h-16 rounded-full bg-primary-fixed-dim/20 border-2 border-primary-fixed-dim flex items-center justify-center mx-auto mb-4 animate-bounce">
          <span className="material-symbols-outlined text-primary-fixed-dim text-4xl">
            {isSold ? 'gavel' : 'block'}
          </span>
        </div>

        {/* Status Header */}
        <h2 className="font-display-lg text-6xl md:text-7xl font-bold italic tracking-tighter uppercase drop-shadow-[0_0_20px_rgba(0,230,60,0.8)] text-primary-fixed-dim leading-none">
          {isSold ? 'SOLD!' : 'UNSOLD / SKIPPED'}
        </h2>

        {/* Player Name */}
        <h3 className="font-headline-xl text-3xl text-on-surface uppercase italic mt-3">
          {player.name || 'PLAYER'}
        </h3>

        {/* Winner & Price Info */}
        {isSold && winner ? (
          <div className="mt-4 p-4 bg-surface-container-high border border-primary-fixed-dim/50 clip-corner-sm">
            <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
              WINNING MANAGER & PRICE
            </span>
            <div className="font-display-lg text-4xl text-secondary-fixed-dim uppercase tracking-wider">
              {winner.name || 'Manager'}
            </div>
            <div className="font-stat-value text-3xl text-primary-fixed-dim mt-1">
              ₹{winningBid} CR
            </div>
          </div>
        ) : (
          <p className="font-body-md text-on-surface-variant mt-2">
            No valid bids received. Returning player to pool.
          </p>
        )}

        <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mt-6 animate-pulse">
          PREPARING NEXT REVEAL...
        </span>
      </motion.div>
    </div>
  );
};
