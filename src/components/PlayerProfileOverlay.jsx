import React from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const PlayerProfileOverlay = ({ player, onClose }) => {
  if (!player) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm select-none">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md h-full bento-panel border-l-2 border-primary-fixed-dim p-6 flex flex-col justify-between overflow-y-auto"
      >
        {/* Profile Header */}
        <div>
          <div className="flex justify-between items-start border-b border-outline-variant pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-surface-container border border-primary-fixed-dim flex items-center justify-center font-display-lg text-3xl text-primary-fixed-dim">
                {player.rating}
              </div>
              <div>
                <h2 className="font-headline-xl text-2xl text-on-surface uppercase italic leading-none">
                  {player.fullName || player.name}
                </h2>
                <span className="font-label-caps text-xs text-secondary-fixed-dim uppercase tracking-widest mt-1 block">
                  {player.position} • {player.nationality} • {player.club || 'CLUB FC'}
                </span>
              </div>
            </div>
            <button 
              onClick={() => { audioService.playClick(); onClose(); }}
              className="text-on-surface-variant hover:text-error transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          {/* Physical & Bio Info */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <div className="bg-surface-container-low p-2.5 border border-outline-variant text-center">
              <span className="font-label-caps text-[10px] text-on-surface-variant block">FOOT</span>
              <span className="font-stat-value text-base text-on-surface">{player.preferredFoot || 'Right'}</span>
            </div>
            <div className="bg-surface-container-low p-2.5 border border-outline-variant text-center">
              <span className="font-label-caps text-[10px] text-on-surface-variant block">HEIGHT</span>
              <span className="font-stat-value text-base text-on-surface">{player.height || '182 cm'}</span>
            </div>
            <div className="bg-surface-container-low p-2.5 border border-outline-variant text-center">
              <span className="font-label-caps text-[10px] text-on-surface-variant block">BORN</span>
              <span className="font-stat-value text-base text-on-surface">{player.dateOfBirth || '1988-06-15'}</span>
            </div>
          </div>

          {/* Career Stats Highlight Box */}
          <div className="bg-surface-container p-4 border border-primary-fixed-dim/40 clip-corner-sm mb-6">
            <h3 className="font-label-caps text-xs text-primary-fixed-dim uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">trophy</span>
              LIFETIME CAREER STATISTICS
            </h3>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <span className="font-label-caps text-[10px] text-on-surface-variant block">MATCHES</span>
                <span className="font-stat-value text-2xl text-on-surface">{player.careerAppearances || 450}</span>
              </div>
              <div>
                <span className="font-label-caps text-[10px] text-on-surface-variant block">GOALS</span>
                <span className="font-stat-value text-2xl text-primary-fixed-dim">{player.careerGoals || 120}</span>
              </div>
              <div>
                <span className="font-label-caps text-[10px] text-on-surface-variant block">ASSISTS</span>
                <span className="font-stat-value text-2xl text-secondary-fixed-dim">{player.careerAssists || 85}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Return Button */}
        <button
          onClick={() => { audioService.playClick(); onClose(); }}
          className="w-full py-3 bg-surface-container-high border border-outline-variant hover:border-primary-fixed-dim text-on-surface font-label-caps text-sm uppercase tracking-widest clip-button transition-all"
        >
          RETURN TO LIVE AUCTION (ESC)
        </button>
      </motion.div>
    </div>
  );
};
