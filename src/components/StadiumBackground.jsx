import React, { useEffect, useState } from 'react';

export const StadiumBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10px to +10px
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Base Background Image with subtle mouse parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out scale-105"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0DTSWiXUmMM_Rqu8N-yXwMRX9ctI2kIBmzg2YmrwQmpfDfmX4FJdvNgVv2FxX_Xa5LZElqh9OuqYyb5RAc0ht11Q1DByibIqRmewRqWQ1UWaLRr8gqBNNOY7bgh4CwmPeZyUEfKTQTxhpRowA8ZuvSe31ZEkZ2KHgZB4xdeH0lwTLOO2C1g31YjOgq5z37dZJzBIDvoxtm70NoUNWxnVdWr6TX3kGuZN_uJAk8oYYMRrikFNrhbwG')`,
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px) scale(1.05)`
        }}
      />

      {/* Dark Overlay & Noise Texture */}
      <div className="absolute inset-0 bg-[#0a0e17]/80 bg-noise mix-blend-multiply" />

      {/* Subtle Pitch Haze & Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c160a] via-transparent to-[#0c160a]/90 opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#050904_100%)] opacity-80" />

      {/* Moving Stadium Floodlight Beams */}
      <div 
        className="absolute -top-40 left-1/4 w-[500px] h-[800px] bg-gradient-to-b from-[#00ff44]/15 via-transparent to-transparent rotate-[25deg] blur-3xl animate-pulse"
        style={{ animationDuration: '6s', transform: `translate(${mousePos.x * -0.8}px, 0px) rotate(25deg)` }}
      />
      <div 
        className="absolute -top-40 right-1/4 w-[500px] h-[800px] bg-gradient-to-b from-[#f1c100]/10 via-transparent to-transparent -rotate-[25deg] blur-3xl animate-pulse"
        style={{ animationDuration: '8s', transform: `translate(${mousePos.x * 0.8}px, 0px) rotate(-25deg)` }}
      />

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="w-2 h-2 rounded-full bg-[#00e63c] absolute top-1/4 left-1/3 blur-[1px] animate-ping" style={{ animationDuration: '4s' }} />
        <div className="w-1.5 h-1.5 rounded-full bg-[#ffe08b] absolute top-2/3 right-1/4 blur-[1px] animate-ping" style={{ animationDuration: '6s' }} />
        <div className="w-2 h-2 rounded-full bg-white absolute bottom-1/4 left-1/2 blur-[1px] animate-ping" style={{ animationDuration: '5s' }} />
      </div>
    </div>
  );
};
