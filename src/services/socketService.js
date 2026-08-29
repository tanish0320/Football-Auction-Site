import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect() {
    if (!this.socket) {
      // Connect to configured VITE_SERVER_URL or current domain origin in production
      const targetUrl = import.meta.env.VITE_SERVER_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

      this.socket = io(targetUrl, {
        reconnection: true,
        reconnectionAttempts: 15,
        reconnectionDelay: 1000,
        transports: ['websocket', 'polling']
      });

      this.socket.on('connect', () => {
        console.log('[SocketClient] Connected to server:', this.socket.id);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('[SocketClient] Disconnected:', reason);
      });

      this.socket.on('connect_error', (error) => {
        console.warn('[SocketClient] Connection error:', error);
      });
    }
    return this.socket;
  }

  createRoom(hostName, settings, callback) {
    this.connect().emit('create-room', { hostName, settings }, callback);
  }

  joinRoom(roomCode, userName, callback) {
    this.connect().emit('join-room', { roomCode, userName }, callback);
  }

  toggleReady(roomCode) {
    this.connect().emit('toggle-ready', { roomCode });
  }

  updateSettings(roomCode, newSettings) {
    this.connect().emit('update-settings', { roomCode, newSettings });
  }

  startAuction(roomCode) {
    this.connect().emit('start-auction', { roomCode });
  }

  placeBid(roomCode, amount) {
    this.connect().emit('place-bid', { roomCode, amount });
  }

  skipPlayer(roomCode) {
    this.connect().emit('skip-player', { roomCode });
  }

  onRoomUpdated(callback) {
    this.connect().on('room-updated', callback);
  }

  onAuctionStarting(callback) {
    this.connect().on('auction-starting', callback);
  }

  onPlayerReveal(callback) {
    this.connect().on('player-reveal', callback);
  }

  onTimerTick(callback) {
    this.connect().on('timer-tick', callback);
  }

  onBidPlaced(callback) {
    this.connect().on('bid-placed', callback);
  }

  onBidError(callback) {
    this.connect().on('bid-error', callback);
  }

  onPlayerSold(callback) {
    this.connect().on('player-sold', callback);
  }

  onAuctionComplete(callback) {
    this.connect().on('auction-complete', callback);
  }

  removeAllListeners() {
    if (this.socket) {
      this.socket.off('room-updated');
      this.socket.off('auction-starting');
      this.socket.off('player-reveal');
      this.socket.off('timer-tick');
      this.socket.off('bid-placed');
      this.socket.off('bid-error');
      this.socket.off('player-sold');
      this.socket.off('auction-complete');
    }
  }
}

export const socketService = new SocketService();
