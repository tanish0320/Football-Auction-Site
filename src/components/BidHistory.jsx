import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BidHistory = ({ bidHistory, bids }) => {
  const historyList = Array.isArray(bidHistory) ? bidHistory : (Array.isArray(bids) ? bids : []);

  return (
    <div className="bento-panel flex-1 flex flex-col h-full select-none overflow-hidden">
      <div className="p-3 border-b border-outline-variant bg-surface-container-highest flex justify-between items-center">
        <h3 className="font-label-caps text-xs text-on-surface uppercase flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">history</span>
          <span>LIVE BID FEED</span>
        </h3>
        <span className="font-label-caps text-[10px] text-primary-fixed-dim animate-pulse">
          REALTIME
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1.5 max-h-[220px] md:max-h-[300px]">
        {historyList.length === 0 ? (
          <div className="h-full flex items-center justify-center p-4 text-center">
            <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">
              Awaiting first bid...
            </span>
          </div>
        ) : (
          <AnimatePresence>
            {historyList.map((item, index) => {
              const isLatest = index === 0;
              return (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`p-2 border-l-2 clip-corner-sm text-xs transition-all ${
                    isLatest 
                      ? 'bg-surface-container border-primary-fixed-dim shadow-[0_0_10px_rgba(0,230,60,0.15)]' 
                      : 'bg-surface-container-low border-outline-variant opacity-75'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-headline-lg text-sm text-on-surface uppercase italic">
                      {item.bidderName || 'Manager'}
                    </span>
                    <span className={`font-stat-value text-base ${isLatest ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}>
                      ₹{item.amount || 0} CR
                    </span>
                  </div>
                  <span className="text-[10px] font-label-caps text-on-surface-variant block mt-0.5">
                    {item.timestamp || 'Just now'}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
