import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StadiumBackground } from './components/StadiumBackground';
import { MainMenu } from './components/MainMenu';
import { CreateAuctionModal } from './components/CreateAuctionModal';
import { JoinAuctionModal } from './components/JoinAuctionModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { AuctionLobby } from './components/AuctionLobby';
import { LiveAuction } from './components/LiveAuction';
import { ResultsScreen } from './components/ResultsScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { socketService } from './services/socketService';
import { audioService } from './services/audioService';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('MAIN_MENU'); // MAIN_MENU, LOBBY, LIVE_AUCTION, RESULTS
  const [activeModal, setActiveModal] = useState(null); // CREATE_AUCTION, JOIN_AUCTION, HOW_TO_PLAY
  const [room, setRoom] = useState(null);
  const [socketId, setSocketId] = useState(null);

  // Initialize Socket connection and listeners
  useEffect(() => {
    const socket = socketService.connect();
    
    socket.on('connect', () => {
      setSocketId(socket.id);
    });

    socketService.onRoomUpdated((updatedRoom) => {
      setRoom(updatedRoom);
      if (updatedRoom.status === 'LOBBY') {
        setCurrentScreen('LOBBY');
      }
    });

    socketService.onAuctionStarting(({ countdown }) => {
      setRoom(prev => prev ? { ...prev, status: 'COUNTDOWN', countdown } : prev);
      audioService.playCountdownBeep(true);
    });

    socketService.onPlayerReveal(({ currentPlayer, lotNumber, totalPlayers, room: updatedRoom }) => {
      setRoom(updatedRoom);
      setCurrentScreen('LIVE_AUCTION');
      audioService.playAuctionStart();
    });

    socketService.onTimerTick(({ timer }) => {
      setRoom(prev => prev ? { ...prev, timer } : prev);
    });

    socketService.onBidPlaced(({ currentBid, currentBidder, bidHistory, timer, previousBidderId }) => {
      setRoom(prev => prev ? {
        ...prev,
        currentBid,
        currentBidder,
        bidHistory,
        timer
      } : prev);

      audioService.playBid();

      if (previousBidderId && socketId && previousBidderId === socketId && currentBidder?.id !== socketId) {
        audioService.playOutbid();
      }
    });

    socketService.onPlayerSold(({ soldRecord, room: updatedRoom }) => {
      setRoom(updatedRoom);
    });

    socketService.onAuctionComplete(({ room: updatedRoom }) => {
      setRoom(updatedRoom);
      setCurrentScreen('RESULTS');
      audioService.playAuctionComplete();
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [socketId]);

  // Initialize Audio context on first user interaction anywhere
  useEffect(() => {
    const handleFirstInteraction = () => {
      audioService.init();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  // Create Room
  const handleCreateAuction = (hostName, settings) => {
    socketService.createRoom(hostName, settings, (res) => {
      if (res.success) {
        setRoom(res.room);
        setActiveModal(null);
        setCurrentScreen('LOBBY');
      }
    });
  };

  // Join Room
  const handleJoinAuction = (roomCode, userName, callback) => {
    socketService.joinRoom(roomCode, userName, (res) => {
      if (res.success) {
        setRoom(res.room);
        setActiveModal(null);
        setCurrentScreen('LOBBY');
      }
      if (callback) callback(res);
    });
  };

  // Action Triggers
  const handleToggleReady = () => {
    if (room) socketService.toggleReady(room.code);
  };

  const handleStartAuction = () => {
    if (room) socketService.startAuction(room.code);
  };

  const handlePlaceBid = (amount) => {
    if (room) socketService.placeBid(room.code, amount);
  };

  const handleSkipPlayer = () => {
    if (room) socketService.skipPlayer(room.code);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col bg-[#0c160a] text-[#dae6d3]">
      {/* Dynamic Animated Stadium Background */}
      <StadiumBackground />

      {/* FIFA 18 Header Bar */}
      <Header 
        currentScreen={currentScreen}
        onNavigate={(screen) => setCurrentScreen(screen)}
        roomCode={room?.code}
      />

      {/* Main Screen Views with ErrorBoundary Safety */}
      <main className="flex-1 relative z-10 flex flex-col overflow-hidden">
        <ErrorBoundary onReset={() => setCurrentScreen('MAIN_MENU')}>
          {currentScreen === 'MAIN_MENU' && (
            <MainMenu 
              onCreateAuction={() => setActiveModal('CREATE_AUCTION')}
              onJoinAuction={() => setActiveModal('JOIN_AUCTION')}
              onHowToPlay={() => setActiveModal('HOW_TO_PLAY')}
            />
          )}

          {currentScreen === 'LOBBY' && room && (
            <AuctionLobby 
              room={room}
              socketId={socketId}
              onToggleReady={handleToggleReady}
              onStartAuction={handleStartAuction}
              onLeaveRoom={() => setCurrentScreen('MAIN_MENU')}
            />
          )}

          {currentScreen === 'LIVE_AUCTION' && room && (
            <LiveAuction 
              room={room}
              socketId={socketId}
              onPlaceBid={handlePlaceBid}
              onSkipPlayer={handleSkipPlayer}
            />
          )}

          {currentScreen === 'RESULTS' && room && (
            <ResultsScreen 
              room={room}
              socketId={socketId}
              onReturnMenu={() => setCurrentScreen('MAIN_MENU')}
            />
          )}
        </ErrorBoundary>
      </main>

      {/* Interactive Modals */}
      {activeModal === 'CREATE_AUCTION' && (
        <CreateAuctionModal 
          onClose={() => setActiveModal(null)}
          onCreate={handleCreateAuction}
        />
      )}

      {activeModal === 'JOIN_AUCTION' && (
        <JoinAuctionModal 
          onClose={() => setActiveModal(null)}
          onJoin={handleJoinAuction}
        />
      )}

      {activeModal === 'HOW_TO_PLAY' && (
        <HowToPlayModal 
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
