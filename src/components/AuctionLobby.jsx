import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioService } from '../services/audioService';

export const AuctionLobby = ({ room, socketId, onToggleReady, onStartAuction, onUpdateSettings, onLeaveRoom }) => {
  const [copied, setCopied] = useState(false);
  const [countdownNum, setCountdownNum] = useState(null);

  const isHost = room.hostId === socketId;
  const currentUser = room.participants.find(p => p.id === socketId);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(room.code);
    setCopied(true);
    audioService.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStart = () => {
    if (!isHost) return;
    audioService.playClick();
    onStartAuction();
  };

  return (
    <div className="flex-grow flex flex-col justify-between px-margin-mobile md:px-margin-desktop py-6 relative z-10 w-full h-full max-w-7xl mx-auto select-none">
      {/* Header Banner */}
      <div className="bento-panel p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center clip-corner border-l-4 border-l-primary-fixed-dim shadow-[0_0_20px_rgba(0,230,60,0.15)]">
        <div>
          <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
            MATCHDAY LOBBY
          </span>
          <h2 className="font-headline-xl text-3xl md:text-4xl text-on-surface uppercase italic">
            AUCTION ROOM: <span className="text-primary-fixed-dim">{room.code}</span>
          </h2>
        </div>

        {/* Room Code Box & Copy */}
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="flex flex-col items-end">
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">INVITE CODE</span>
            <span className="font-display-lg text-3xl text-secondary-fixed-dim tracking-[0.25em]">
              {room.code}
            </span>
          </div>

          <button
            onClick={handleCopyCode}
            onMouseEnter={() => audioService.playHover()}
            className="px-4 py-2 bg-surface-container-high border border-outline-variant hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim font-label-caps text-xs uppercase flex items-center gap-1.5 active:scale-95 transition-all clip-corner-sm"
          >
            <span className="material-symbols-outlined text-base">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'COPIED ✓' : 'COPY CODE'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Participants List (Left 7 cols) & Room Settings (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 my-4 flex-grow">
        {/* Participants Roster Panel */}
        <div className="lg:col-span-7 bento-panel p-5 flex flex-col">
          <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim text-2xl">groups</span>
              <h3 className="font-headline-lg text-xl text-on-surface uppercase italic">
                CONNECTED MANAGERS ({room.participants.length})
              </h3>
            </div>
            <span className="font-label-caps text-xs text-primary-fixed-dim animate-pulse">
              LIVE ROOM
            </span>
          </div>

          {/* Roster List */}
          <div className="flex-1 flex flex-col gap-2 overflow-y-auto max-h-[360px] pr-1">
            <AnimatePresence>
              {room.participants.map((p) => {
                const isYou = p.id === socketId;
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.25 }}
                    className={`p-3 border flex justify-between items-center clip-corner-sm transition-all ${
                      isYou 
                        ? 'bg-surface-container-high border-primary-fixed-dim/70 shadow-[0_0_10px_rgba(0,230,60,0.15)]' 
                        : 'bg-surface-container border-outline-variant'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-primary-fixed-dim animate-pulse" />
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-headline-lg text-lg text-on-surface uppercase italic">
                            {p.name}
                          </span>
                          {p.isHost && (
                            <span className="px-2 py-0.5 bg-secondary-container/20 border border-secondary-fixed-dim text-secondary-fixed-dim font-label-caps text-[10px] uppercase">
                              HOST
                            </span>
                          )}
                          {isYou && (
                            <span className="px-2 py-0.5 bg-primary-container/20 border border-primary-fixed-dim text-primary-fixed-dim font-label-caps text-[10px] uppercase">
                              YOU
                            </span>
                          )}
                        </div>
                        <span className="font-label-caps text-xs text-on-surface-variant">
                          PURSE: ₹{p.budget} CR
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {p.isReady ? (
                        <span className="px-3 py-1 bg-primary-fixed-dim/20 border border-primary-fixed-dim text-primary-fixed-dim font-label-caps text-xs font-bold uppercase flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">check_circle</span> READY ✓
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-caps text-xs uppercase">
                          WAITING
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Room Settings Info Panel */}
        <div className="lg:col-span-5 bento-panel p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-outline-variant pb-3 mb-4">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">settings</span>
              <h3 className="font-headline-lg text-xl text-on-surface uppercase italic">
                LEAGUE RULES & SETTINGS
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left mb-4">
              <div className="bg-surface-container-low p-2.5 border border-outline-variant">
                <span className="font-label-caps text-[10px] text-on-surface-variant block">STARTING PURSE</span>
                <span className="font-stat-value text-xl text-primary-fixed-dim">₹{room.settings.startingBudget} CR</span>
              </div>

              <div className="bg-surface-container-low p-2.5 border border-outline-variant">
                <span className="font-label-caps text-[10px] text-on-surface-variant block">TIMER PER PLAYER</span>
                <span className="font-stat-value text-xl text-secondary-fixed-dim">{room.settings.timerSeconds}s</span>
              </div>

              <div className="bg-surface-container-low p-2.5 border border-outline-variant">
                <span className="font-label-caps text-[10px] text-on-surface-variant block">BID INCREMENT</span>
                <span className="font-stat-value text-xl text-on-surface">₹{room.settings.bidIncrement} CR</span>
              </div>

              <div className="bg-surface-container-low p-2.5 border border-outline-variant">
                <span className="font-label-caps text-[10px] text-on-surface-variant block">TARGET SQUAD</span>
                <span className="font-stat-value text-xl text-on-surface">{room.settings.squadSize} PLAYERS</span>
              </div>
            </div>

            <div className="p-3 bg-surface-container-lowest border border-outline-variant font-label-caps text-xs text-on-surface-variant flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span>ANTI-SNIPE (+5s TIMER EXTENSION):</span>
                <span className={room.settings.lastSecondExtension ? "text-primary-fixed-dim" : "text-error"}>
                  {room.settings.lastSecondExtension ? "ACTIVE" : "OFF"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>PLAYER ORDER:</span>
                <span className="text-primary-fixed-dim">
                  {room.settings.randomize ? "RANDOM REVEAL" : "STANDARD DECK"}
                </span>
              </div>
            </div>
          </div>

          {/* Ready & Start Action Controls */}
          <div className="flex flex-col gap-2 mt-6">
            <button
              onClick={() => { audioService.playClick(); onToggleReady(); }}
              onMouseEnter={() => audioService.playHover()}
              className={`w-full py-3 font-headline-xl text-lg uppercase font-bold tracking-wider clip-button transition-all ${
                currentUser?.isReady 
                  ? 'bg-surface-container-high border-2 border-primary-fixed-dim text-primary-fixed-dim' 
                  : 'bg-primary-fixed-dim text-background hover:bg-primary-fixed'
              }`}
            >
              {currentUser?.isReady ? 'YOU ARE READY ✓' : 'MARK AS READY'}
            </button>

            {isHost && (
              <button
                onClick={handleStart}
                onMouseEnter={() => audioService.playHover()}
                className="w-full py-4 bg-secondary-fixed-dim text-background hover:bg-secondary-fixed font-headline-xl text-2xl uppercase font-bold tracking-widest clip-button shadow-[0_0_20px_rgba(241,193,0,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-3xl">play_circle</span>
                <span>START AUCTION</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Countdown Modal Overlay when Host presses Start */}
      {room.status === 'COUNTDOWN' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-lg select-none">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <span className="font-label-caps text-secondary-fixed-dim tracking-[0.4em] text-xl uppercase animate-pulse">
              PREPARE FOR DRAFT
            </span>
            <h2 className="font-display-lg text-6xl md:text-8xl text-primary-fixed-dim italic uppercase tracking-tighter">
              GET READY
            </h2>
            <div className="font-display-lg text-9xl text-white font-bold drop-shadow-[0_0_30px_rgba(0,230,60,0.8)] animate-bounce">
              {room.countdown || '3'}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
