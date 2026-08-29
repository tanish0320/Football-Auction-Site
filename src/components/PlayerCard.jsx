import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const PlayerCard = ({ player, onInspect, isScouting = false }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!player) return null;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const isGold = player.rating >= 80;
  const isSpecial = player.rating >= 90;
  const cardClass = isSpecial 
    ? 'player-card-special' 
    : isGold 
      ? 'player-card-gold' 
      : 'player-card-silver';

  const isGK = player.position === 'GK';
  const stats = player.stats || {};

  return (
    <div className="relative group perspective-1000 flex flex-col items-center select-none flex-shrink-0">
      {/* 
        FIXED DELIBERATE CARD STAGE DIMENSIONS 
        Card Width: 320px (Desktop), 280px (Mobile)
        Aspect Ratio: 1 / 1.42
        flex-shrink: 0 (PREVENTS NEIGHBORING PANELS FROM RESIZING CARD)
      */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onInspect}
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transformStyle: 'preserve-3d'
        }}
        className={`w-[280px] sm:w-[320px] min-w-[280px] sm:min-w-[320px] aspect-[1/1.42] ${cardClass} clip-corner p-4 flex flex-col justify-between cursor-pointer transition-transform duration-150 ease-out relative overflow-hidden flex-shrink-0 shadow-2xl`}
      >
        {/* Top Header Section: OVR + Pos (Left) & Flag/Club (Right) */}
        <div className="flex justify-between items-start z-20 border-b border-white/20 pb-1.5 flex-shrink-0">
          <div className="flex flex-col items-center leading-none">
            <span className="font-display-lg text-5xl sm:text-6xl font-bold tracking-tighter drop-shadow-md">
              {player.rating}
            </span>
            <span className="font-headline-lg text-base sm:text-lg uppercase font-bold tracking-wider mt-0.5">
              {player.position}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            {/* Nationality Badge */}
            <div className="px-2 py-0.5 bg-black/60 border border-white/30 rounded font-label-caps text-[11px] font-bold text-white uppercase tracking-wider">
              {player.nationality}
            </div>
            {/* Club Badge */}
            <div className="px-2 py-0.5 bg-black/40 border border-white/20 rounded font-label-caps text-[10px] text-white/90 uppercase tracking-widest truncate max-w-[130px]">
              {player.club || 'CLUB FC'}
            </div>
          </div>
        </div>

        {/* Middle Portrait Stage — STABLE FIXED ASPECT BOX */}
        <div className="flex-1 relative w-full flex items-center justify-center my-2 z-10 overflow-hidden bg-black/25 rounded border border-white/10 p-1 min-h-[160px]">
          {/* Ambient Bottom Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-10 pointer-events-none" />

          {isScouting ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-3 z-20">
              <span className="material-symbols-outlined text-4xl text-primary-fixed-dim animate-spin mb-1">
                sync
              </span>
              <span className="font-label-caps text-[10px] text-primary-fixed-dim tracking-[0.2em] uppercase animate-pulse">
                SCOUTING PLAYER...
              </span>
            </div>
          ) : !imgError && player.imageUrl ? (
            <AnimatePresence mode="wait">
              <motion.img 
                key={player.id || player.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: imgLoaded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                src={player.imageUrl}
                alt={player.name}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center rounded relative z-0 filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
              />
            </AnimatePresence>
          ) : (
            /* FIFA Style Clean Fallback — NEVER SHRINKS CARD */
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-3 z-0">
              <span className="material-symbols-outlined text-5xl text-white/40 mb-1">
                person_search
              </span>
              <span className="font-label-caps text-[9px] text-white/60 tracking-widest uppercase">
                PLAYER IMAGE UNAVAILABLE
              </span>
            </div>
          )}
        </div>

        {/* Bottom Section: Player Name & FUT Stats Grid */}
        <div className="z-20 flex flex-col bg-black/65 backdrop-blur-md p-2.5 border-t border-white/20 clip-corner-sm flex-shrink-0">
          {/* Truncated Controlled Name for Long Names */}
          <h2 className="font-headline-xl text-2xl uppercase font-bold text-center tracking-tight mb-1.5 border-b border-white/20 pb-0.5 truncate max-w-full">
            {player.name}
          </h2>

          {/* FUT Stats 6-Grid */}
          {isGK ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 font-label-caps text-[11px] font-bold">
              <div className="flex justify-between items-center"><span className="opacity-75">DIV</span> <span>{stats.div || 85}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">REF</span> <span>{stats.ref || 88}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">HAN</span> <span>{stats.han || 82}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">SPD</span> <span>{stats.spd || 50}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">KIC</span> <span>{stats.kic || 78}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">POS</span> <span>{stats.pos || 86}</span></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 font-label-caps text-[11px] font-bold">
              <div className="flex justify-between items-center"><span className="opacity-75">PAC</span> <span>{stats.pac || 88}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">DRI</span> <span>{stats.dri || 85}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">SHO</span> <span>{stats.sho || 82}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">DEF</span> <span>{stats.def || 50}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">PAS</span> <span>{stats.pas || 80}</span></div>
              <div className="flex justify-between items-center"><span className="opacity-75">PHY</span> <span>{stats.phy || 76}</span></div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Inspect Profile Hint Button */}
      <button 
        onClick={onInspect}
        className="mt-2.5 font-label-caps text-[11px] text-on-surface-variant hover:text-primary-fixed-dim flex items-center gap-1 uppercase tracking-widest transition-colors"
      >
        <span className="material-symbols-outlined text-sm">info</span>
        <span>VIEW CAREER PROFILE</span>
      </button>
    </div>
  );
};
