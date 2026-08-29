import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Production Health Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Load player database
const playersFilePath = path.join(__dirname, '../src/data/players.json');
let playersPool = [];
try {
  const data = fs.readFileSync(playersFilePath, 'utf-8');
  playersPool = JSON.parse(data);
  console.log(`[Server] Loaded ${playersPool.length} players into server memory.`);
} catch (e) {
  console.error('[Server] Failed to load players.json:', e);
}

// In-Memory Storage for Auction Rooms
const rooms = new Map();

// Helper to generate 4-character room code
function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// REST API Endpoints
app.get('/api/players', (req, res) => {
  res.json(playersPool);
});

app.get('/api/players/:id', (req, res) => {
  const player = playersPool.find(p => p.id === req.params.id);
  if (player) {
    res.json(player);
  } else {
    res.status(404).json({ error: 'Player not found' });
  }
});

// Real-Time Socket.IO Handling
io.on('connection', (socket) => {
  console.log(`[Socket] Connected: ${socket.id}`);

  // Create Room
  socket.on('create-room', ({ hostName, settings }, callback) => {
    let code = generateRoomCode();
    while (rooms.has(code)) {
      code = generateRoomCode();
    }

    const room = {
      code,
      hostId: socket.id,
      status: 'LOBBY', // LOBBY, COUNTDOWN, LIVE, SOLD, COMPLETE
      settings: {
        startingBudget: settings?.startingBudget || 100,
        minimumBid: settings?.minimumBid || 1,
        bidIncrement: settings?.bidIncrement || 1,
        squadSize: settings?.squadSize || 11,
        timerSeconds: settings?.timerSeconds || 15,
        lastSecondExtension: settings?.lastSecondExtension !== undefined ? settings.lastSecondExtension : true,
        randomize: settings?.randomize !== undefined ? settings.randomize : true
      },
      participants: [
        {
          id: socket.id,
          name: hostName,
          budget: settings?.startingBudget || 100,
          spent: 0,
          isHost: true,
          isReady: true,
          squad: []
        }
      ],
      playerDeck: [],
      currentPlayerIndex: 0,
      currentPlayer: null,
      currentBid: 0,
      currentBidder: null,
      bidHistory: [],
      timer: 15,
      timerInterval: null,
      soldHistory: []
    };

    rooms.set(code, room);
    socket.join(code);

    callback({ success: true, roomCode: code, room: sanitizeRoom(room) });
  });

  // Join Room
  socket.on('join-room', ({ roomCode, userName }, callback) => {
    const code = roomCode.toUpperCase();
    const room = rooms.get(code);

    if (!room) {
      return callback({ success: false, message: 'Room code not found.' });
    }

    if (room.status !== 'LOBBY') {
      return callback({ success: false, message: 'Auction has already started.' });
    }

    const existingName = room.participants.find(p => p.name.toLowerCase() === userName.toLowerCase());
    if (existingName) {
      return callback({ success: false, message: 'Username is already taken in this room.' });
    }

    const newParticipant = {
      id: socket.id,
      name: userName,
      budget: room.settings.startingBudget,
      spent: 0,
      isHost: false,
      isReady: false,
      squad: []
    };

    room.participants.push(newParticipant);
    socket.join(code);

    io.to(code).emit('room-updated', sanitizeRoom(room));
    callback({ success: true, roomCode: code, room: sanitizeRoom(room) });
  });

  // Toggle Ready State
  socket.on('toggle-ready', ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room) return;

    const participant = room.participants.find(p => p.id === socket.id);
    if (participant) {
      participant.isReady = !participant.isReady;
      io.to(roomCode).emit('room-updated', sanitizeRoom(room));
    }
  });

  // Update Settings (Host Only)
  socket.on('update-settings', ({ roomCode, newSettings }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== 'LOBBY') return;

    room.settings = { ...room.settings, ...newSettings };
    room.participants.forEach(p => {
      p.budget = room.settings.startingBudget;
    });

    io.to(roomCode).emit('room-updated', sanitizeRoom(room));
  });

  // Start Auction (Host Only)
  socket.on('start-auction', ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== 'LOBBY') return;

    // Prepare player deck
    let deck = [...playersPool];
    if (room.settings.randomize) {
      deck.sort(() => Math.random() - 0.5);
    }
    room.playerDeck = deck;
    room.currentPlayerIndex = 0;
    room.status = 'COUNTDOWN';

    io.to(roomCode).emit('auction-starting', { countdown: 3 });

    let count = 3;
    const countInterval = setInterval(() => {
      count--;
      if (count > 0) {
        io.to(roomCode).emit('auction-starting', { countdown: count });
      } else {
        clearInterval(countInterval);
        startNextPlayerAuction(room);
      }
    }, 1000);
  });

  // Place Bid
  socket.on('place-bid', ({ roomCode, amount }) => {
    const room = rooms.get(roomCode);
    if (!room || room.status !== 'LIVE') return;

    const participant = room.participants.find(p => p.id === socket.id);
    if (!participant) return;

    const minRequiredBid = room.currentBid === 0
      ? room.settings.minimumBid
      : room.currentBid + room.settings.bidIncrement;

    if (amount < minRequiredBid) {
      return socket.emit('bid-error', { message: `Bid must be at least ₹${minRequiredBid} CR` });
    }

    if (participant.budget < amount) {
      return socket.emit('bid-error', { message: 'INSUFFICIENT FUNDS' });
    }

    if (room.currentBidder && room.currentBidder.id === socket.id) {
      return socket.emit('bid-error', { message: 'YOU ARE ALREADY THE HIGHEST BIDDER' });
    }

    const previousBidder = room.currentBidder;

    // Accept bid
    room.currentBid = amount;
    room.currentBidder = {
      id: participant.id,
      name: participant.name
    };

    const bidEntry = {
      id: Date.now(),
      bidderId: participant.id,
      bidderName: participant.name,
      amount,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    room.bidHistory.unshift(bidEntry);

    // Last second timer extension rule
    if (room.settings.lastSecondExtension && room.timer <= 2) {
      room.timer = 5;
    }

    io.to(roomCode).emit('bid-placed', {
      currentBid: room.currentBid,
      currentBidder: room.currentBidder,
      bidHistory: room.bidHistory,
      previousBidderId: previousBidder ? previousBidder.id : null,
      timer: room.timer
    });
  });

  // Host Skip Player
  socket.on('skip-player', ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== 'LIVE') return;

    if (room.timerInterval) clearInterval(room.timerInterval);
    room.soldHistory.push({
      player: room.currentPlayer,
      status: 'SKIPPED',
      winner: null,
      winningBid: 0
    });
    startNextPlayerAuction(room);
  });

  // Disconnect Handling
  socket.on('disconnect', () => {
    rooms.forEach((room, code) => {
      const idx = room.participants.findIndex(p => p.id === socket.id);
      if (idx !== -1) {
        if (room.status === 'LOBBY') {
          room.participants.splice(idx, 1);
          if (room.participants.length === 0) {
            if (room.timerInterval) clearInterval(room.timerInterval);
            rooms.delete(code);
          } else {
            if (room.hostId === socket.id) {
              room.hostId = room.participants[0].id;
              room.participants[0].isHost = true;
            }
            io.to(code).emit('room-updated', sanitizeRoom(room));
          }
        }
      }
    });
  });
});

