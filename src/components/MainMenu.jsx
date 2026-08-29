import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InteractiveWorldCupBall } from './InteractiveWorldCupBall';
import { WorldCupBallSelector } from './WorldCupBallSelector';
import { worldCupBalls } from '../data/worldCupBalls';
import { musicPlayer } from '../services/musicPlayer';
import { audioService } from '../services/audioService';

export const MainMenu = ({ onCreateAuction, onJoinAuction, onHowToPlay }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [currentBallIndex, setCurrentBallIndex] = useState(0); // Default to 2022 Al Rihla

  const selectedBall = worldCupBalls[currentBallIndex] || worldCupBalls[0];

  const handleNextBall = () => {
    setCurrentBallIndex((prev) => (prev + 1) % worldCupBalls.length);
  };

  const handlePrevBall = () => {
    setCurrentBallIndex((prev) => (prev - 1 + worldCupBalls.length) % worldCupBalls.length);
  };

  const menuOptions = [
    {
      id: 'create',
      title: 'CREATE AUCTION',
      subtitle: 'Host a new league and set custom rules.',
      icon: 'add_circle',
      action: onCreateAuction
    },
    {
      id: 'join',
      title: 'JOIN AUCTION',
      subtitle: 'Enter a 4-character invite code to compete.',
      icon: 'login',
      action: onJoinAuction
    },
    {
      id: 'rules',
      title: 'HOW TO PLAY',
      subtitle: 'Learn auction rules, budgets, and XI strategy.',
      icon: 'help',
      action: onHowToPlay
    }
  ];

  // Keyboard Navigation: Up/Down arrows, Enter, M for music, S for SFX
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const next = (prev + 1) % menuOptions.length;
          audioService.playHover();
          return next;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const next = (prev - 1 + menuOptions.length) % menuOptions.length;
          audioService.playHover();
          return next;
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        audioService.playClick();
        menuOptions[selectedIndex].action();
      } else if (e.key === 'm' || e.key === 'M') {
        musicPlayer.toggleMusic();
      } else if (e.key === 's' || e.key === 'S') {
        audioService.toggleSfx();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="flex-grow flex flex-col justify-between px-margin-mobile md:px-margin-desktop py-6 relative z-10 w-full h-full select-none">
      {/* Hero Section: FIFA 18 Menu Title + Interactive 3D World Cup Match Ball */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mt-2 md:mt-4 max-w-7xl mx-auto w-full">
        {/* Left Headline */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col max-w-xl text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container border border-primary-fixed-dim/40 clip-corner-sm mb-3 w-fit">
            <span className="w-2 h-2 rounded-full bg-[#00e63c] animate-ping" />
            <span className="font-label-caps text-xs text-primary-fixed-dim tracking-widest uppercase">
              ULTIMATE TRANSFER MARKET 2026
            </span>
          </div>

          <h1 className="font-display-lg text-5xl md:text-7xl text-on-surface uppercase italic tracking-tight leading-tight">
            THE ARENA IS <span className="text-primary-fixed-dim drop-shadow-[0_0_15px_rgba(0,230,60,0.4)]">OPEN.</span>
          </h1>
          <p className="font-body-lg text-on-surface-variant mt-3 text-base md:text-lg">
            Gather your group, manage your budget, outbid your rivals, and build an unstoppable squad of legends in realtime.
          </p>
        </motion.div>

        {/* Right 3D Interactive World Cup Match Ball & Selector */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center justify-center my-2 lg:my-0"
        >
          <InteractiveWorldCupBall selectedBall={selectedBall} />
          
          <WorldCupBallSelector 
            selectedBall={selectedBall}
            onNext={handleNextBall}
            onPrev={handlePrevBall}
          />
        </motion.div>
      </div>

      {/* Main Menu Bento Grid (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto w-full my-4">
        {menuOptions.map((opt, index) => {
          const isSelected = selectedIndex === index;
          return (
            <motion.button
              key={opt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              onMouseEnter={() => {
                setSelectedIndex(index);
                audioService.playHover();
              }}
              onClick={() => {
                audioService.playClick();
                opt.action();
              }}
              className={`relative group block w-full h-44 md:h-52 text-left transition-all duration-200 focus:outline-none clip-corner ${
                isSelected ? 'scale-[1.03] z-20' : 'opacity-85 hover:opacity-100'
              }`}
            >
              {/* Background Panel */}
              <div 
                className={`absolute inset-0 bento-panel transition-all duration-300 ${
                  isSelected 
                    ? 'border-2 border-primary-fixed-dim shadow-[0_0_25px_rgba(0,230,60,0.35)] bg-gradient-to-b from-[#283626] to-[#1a222d]' 
                    : 'border border-[#2a3544] group-hover:border-primary-fixed-dim/50'
                }`}
              />

              {/* Bottom Green Accent Line */}
              <div 
                className={`absolute bottom-0 left-0 h-1.5 bg-primary-fixed-dim z-10 transition-all duration-300 ${
                  isSelected ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />

              {/* Card Content */}
              <div className="relative z-20 h-full p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className={`material-symbols-outlined text-4xl md:text-5xl transition-all duration-300 ${
                    isSelected ? 'text-primary-fixed-dim scale-110' : 'text-on-surface-variant group-hover:text-primary-fixed-dim'
                  }`}>
                    {opt.icon}
                  </span>

                  {/* FIFA Sliding Arrow Indicator */}
                  <span className={`material-symbols-outlined text-2xl text-primary-fixed-dim transition-all duration-300 ${
                    isSelected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
                  }`}>
                    arrow_forward_ios
                  </span>
                </div>

                <div className={`transition-transform duration-200 ${isSelected ? 'translate-x-1' : ''}`}>
                  <h3 className="font-headline-xl text-2xl md:text-3xl text-on-surface uppercase italic tracking-tight">
                    {opt.title}
                  </h3>
                  <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-1 line-clamp-2">
                    {opt.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Footer: PRESS ENTER TO CONTINUE */}
      <div className="w-full border-t border-primary-fixed-dim/30 bg-black/80 backdrop-blur-md py-2 px-margin-desktop flex justify-between items-center z-40 clip-corner-sm">
        <div className="font-label-caps text-xs md:text-sm tracking-[0.2em] text-secondary-fixed-dim animate-pulse flex items-center gap-2">
          <span className="px-2 py-0.5 bg-surface-container border border-secondary-fixed-dim/50 rounded text-[10px]">ENTER</span>
          <span>PRESS ENTER TO SELECT</span>
        </div>

        <div className="hidden sm:flex gap-6 font-label-caps text-xs tracking-widest text-on-surface-variant">
          <span className="hover:text-primary-fixed-dim transition-colors">↑↓ NAVIGATE</span>
          <span className="hover:text-primary-fixed-dim transition-colors">M: MUSIC</span>
          <span className="hover:text-primary-fixed-dim transition-colors">S: SFX</span>
        </div>
      </div>
    </div>
  );
};
