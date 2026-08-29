import React, { useEffect } from 'react';
import { audioService } from '../services/audioService';

export const AuctionTimer = ({ timer, timerSeconds, isPaused }) => {
  const currentTimer = typeof timer === 'number' ? timer : (typeof timerSeconds === 'number' ? timerSeconds : 15);
  const isUrgent = currentTimer <= 5;
  const isCritical = currentTimer <= 3;

  useEffect(() => {
    if (currentTimer > 0 && currentTimer <= 5) {
      audioService.playCountdownBeep(currentTimer <= 3);
    }
  }, [currentTimer]);

  const formattedTime = `00:${currentTimer < 10 ? '0' : ''}${currentTimer}`;

  return (
    <div className="flex flex-col items-center select-none">
      <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
        {isPaused ? 'TIMER PAUSED' : 'TIME REMAINING'}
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
