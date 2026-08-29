import React from 'react';

export const ParticipantBar = ({ 
  participants = [], 
  startingBudget = 100, 
  currentBidderId = null,
  currentUserName = ''
}) => {
  const safeList = Array.isArray(participants) ? participants : [];

  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full bg-black/90 border-t border-primary-fixed-dim/40 z-40 flex flex-col px-margin-mobile md:px-margin-desktop py-1.5 gap-1 backdrop-blur-md select-none">
      <div className="w-full flex justify-between items-center px-1">
        <span className="font-label-caps text-[10px] text-on-surface-variant tracking-[0.2em] uppercase">
          OPPONENT PURSE MONITOR
        </span>
        <span className="font-label-caps text-[10px] text-primary-fixed-dim tracking-[0.2em] uppercase animate-pulse">
          LIVE SYNC
        </span>
      </div>

      <div className="w-full flex gap-2 h-6 px-1">
        {safeList.map((p) => {
          const budget = typeof p.budget === 'number' ? p.budget : 100;
          const pct = Math.max(0, Math.min(100, (budget / (startingBudget || 100)) * 100));
          const isLeading = p.id === currentBidderId || (currentUserName && p.name === currentUserName);

          return (
            <div key={p.id || p.name} className="flex-1 flex flex-col justify-end group relative">
              {/* Tooltip Hover Info */}
              <div className="text-[10px] font-label-caps text-on-surface bg-surface-container border border-outline-variant px-2 py-0.5 rounded absolute -top-7 left-0 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
                {p.name}: ₹{budget} CR REMAINING ({p.squad?.length || 0} PLAYERS)
              </div>

              {/* Budget Bar Container */}
              <div className={`w-full h-full bg-surface-container border overflow-hidden relative transition-all ${
                isLeading ? 'border-primary-fixed-dim shadow-[0_0_10px_rgba(0,230,60,0.4)]' : 'border-outline-variant'
              }`}>
                <div 
                  className={`absolute left-0 top-0 bottom-0 transition-all duration-500 ${
                    pct < 20 ? 'bg-error' : 'stat-fill'
                  }`}
                  style={{ width: `${pct}%` }}
                />
                {/* Manager Name Label */}
                <div className="absolute inset-0 flex items-center justify-between px-2 font-label-caps text-[10px] text-white uppercase font-bold z-10 drop-shadow-md">
                  <span className="truncate">{p.name}</span>
                  <span>₹{budget} CR</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </footer>
  );
};
