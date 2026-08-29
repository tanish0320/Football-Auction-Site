import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const CreateAuctionModal = ({ onClose, onCreate }) => {
  const [hostName, setHostName] = useState('');
  const [startingBudget, setStartingBudget] = useState(100);
  const [minimumBid, setMinimumBid] = useState(1);
  const [bidIncrement, setBidIncrement] = useState(1);
  const [squadSize, setSquadSize] = useState(11);
  const [timerSeconds, setTimerSeconds] = useState(15);
  const [lastSecondExtension, setLastSecondExtension] = useState(true);
  const [randomize, setRandomize] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hostName.trim()) {
      setError('Please enter your Host Name or Club Name.');
      audioService.playOutbid();
      return;
    }

    audioService.playClick();
    onCreate(hostName.trim(), {
      startingBudget: Number(startingBudget),
      minimumBid: Number(minimumBid),
      bidIncrement: Number(bidIncrement),
      squadSize: Number(squadSize),
      timerSeconds: Number(timerSeconds),
      lastSecondExtension,
      randomize
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="w-full max-w-xl bento-panel border-2 border-primary-fixed-dim p-6 shadow-[0_0_30px_rgba(0,230,60,0.2)] clip-corner relative overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-fixed-dim text-3xl">add_circle</span>
            <h2 className="font-headline-xl text-2xl md:text-3xl text-on-surface uppercase italic">
              CREATE AUCTION ROOM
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
          {/* Host Name */}
          <div>
            <label className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
              YOUR NAME / CLUB IDENTITY
            </label>
            <input 
              type="text"
              value={hostName}
              onChange={(e) => { setHostName(e.target.value); setError(''); }}
              placeholder="e.g. TANISH FC"
              maxLength={20}
              autoFocus
              className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary-fixed-dim text-on-surface px-4 py-2.5 font-headline-lg text-lg uppercase outline-none transition-colors"
            />
          </div>

          {/* Settings Grid */}
          <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-3 border border-outline-variant">
            {/* Starting Budget */}
            <div>
              <label className="font-label-caps text-[11px] text-on-surface-variant uppercase block mb-1">
                STARTING BUDGET (CR)
              </label>
              <select
                value={startingBudget}
                onChange={(e) => setStartingBudget(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant focus:border-primary-fixed-dim text-primary-fixed-dim font-stat-value text-base px-3 py-1.5 outline-none"
              >
                <option value={50}>₹50 CR</option>
                <option value={100}>₹100 CR (Standard)</option>
                <option value={150}>₹150 CR</option>
                <option value={200}>₹200 CR</option>
              </select>
            </div>

            {/* Auction Timer */}
            <div>
              <label className="font-label-caps text-[11px] text-on-surface-variant uppercase block mb-1">
                TIMER PER PLAYER
              </label>
              <select
                value={timerSeconds}
                onChange={(e) => setTimerSeconds(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant focus:border-primary-fixed-dim text-secondary-fixed-dim font-stat-value text-base px-3 py-1.5 outline-none"
              >
                <option value={10}>10 SECONDS (Blitz)</option>
                <option value={15}>15 SECONDS (Standard)</option>
                <option value={20}>20 SECONDS</option>
                <option value={30}>30 SECONDS</option>
              </select>
            </div>

            {/* Squad Size */}
            <div>
              <label className="font-label-caps text-[11px] text-on-surface-variant uppercase block mb-1">
                TARGET SQUAD SIZE
              </label>
              <select
                value={squadSize}
                onChange={(e) => setSquadSize(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant text-on-surface font-stat-value text-base px-3 py-1.5 outline-none"
              >
                <option value={11}>11 PLAYERS (Starting XI)</option>
                <option value={15}>15 PLAYERS (XI + 4 Subs)</option>
              </select>
            </div>

            {/* Bid Increment */}
            <div>
              <label className="font-label-caps text-[11px] text-on-surface-variant uppercase block mb-1">
                MIN BID INCREMENT
              </label>
              <select
                value={bidIncrement}
                onChange={(e) => setBidIncrement(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant text-on-surface font-stat-value text-base px-3 py-1.5 outline-none"
              >
                <option value={1}>₹1 CR</option>
                <option value={2}>₹2 CR</option>
                <option value={5}>₹5 CR</option>
              </select>
            </div>
          </div>

          {/* Toggle Controls */}
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between p-2.5 bg-surface-container border border-outline-variant cursor-pointer hover:border-primary-fixed-dim/50 transition-colors">
              <span className="font-label-caps text-xs text-on-surface uppercase">
                LAST-SECOND TIMER EXTENSION (Anti-Snipe +5s)
              </span>
              <input 
                type="checkbox"
                checked={lastSecondExtension}
                onChange={(e) => setLastSecondExtension(e.target.checked)}
                className="w-4 h-4 accent-[#00e63c]"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 bg-surface-container border border-outline-variant cursor-pointer hover:border-primary-fixed-dim/50 transition-colors">
              <span className="font-label-caps text-xs text-on-surface uppercase">
                RANDOMIZE PLAYER AUCTION ORDER
              </span>
              <input 
                type="checkbox"
                checked={randomize}
                onChange={(e) => setRandomize(e.target.checked)}
                className="w-4 h-4 accent-[#00e63c]"
              />
            </label>
          </div>

          {/* Submit Action */}
          <div className="flex gap-3 mt-2">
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
              GENERATE ROOM & LOBBY
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
