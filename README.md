# ⚽ Ultimate Football Auction Site (EA FUT 18 Edition)

> A realtime, multi-device football player auction market and party game built for private groups of friends. Inspired by **EA Sports FIFA 18**, **Ultimate Team**, and **live transfer deadline days**.

[![Live App on Render](https://img.shields.io/badge/Live_App-https%3A%2F%2Ffootball--auction--site.onrender.com-00e63c?style=for-the-badge&logo=render&logoColor=black)](https://football-auction-site.onrender.com)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.7-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.185-black?style=for-the-badge&logo=three.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

🌐 **Live Application URL**: [https://football-auction-site.onrender.com](https://football-auction-site.onrender.com)

---

## 🌟 Key Features

### ⚽ 1. Interactive 3D World Cup Match Ball Collection
- Photorealistic 3D match ball built with **Three.js** and WebGL PBR materials.
- Full trackball rotation with pointer/touch drag, rotational velocity, momentum, friction damping, and float bobbing.
- **World Cup Ball Selector**: Switch between iconic match balls:
  - 🏆 **2022**: *Al Rihla* (Qatar 2022)
  - 🏆 **2018**: *Telstar 18* (Russia 2018)
  - 🏆 **2014**: *Brazuca* (Brazil 2014)
  - 🏆 **2010**: *Jabulani* (South Africa 2010)
  - 🏆 **2026**: *Trionda* (North America 2026)

### 🏆 2. Realtime Multiplayer Bidding Engine
- Powered by **Express** & **Socket.IO**.
- Create custom auction rooms with 4-character invite codes (e.g., `F7K2`).
- Host configurable settings: Budget per manager, lot timer seconds, minimum bid increments, and anti-snipe timer extension (+5s reset when bid under 2s).
- Live bid history feed, outbid audio alerts, countdown timer beeps, and **SOLD!** celebratory confetti overlays.

### 🃏 3. Authoritative 408-Player FIFA Database & FUT Cards
- **408 Players** extracted across 10 position PDFs (`GK`, `LB`, `RB`, `CB`, `CDM`, `CM`, `CAM`, `LW`, `RW`, `ST`).
- 3D interactive FUT cards with OVR rating, position, nationality, club, 6-stat matrix, and tilt physics.
- Verified real-world player image enrichment pipeline with bounded card framing and fallback placeholders.

### 🎶 4. FIFA & World Cup Soundtrack Engine
- Integrated iTunes API music engine featuring classic EA FIFA soundtrack anthems (*Avicii - The Nights*, *John Newman - Love Me Again*, *Kwabs - Walk*, *Blur - Song 2*) and World Cup anthems (*Shakira - Waka Waka*, *K'naan - Wavin' Flag*, *Pitbull - We Are One*).
- Interactive Soundtrack Playlist Drawer with search, track skipping, and volume control.
- Synthesizer UI sound effects (hover, click, bid, whistle, referee horns).

### 📋 5. 4-3-3 Squad Pitch & Season Draft Awards
- Win lots and watch your players populate directly into a **4-3-3 Tactical Pitch Layout**.
- End-of-season draft awards: *Biggest Signing*, *Steal of the Auction*, *War Chest Master*, and *Squad Hoarder*.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Framer Motion, Three.js, Canvas-Confetti, Tailwind CSS
- **Backend**: Node.js, Express, Socket.IO
- **Data**: 408 Position PDF Enriched JSON Database
- **Hosting**: Render (Web Service)

---

## 🚀 Quick Start

### Live App
Access the deployed app at: **[https://football-auction-site.onrender.com](https://football-auction-site.onrender.com)**

### Local Development
```bash
# 1. Clone repository
git clone https://github.com/tanish0320/Football-Auction-Site.git
cd Football-Auction-Site

# 2. Install dependencies
npm install

# 3. Build & Run Production Server locally
npm run build
npm start
# Opens on http://localhost:3000
```

---

## 📄 License
MIT License. Built for fun & party games with friends!