// Server Timer Engine
function startNextPlayerAuction(room) {
  if (room.timerInterval) clearInterval(room.timerInterval);

  if (room.currentPlayerIndex >= room.playerDeck.length) {
    finishAuction(room);
    return;
  }

  const allFull = room.participants.every(p => p.squad.length >= room.settings.squadSize);
  if (allFull) {
    finishAuction(room);
    return;
  }

  room.currentPlayer = room.playerDeck[room.currentPlayerIndex];
  room.currentBid = 0;
  room.currentBidder = null;
  room.bidHistory = [];
  room.timer = room.settings.timerSeconds;
  room.status = 'LIVE';

  io.to(room.code).emit('player-reveal', {
    currentPlayer: room.currentPlayer,
    lotNumber: room.currentPlayerIndex + 1,
    totalLots: room.playerDeck.length,
    room: sanitizeRoom(room)
  });

  room.timerInterval = setInterval(() => {
    room.timer--;
    if (room.timer >= 0) {
      io.to(room.code).emit('timer-tick', { timer: room.timer });
    } else {
      clearInterval(room.timerInterval);
      handlePlayerSold(room);
    }
  }, 1000);
}

function handlePlayerSold(room) {
  room.status = 'SOLD';

  let winner = null;
  let price = room.currentBid;

  if (room.currentBidder && price > 0) {
    winner = room.participants.find(p => p.id === room.currentBidder.id);
    if (winner) {
      winner.budget -= price;
      winner.spent += price;
      winner.squad.push({
        ...room.currentPlayer,
        purchasePrice: price
      });
    }
  }

  const soldRecord = {
    player: room.currentPlayer,
    status: winner ? 'SOLD' : 'UNSOLD',
    winner: winner ? { id: winner.id, name: winner.name } : null,
    winningBid: price
  };
  room.soldHistory.push(soldRecord);

  io.to(room.code).emit('player-sold', {
    soldRecord,
    room: sanitizeRoom(room)
  });

  setTimeout(() => {
    room.currentPlayerIndex++;
    startNextPlayerAuction(room);
  }, 4000);
}

function finishAuction(room) {
  if (room.timerInterval) clearInterval(room.timerInterval);
  room.status = 'COMPLETE';
  io.to(room.code).emit('auction-complete', {
    room: sanitizeRoom(room)
  });
}

function sanitizeRoom(room) {
  return {
    code: room.code,
    hostId: room.hostId,
    status: room.status,
    settings: room.settings,
    participants: room.participants,
    currentPlayerIndex: room.currentPlayerIndex,
    totalPlayers: room.playerDeck.length,
    currentPlayer: room.currentPlayer,
    currentBid: room.currentBid,
    currentBidder: room.currentBidder,
    bidHistory: room.bidHistory,
    timer: room.timer,
    soldHistory: room.soldHistory
  };
}

// SERVE PRODUCTION VITE DIST FOLDER + SPA FALLBACK
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  console.log(`[Server] Serving production Vite build from ${distPath}`);
  app.use(express.static(distPath));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/health') || req.path.startsWith('/socket.io')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  console.log('[Server] No dist folder found. Running in API-only dev mode.');
}

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

httpServer.listen(PORT, HOST, () => {
  console.log(`[Server] FIFA 18 Auction Server running on http://${HOST}:${PORT}`);
});
