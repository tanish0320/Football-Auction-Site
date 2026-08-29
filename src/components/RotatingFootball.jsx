import React, { useEffect, useState } from 'react';

export const RotatingFootball = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30; // -15px to +15px
      const y = (e.clientY / innerHeight - 0.5) * 30;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center pointer-events-none group">
      {/* 3D Floating Football */}
      <div 
        className="relative w-48 h-48 md:w-64 md:h-64 rounded-full shadow-2xl transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`
        }}
      >
        {/* Outer Lighting Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00e63c]/30 via-transparent to-[#ffe08b]/20 blur-xl animate-pulse" />

        {/* 3D Sphere Container with Hexagon Panel Pattern */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#00e63c]/50 shadow-[inset_-25px_-25px_50px_rgba(0,0,0,0.95),inset_15px_15px_30px_rgba(255,255,255,0.4)] animate-[spin_12s_linear_infinite]">
          {/* Classic Telstar / FIFA 18 Matchball Pattern */}
          <div className="absolute inset-0 bg-[#e8ecef] flex items-center justify-center">
            {/* Hexagon & Pentagon Patterns */}
            <svg viewBox="0 0 200 200" className="w-full h-full opacity-90">
              <defs>
                <radialGradient id="ballShade" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#d0d7de" stopOpacity="0.8" />
                  <stop offset="85%" stopColor="#1a222d" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#071106" stopOpacity="1" />
                </radialGradient>
              </defs>

              {/* Pentagon 1 (Center) */}
              <polygon points="100,60 125,80 115,110 85,110 75,80" fill="#141e12" stroke="#00e63c" strokeWidth="2" />
              {/* Pentagon 2 (Top Right) */}
              <polygon points="150,20 175,40 165,70 135,70 125,40" fill="#141e12" stroke="#00e63c" strokeWidth="2" />
              {/* Pentagon 3 (Top Left) */}
              <polygon points="50,20 75,40 65,70 35,70 25,40" fill="#141e12" stroke="#00e63c" strokeWidth="2" />
              {/* Pentagon 4 (Bottom) */}
              <polygon points="100,140 125,160 115,190 85,190 75,160" fill="#141e12" stroke="#00e63c" strokeWidth="2" />
              
              {/* Seams */}
              <line x1="100" y1="60" x2="100" y2="20" stroke="#2a3544" strokeWidth="3" />
              <line x1="125" y1="80" x2="165" y2="70" stroke="#2a3544" strokeWidth="3" />
              <line x1="115" y1="110" x2="125" y2="160" stroke="#2a3544" strokeWidth="3" />
              <line x1="85" y1="110" x2="75" y2="160" stroke="#2a3544" strokeWidth="3" />
              <line x1="75" y1="80" x2="35" y2="70" stroke="#2a3544" strokeWidth="3" />

              {/* 3D Sphere Highlight Overlay */}
              <circle cx="100" cy="100" r="98" fill="url(#ballShade)" />
            </svg>
          </div>
        </div>

        {/* Dynamic Specular Reflection Beam */}
        <div className="absolute top-4 left-6 w-16 h-8 bg-white/40 rounded-full blur-md transform -rotate-45 pointer-events-none" />
      </div>

      {/* Ground Dynamic Shadow */}
      <div 
        className="w-40 h-5 md:w-52 md:h-6 mt-4 rounded-[100%] bg-black/80 blur-md transition-transform duration-300 ease-out"
        style={{
          transform: `scale(${1 - Math.abs(mouseOffset.y) * 0.01}) translate(${mouseOffset.x * 0.3}px, 0)`
        }}
      />
    </div>
  );
};
