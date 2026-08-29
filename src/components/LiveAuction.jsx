import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayerCard } from './PlayerCard';
import { AuctionTimer } from './AuctionTimer';
import { BidPanel } from './BidPanel';
import { BidHistory } from './BidHistory';
import { ParticipantBar } from './ParticipantBar';
import { PlayerProfileOverlay } from './PlayerProfileOverlay';
import { SoldOverlay } from './SoldOverlay';

export const LiveAuction = ({
  room,
  roomState,
  socketId,
  onPlaceBid,
  onSkipPlayer
}) => {
  const [showProfile, setShowProfile] = useState(false);

  // Normalize room state whether passed as room or roomState
  const activeRoom = room || roomState || {};
  const currentPlayer = activeRoom.currentPlayer || null;
  const currentBid = typeof activeRoom.currentBid === 'number' ? activeRoom.currentBid : 0;
  const currentBidder = activeRoom.currentBidder || null;
  const timer = typeof activeRoom.timer === 'number' ? activeRoom.timer : 15;
  const participants = activeRoom.participants || [];

  const currentUser = participants.find(p => p.id === socketId) || {};
  const userBudget = typeof currentUser.budget === 'number' ? currentUser.budget : 100;
  const userName = currentUser.name || 'Manager';
  const minIncrement = activeRoom.settings?.bidIncrement || 1;
  const lotIndex = (activeRoom.currentPlayerIndex || 0) + 1;
  const totalLots = activeRoom.totalPlayers || activeRoom.playerDeck?.length || 408;
  const isSold = activeRoom.status === 'SOLD' || activeRoom.status === 'UNSOLD';

  return (
    <div className="flex-grow flex flex-col justify-between p-margin-mobile md:p-margin-desktop relative z-10 w-full h-full select-none overflow-x-hidden">
      {/* Sold Celebratory Banner Overlay */}
      <AnimatePresence>
        {isSold && activeRoom.soldHistory && activeRoom.soldHistory.length > 0 && (
          <SoldOverlay 
            soldRecord={activeRoom.soldHistory[activeRoom.soldHistory.length - 1]}
            soldInfo={activeRoom.soldHistory[activeRoom.soldHistory.length - 1]}
            isUnsold={activeRoom.status === 'UNSOLD'}
          />
        )}
      </AnimatePresence>

      {/* Career Profile Slide-in Drawer */}
      <AnimatePresence>
        {showProfile && currentPlayer && (
          <PlayerProfileOverlay 
            player={currentPlayer}
            onClose={() => setShowProfile(false)}
          />
        )}
      </AnimatePresence>

      {/* Top Bar: Auction Progress & Timer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-outline-variant/60 pb-3 mb-4 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary-fixed-dim text-3xl">
            gavel
          </span>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-headline-lg text-lg text-on-surface uppercase italic">
                LIVE MARKET
              </span>
              <span className="px-2 py-0.5 bg-primary-container text-primary-fixed-dim font-label-caps text-[10px] uppercase font-bold clip-corner-sm">
                LOT #{lotIndex} OF {totalLots}
              </span>
            </div>
            <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">
              REALTIME PLAYER AUCTION
            </span>
          </div>
        </div>

        {/* Server-Authoritative Timer */}
        <AuctionTimer 
          timer={timer}
          timerSeconds={timer}
          isPaused={activeRoom.status === 'PAUSED'}
        />
      </div>

      {/* 
        MAIN 3-COLUMN AUCTION LAYOUT
        LEFT: Live Bids & Status
        CENTER: Dedicated Stable Player Stage (STRICTLY NON-SHRINKING)
        RIGHT: Current Highest Bid & Bid Controls
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center justify-between max-w-7xl mx-auto w-full my-auto py-2">
        {/* Left Column: Live Bid Feed (lg:col-span-3) */}
        <div className="lg:col-span-3 w-full flex flex-col gap-4 order-2 lg:order-1 flex-shrink-0">
          <BidHistory 
            bidHistory={activeRoom.bidHistory || []} 
            bids={activeRoom.bidHistory || []}
          />
        </div>

        {/* Center Column: Dedicated Stable Player Stage (lg:col-span-5) */}
        <div className="lg:col-span-5 w-full flex flex-col items-center justify-center order-1 lg:order-2 flex-shrink-0 py-2">
          {currentPlayer ? (
            <PlayerCard 
              player={currentPlayer} 
              onInspect={() => setShowProfile(true)}
            />
          ) : (
            <div className="w-[320px] aspect-[1/1.42] bento-panel flex flex-col items-center justify-center p-6 text-center border border-outline-variant clip-corner flex-shrink-0">
              <span className="material-symbols-outlined text-6xl text-primary-fixed-dim animate-spin mb-3">
                hourglass_top
              </span>
              <h3 className="font-headline-xl text-xl text-on-surface uppercase italic">
                WAITING FOR NEXT LOT...
              </h3>
              <p className="font-body-md text-xs text-on-surface-variant mt-1">
                The auctioneer is preparing the next player lot.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Current Highest Bid & Bid Controls (lg:col-span-4) */}
        <div className="lg:col-span-4 w-full flex flex-col gap-4 order-3 flex-shrink-0">
          <BidPanel 
            currentBid={currentBid}
            currentBidder={currentBidder}
            userBudget={userBudget}
            minIncrement={minIncrement}
            onPlaceBid={onPlaceBid}
          />
        </div>
      </div>

      {/* Bottom Bar: Manager Purse Monitor */}
      <div className="w-full max-w-7xl mx-auto mt-4">
        <ParticipantBar 
          participants={participants}
          startingBudget={activeRoom.settings?.startingBudget || 100}
          currentBidderId={currentBidder?.id}
          currentUserName={userName}
        />
      </div>
    </div>
  );
};
