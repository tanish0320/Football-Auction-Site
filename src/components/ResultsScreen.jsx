import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const ResultsScreen = ({ room, socketId, onReturnMenu }) => {
  const [selectedParticipantId, setSelectedParticipantId] = useState(socketId);

  useEffect(() => {
    audioService.playAuctionComplete();
  }, []);

  const participants = room.participants || [];
  const activeParticipant = participants.find(p => p.id === selectedParticipantId) || participants[0] || {};
  const squad = activeParticipant.squad || [];

  // Helper to map squad into 4-3-3 Tactical Pitch Positions
  const getPitchSquad = () => {
    const gk = squad.find(p => p.position === 'GK') || null;
    const defs = squad.filter(p => ['CB', 'LB', 'RB'].includes(p.position)).slice(0, 4);
    const mids = squad.filter(p => ['CM', 'CDM', 'CAM'].includes(p.position)).slice(0, 3);
    const fwds = squad.filter(p => ['ST', 'LW', 'RW'].includes(p.position)).slice(0, 3);
    const subs = squad.filter(p => ![gk, ...defs, ...mids, ...fwds].includes(p));

    return { gk, defs, mids, fwds, subs };
  };

  const pitchSquad = getPitchSquad();

  // Compute Fun Awards
  const computeAwards = () => {
    let allSold = [];
    room.soldHistory?.forEach(s => {
      if (s.status === 'SOLD' && s.winningBid > 0) {
        allSold.push({ ...s.player, price: s.winningBid, winner: s.winner });
      }
    });

    if (allSold.length === 0) return [];

    // Biggest Signing
    const biggest = [...allSold].sort((a, b) => b.price - a.price)[0];

    // Best Bargain (highest OVR to price ratio)
    const bargain = [...allSold].sort((a, b) => (b.rating / b.price) - (a.rating / a.price))[0];

    // Most Money Left
    const richest = [...participants].sort((a, b) => b.budget - a.budget)[0];

    // Most Aggressive Bidder
    const aggressive = [...participants].sort((a, b) => b.squad.length - a.squad.length)[0];

    return [
      {
        title: 'BIGGEST SIGNING 💎',
        name: biggest ? `${biggest.name} (₹${biggest.price} CR)` : 'N/A',
        subtitle: biggest ? `Secured by ${biggest.winner.name} • WHAT A SIGNING` : '',
        color: 'text-primary-fixed-dim',
        badge: 'RECORD BREAKING'
      },
      {
        title: 'STEAL OF THE AUCTION ⚡',
        name: bargain ? `${bargain.name} (₹${bargain.price} CR)` : 'N/A',
        subtitle: bargain ? `Snagged by ${bargain.winner.name} • INSANE VALUE` : '',
        color: 'text-secondary-fixed-dim',
        badge: 'BEST BARGAIN'
      },
      {
        title: 'WAR CHEST MASTER 💰',
        name: richest ? `${richest.name} (₹${richest.budget} CR LEFT)` : 'N/A',
        subtitle: 'FINANCIALLY SAFE • KEPT THE PURSE FULL',
        color: 'text-on-surface',
        badge: 'MOST MONEY LEFT'
      },
      {
        title: 'SQUAD HOARDER 🏆',
        name: aggressive ? `${aggressive.name} (${aggressive.squad.length} PLAYERS)` : 'N/A',
        subtitle: 'MOST AGGRESSIVE BUYER IN THE ROOM',
        color: 'text-primary-fixed-dim',
        badge: 'DOMINANT MANAGER'
      }
    ];
  };

  const awards = computeAwards();

  return (
    <div className="flex-grow flex flex-col justify-between px-margin-mobile md:px-margin-desktop py-6 relative z-10 w-full h-full max-w-7xl mx-auto select-none overflow-y-auto pb-12">
      {/* Top Banner */}
      <div className="bento-panel p-6 flex flex-col md:flex-row justify-between items-start md:items-center clip-corner border-l-4 border-l-primary-fixed-dim mb-6">
        <div>
          <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest block mb-1">
            END OF SEASON DRAFT RESULTS
          </span>
          <h1 className="font-headline-xl text-3xl md:text-5xl text-on-surface uppercase italic">
            AUCTION COMPLETE
          </h1>
        </div>

        <button
          onClick={() => { audioService.playClick(); onReturnMenu(); }}
          onMouseEnter={() => audioService.playHover()}
          className="mt-4 md:mt-0 py-3 px-6 bg-primary-fixed-dim text-background hover:bg-primary-fixed font-headline-xl text-xl uppercase font-bold clip-button active:scale-95 transition-all shadow-[0_0_15px_rgba(0,230,60,0.3)]"
        >
          RETURN TO MAIN MENU
        </button>
      </div>

      {/* Participant Club Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {participants.map((p) => {
          const isSelected = p.id === activeParticipant.id;
          return (
            <button
              key={p.id}
              onClick={() => { audioService.playClick(); setSelectedParticipantId(p.id); }}
              className={`px-5 py-2.5 font-headline-lg text-lg uppercase italic clip-corner-sm transition-all whitespace-nowrap ${
                isSelected 
                  ? 'bg-primary-fixed-dim text-background font-bold border-2 border-primary-fixed-dim shadow-[0_0_15px_rgba(0,230,60,0.3)]' 
                  : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {p.name} ({p.squad.length} PLAYERS)
            </button>
          );
        })}
      </div>

      {/* Main Grid: Pitch Squad (Left 8 cols) & Awards / Summary (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Tactical 4-3-3 Pitch Panel */}
        <div className="lg:col-span-8 bento-panel p-6 flex flex-col min-h-[500px] relative overflow-hidden clip-corner">
          <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-4 z-10">
            <h3 className="font-headline-lg text-2xl text-on-surface uppercase italic flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim">sports_soccer</span>
              <span>{activeParticipant.name}'S TACTICAL 4-3-3 XI</span>
            </h3>
            <span className="font-label-caps text-xs text-secondary-fixed-dim">
              PURSE SPENT: ₹{activeParticipant.spent || 0} CR
            </span>
          </div>

          {/* Stadium Pitch Markings Canvas Overlay */}
          <div className="absolute inset-x-6 top-20 bottom-6 border-2 border-primary-fixed-dim/20 pointer-events-none rounded-lg opacity-25" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 10%, rgba(0,230,60,0.05) 10%, rgba(0,230,60,0.05) 20%)' }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 border-2 border-primary-fixed-dim/30 rounded-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 border-t-2 border-x-2 border-primary-fixed-dim/30" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 border-b-2 border-x-2 border-primary-fixed-dim/30" />
          </div>

          {/* Squad Formation Placement Container */}
          <div className="relative z-10 flex-1 flex flex-col justify-between py-6">
            {/* Attackers (3) */}
            <div className="flex justify-around items-center w-full px-6">
              {pitchSquad.fwds.length > 0 ? (
                pitchSquad.fwds.map((p, i) => (
                  <motion.div 
                    key={p.id || i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex flex-col items-center bg-surface-container border border-primary-fixed-dim p-2 rounded clip-corner-sm shadow-[0_0_10px_rgba(0,230,60,0.2)] text-center min-w-[90px]"
                  >
                    <span className="font-stat-value text-xl text-primary-fixed-dim">{p.rating}</span>
                    <span className="font-headline-lg text-xs text-on-surface uppercase italic truncate max-w-[80px]">{p.name}</span>
                    <span className="font-label-caps text-[9px] text-secondary-fixed-dim">₹{p.purchasePrice} CR</span>
                  </motion.div>
                ))
              ) : (
                <span className="font-label-caps text-xs text-on-surface-variant italic">NO FORWARDS BOUGHT</span>
              )}
            </div>

            {/* Midfielders (3) */}
            <div className="flex justify-around items-center w-full px-10 my-4">
              {pitchSquad.mids.length > 0 ? (
                pitchSquad.mids.map((p, i) => (
                  <motion.div 
                    key={p.id || i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 * i + 0.3 }}
                    className="flex flex-col items-center bg-surface-container border border-secondary-fixed-dim p-2 rounded clip-corner-sm shadow-[0_0_10px_rgba(241,193,0,0.2)] text-center min-w-[90px]"
                  >
                    <span className="font-stat-value text-xl text-secondary-fixed-dim">{p.rating}</span>
                    <span className="font-headline-lg text-xs text-on-surface uppercase italic truncate max-w-[80px]">{p.name}</span>
                    <span className="font-label-caps text-[9px] text-primary-fixed-dim">₹{p.purchasePrice} CR</span>
                  </motion.div>
                ))
              ) : (
                <span className="font-label-caps text-xs text-on-surface-variant italic">NO MIDFIELDERS BOUGHT</span>
              )}
            </div>

            {/* Defenders (4) */}
            <div className="flex justify-around items-center w-full px-4 my-4">
              {pitchSquad.defs.length > 0 ? (
                pitchSquad.defs.map((p, i) => (
                  <motion.div 
                    key={p.id || i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 * i + 0.5 }}
                    className="flex flex-col items-center bg-surface-container border border-outline-variant p-2 rounded clip-corner-sm text-center min-w-[80px]"
                  >
                    <span className="font-stat-value text-lg text-on-surface">{p.rating}</span>
                    <span className="font-headline-lg text-xs text-on-surface uppercase italic truncate max-w-[75px]">{p.name}</span>
                    <span className="font-label-caps text-[9px] text-on-surface-variant">₹{p.purchasePrice} CR</span>
                  </motion.div>
                ))
              ) : (
                <span className="font-label-caps text-xs text-on-surface-variant italic">NO DEFENDERS BOUGHT</span>
              )}
            </div>

            {/* Goalkeeper (1) */}
            <div className="flex justify-center items-center w-full">
              {pitchSquad.gk ? (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col items-center bg-surface-container border-2 border-primary-fixed-dim p-2 rounded clip-corner-sm shadow-[0_0_15px_rgba(0,230,60,0.3)] text-center min-w-[90px]"
                >
                  <span className="font-stat-value text-xl text-primary-fixed-dim">{pitchSquad.gk.rating}</span>
                  <span className="font-headline-lg text-xs text-on-surface uppercase italic truncate max-w-[80px]">{pitchSquad.gk.name}</span>
                  <span className="font-label-caps text-[9px] text-secondary-fixed-dim">₹{pitchSquad.gk.purchasePrice} CR</span>
                </motion.div>
              ) : (
                <span className="font-label-caps text-xs text-error italic">NO GOALKEEPER SIGNED</span>
              )}
            </div>
          </div>
        </div>

        {/* Fun Awards Panel (Right 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bento-panel p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-outline-variant pb-3 mb-1">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">trophy</span>
              <h3 className="font-headline-lg text-xl text-on-surface uppercase italic">
                SEASON DRAFT AWARDS
              </h3>
            </div>

            {awards.map((award, idx) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * idx }}
                className="bg-surface-container-low p-3.5 border border-outline-variant clip-corner-sm hover:border-primary-fixed-dim/50 transition-colors"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-widest uppercase">
                    {award.title}
                  </span>
                  <span className="px-2 py-0.5 bg-secondary-container/20 border border-secondary-fixed-dim text-secondary-fixed-dim font-label-caps text-[9px] uppercase">
                    {award.badge}
                  </span>
                </div>

                <div className={`font-headline-xl text-lg uppercase italic font-bold ${award.color}`}>
                  {award.name}
                </div>
                <span className="font-label-caps text-[10px] text-on-surface-variant block mt-0.5">
                  {award.subtitle}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
