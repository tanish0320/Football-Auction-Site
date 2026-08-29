import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const JoinAuctionModal = ({ onClose, onJoin }) => {
  const [roomCode, setRoomCode] = useState('');
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!roomCode.trim() || roomCode.trim().length !== 4) {
      setError('Please enter a valid 4-character Room Code.');
      audioService.playOutbid();
      return;
    }
    if (!userName.trim()) {
      setError('Please enter your Username or Club Name.');
      audioService.playOutbid();
      return;
    }

    audioService.playClick();
    onJoin(roomCode.trim().toUpperCase(), userName.trim(), (res) => {
      if (!res.success) {
        setError(res.message || 'Failed to join auction room.');
        audioService.playOutbid();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="w-full max-w-md bento-panel border-2 border-primary-fixed-dim p-6 shadow-[0_0_30px_rgba(0,230,60,0.2)] clip-corner relative overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-fixed-dim text-3xl">login</span>
            <h2 className="font-headline-xl text-2xl text-on-surface uppercase italic">
              JOIN AUCTION ROOM
            </h2>
          </div>
          <button 
            onClick={() => { audioService.playClick(); onClose(); }}
            className="text-on-surface-variant hover:text-error transition-colors p-1"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-2.5 bg-error-container/80 border border-error text-on-error-container font-label-caps text-xs flex items-center gap-2 clip-corner-sm">
            <span className="material-symbols-outlined text-base">warning</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Room Code */}
          <div>
            <label className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
              4-CHARACTER ROOM CODE
            </label>
            <input 
              type="text"
              value={roomCode}
              onChange={(e) => { setRoomCode(e.target.value.toUpperCase()); setError(''); }}
              placeholder="e.g. F7K2"
              maxLength={4}
              autoFocus
              className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary-fixed-dim text-primary-fixed-dim font-display-lg text-3xl text-center tracking-[0.3em] uppercase py-2 outline-none transition-colors"
            />
          </div>

          {/* User / Club Name */}
          <div>
            <label className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
              YOUR NAME / CLUB IDENTITY
            </label>
            <input 
              type="text"
              value={userName}
              onChange={(e) => { setUserName(e.target.value); setError(''); }}
              placeholder="e.g. RAHUL FC"
              maxLength={20}
              className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary-fixed-dim text-on-surface px-4 py-2.5 font-headline-lg text-lg uppercase outline-none transition-colors"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-3">
            <button
              type="button"
              onClick={() => { audioService.playClick(); onClose(); }}
              className="w-1/3 py-3 border border-outline-variant text-on-surface-variant hover:text-on-surface font-label-caps uppercase text-sm tracking-widest clip-button"
            >
              CANCEL
            </button>
            <button
              type="submit"
              onMouseEnter={() => audioService.playHover()}
              className="w-2/3 py-3 bg-primary-fixed-dim text-background hover:bg-primary-fixed font-headline-xl text-xl uppercase font-bold tracking-wider clip-button shadow-[0_0_15px_rgba(0,230,60,0.4)] active:scale-95 transition-all"
            >
              ENTER LOBBY
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
