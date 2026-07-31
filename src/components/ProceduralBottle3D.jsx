import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function ProceduralBottle3D({ scale = 1, isInteractive = true }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!isInteractive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 18, y: y * -18 });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[480px] aspect-[4/5] flex items-center justify-center select-none cursor-pointer"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Warm Ambient Gold Radial Glow Behind Bottle & Cylinder Box */}
      <div className="absolute inset-0 bg-radial from-[#C5A059]/30 via-[#5A1015]/20 to-transparent blur-3xl pointer-events-none" />

      {/* Main Interactive Product Container with 3D Tilt */}
      <motion.div
        className="relative w-full h-full flex flex-col items-center justify-center p-4"
        animate={{
          rotateY: mousePos.x,
          rotateX: mousePos.y,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Soft Reflection Pedestal Shadow */}
        <div className="absolute bottom-6 w-3/4 h-8 bg-black/60 rounded-full blur-xl pointer-events-none transform translate-z-[-20px]" />
        
        {/* High-Resolution Client Product Photo (Bottle + Cylinder Packaging) */}
        <img
          src="/images/kashif_minhaj_main.webp"
          alt="Kashif Minhaj Perfume & Cylinder Gift Box"
          className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:scale-105"
        />

        {/* Floating Luxury Gold Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-[#5A1015]/90 border border-[#C5A059] backdrop-blur-md rounded-sm text-[10px] font-extrabold tracking-widest text-[#C5A059] uppercase shadow-lg pointer-events-none">
          100ML EXTRAIT DE PARFUM
        </div>
      </motion.div>
    </div>
  );
}
