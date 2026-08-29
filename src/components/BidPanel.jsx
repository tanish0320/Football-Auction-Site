import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioService } from '../services/audioService';

export const BidPanel = ({ 
  currentBid = 0, 
  currentBidder = null, 
  userBudget = 100, 
  minIncrement = 1, 
  onPlaceBid, 
  bidError = null 
}) => {
  const [customIncrement, setCustomIncrement] = useState(0);

  const safeBid = typeof currentBid === 'number' && !isNaN(currentBid) ? currentBid : 0;
  const safeBudget = typeof userBudget === 'number' && !isNaN(userBudget) ? userBudget : 100;
  const safeInc = typeof minIncrement === 'number' && !isNaN(minIncrement) ? minIncrement : 1;

  const nextMinBid = safeBid === 0 ? 1 : safeBid + (customIncrement || safeInc);

  const handleBidClick = (amount) => {
    audioService.playClick();
    if (onPlaceBid) onPlaceBid(amount);
  };

  return (
    <div className="flex flex-col gap-4 w-full select-none">
      {/* Current Bid Banner Box */}
      <div className="bento-panel p-6 flex flex-col items-center justify-center text-center relative overflow-hidden border-2 border-secondary-fixed-dim/60 shadow-[0_0_25px_rgba(241,193,0,0.15)]">
        <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest mb-1">
          CURRENT HIGHEST BID
        </span>

        {/* Animated Bid Value */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={safeBid}
            initial={{ opacity: 0, y: -15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.2 }}
            className="font-display-lg text-5xl md:text-6xl font-bold text-secondary-fixed-dim drop-shadow-[0_0_20px_rgba(241,193,0,0.4)] my-1"
          >
            ₹{safeBid} CR
          </motion.div>
        </AnimatePresence>

        {/* Leading Bidder Indicator */}
        <div className="inline-flex items-center gap-2 bg-surface-container-highest px-4 py-1 border border-outline-variant rounded-DEFAULT mt-1">
          <span className="w-2.5 h-2.5 rounded-full bg-primary-fixed-dim animate-pulse" />
          <span className="font-label-caps text-xs text-on-surface uppercase tracking-wider">
            {currentBidder ? `LEADING: ${currentBidder.name}` : 'NO BIDS YET'}
          </span>
        </div>
      </div>

      {/* Error / Alert Message Banner */}
      {bidError && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-2.5 bg-error-container border border-error text-on-error-container font-label-caps text-xs uppercase flex items-center justify-center gap-2 clip-corner-sm text-center font-bold animate-shake"
        >
          <span className="material-symbols-outlined text-sm">warning</span>
          <span>{bidError}</span>
        </motion.div>
      )}

      {/* Action Controls Box */}
      <div className="bento-panel p-4 flex flex-col gap-3">
        <div className="flex justify-between items-end border-b border-outline-variant pb-2">
          <div>
            <span className="font-label-caps text-[10px] text-on-surface-variant block">YOUR REMAINING PURSE</span>
            <span className={`font-stat-value text-lg md:text-xl ${safeBudget < nextMinBid ? 'text-error' : 'text-on-surface'}`}>
              ₹{safeBudget} CR
            </span>
          </div>

          <div className="text-right">
            <span className="font-label-caps text-[10px] text-on-surface-variant block">NEXT MINIMUM BID</span>
            <span className="font-stat-value text-lg md:text-xl text-primary-fixed-dim">
              ₹{nextMinBid} CR
            </span>
          </div>
        </div>

        {/* Primary BID CTA Button */}
        <button
          onClick={() => handleBidClick(nextMinBid)}
          onMouseEnter={() => audioService.playHover()}
          disabled={safeBudget < nextMinBid}
          className={`w-full py-4 font-headline-xl text-2xl md:text-3xl uppercase font-bold flex items-center justify-center gap-3 relative overflow-hidden group clip-button active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,230,60,0.3)] ${
            safeBudget < nextMinBid 
              ? 'bg-surface-container-high border border-outline-variant text-on-surface-variant cursor-not-allowed opacity-60' 
              : 'bg-primary-fixed-dim text-background hover:bg-primary-fixed'
          }`}
        >
          {/* Energy Sweep Background Effect */}
          <div className="absolute inset-0 bg-white/25 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
          <span className="material-symbols-outlined text-3xl relative z-10">gavel</span>
          <span className="relative z-10 tracking-wider">
            {safeBudget < nextMinBid ? 'INSUFFICIENT FUNDS' : `BID ₹${nextMinBid} CR`}
          </span>
        </button>

        {/* Increment Quick Buttons */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 5].map((inc) => (
            <button
              key={inc}
              onClick={() => handleBidClick(safeBid === 0 ? inc : safeBid + inc)}
              onMouseEnter={() => audioService.playHover()}
              disabled={safeBudget < (safeBid + inc)}
              className="bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary-fixed-dim hover:text-primary-fixed-dim font-stat-value text-lg py-2.5 active:bg-surface-container-highest transition-all clip-corner-sm"
            >
              +{inc} CR
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
