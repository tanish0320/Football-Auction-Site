import React, { useEffect } from 'react';
import { audioService } from '../services/audioService';

export const AuctionTimer = ({ timer }) => {
  const isUrgent = timer <= 5;
  const isCritical = timer <= 3;

  useEffect(() => {
    if (timer > 0 && timer <= 5) {
      audioService.playCountdownBeep(timer <= 3);
    }
  }, [timer]);

  const formattedTime = `00:${timer < 10 ? '0' : ''}${timer}`;

  return (
    <div className="flex flex-col items-center select-none">
      <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
        TIME REMAINING
      </span>
      <div 
        className={`font-stat-value text-3xl md:text-4xl transition-all duration-200 ${
          isCritical 
            ? 'text-error pulse-red scale-110 drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]' 
            : isUrgent 
              ? 'text-error scale-105' 
              : 'text-primary-fixed-dim'
        }`}
      >
        {formattedTime}
      </div>
    </div>
  );
};
