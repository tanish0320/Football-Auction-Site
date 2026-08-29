import React from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../services/audioService';

export const HowToPlayModal = ({ onClose }) => {
  const steps = [
    { num: '1', title: 'JOIN OR CREATE', desc: 'Host a room or enter your 4-character invite code to gather your group.', icon: 'hub' },
    { num: '2', title: 'RECEIVE BUDGET', desc: 'Every manager starts with equal purse (e.g. ₹100 CR) to spend.', icon: 'account_balance_wallet' },
    { num: '3', title: 'REALTIME BIDDING', desc: 'Place quick bids (+1 CR, +2 CR, +5 CR) before the countdown timer hits 0.', icon: 'gavel' },
    { num: '4', title: 'WIN PLAYER CARDS', desc: 'Highest bidder secures the FUT player card and funds are deducted.', icon: 'style' },
    { num: '5', title: 'BUILD YOUR XI', desc: 'Form a complete 4-3-3 tactic across GK, defenders, midfielders, and forwards.', icon: 'sports_soccer' },
    { num: '6', title: "DON'T GO BROKE", desc: 'Budget management is key — overspending on one star leaves your bench empty!', icon: 'warning' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 select-none">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl bento-panel border-2 border-primary-fixed-dim p-6 shadow-[0_0_35px_rgba(0,230,60,0.25)] clip-corner relative max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary-fixed-dim text-4xl">help</span>
            <div>
              <h2 className="font-headline-xl text-3xl text-on-surface uppercase italic leading-none">
                HOW TO PLAY
              </h2>
              <span className="font-label-caps text-xs text-on-surface-variant tracking-widest">
                RULES & AUCTION MECHANICS
              </span>
            </div>
          </div>
          <button 
            onClick={() => { audioService.playClick(); onClose(); }}
            className="text-on-surface-variant hover:text-error transition-colors p-1"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-surface-container-low border border-outline-variant p-4 clip-corner-sm flex gap-4 items-start hover:border-primary-fixed-dim/50 transition-colors group"
            >
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded bg-primary-fixed-dim text-background font-display-lg text-xl font-bold flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-xl group-hover:scale-110 transition-transform">
                    {step.icon}
                  </span>
                  <h3 className="font-headline-lg text-lg text-on-surface uppercase italic">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Close CTA */}
        <button
          onClick={() => { audioService.playClick(); onClose(); }}
          onMouseEnter={() => audioService.playHover()}
          className="w-full py-3 bg-primary-fixed-dim text-background hover:bg-primary-fixed font-headline-xl text-xl uppercase font-bold tracking-wider clip-button active:scale-95 transition-all shadow-[0_0_15px_rgba(0,230,60,0.3)]"
        >
          GOT IT — LET'S PLAY
        </button>
      </motion.div>
    </div>
  );
};
