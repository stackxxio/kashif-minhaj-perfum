import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PERFUMES } from '../data/perfumesData';
import { useStore } from '../context/StoreContext';

export default function SignatureCollection() {
  const { addToCart, setQuickViewProduct } = useStore();

  return (
    <section 
      id="collection" 
      className="py-20 px-3 sm:px-6 lg:px-8 relative overflow-hidden bg-[#070405] text-[#FAFAFA] select-none"
    >
      {/* 1. Clean Luxury Dark-Red & Black Gradient Backdrop (No Heavy Image Waves) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#240609]/40 via-[#0B0506] to-[#050304] pointer-events-none" />

      {/* 2. Soft Ambient Radial Gold/Burgundy Lighting Glow behind Cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-radial from-[#5A1015]/25 via-[#C5A059]/05 to-transparent blur-3xl pointer-events-none" />

      {/* 3. Subtle Edge Vignette Shadow */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.95)] pointer-events-none z-0" />

      {/* Wider Max-Width Container for Spacing out the 5 Cards */}
      <div className="max-w-[1480px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.4em] text-[#C5A059] uppercase flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#C5A059]" />
            OUR FRAGRANCES
            <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#C5A059]" />
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#FAFAFA]">
            Signature Collection
          </h2>
          <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-3 rounded-full" />
        </div>

        {/* 5 Product Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-6 items-center">
          {PERFUMES.map((perfume, idx) => {
            const isCenter = perfume.isCenter; // Kashif Minhaj card highlighted in middle

            return (
              <motion.div
                key={perfume.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setQuickViewProduct(perfume)}
                className={`group relative rounded-lg p-4 sm:p-5 flex flex-col items-center justify-between text-center cursor-pointer transition-all duration-500 backdrop-blur-md min-h-[380px] ${
                  isCenter
                    ? 'bg-gradient-to-b from-[#3B070A] via-[#240406] to-[#120203] border border-[#C5A059]/60 hover:border-[#C5A059] shadow-[0_0_35px_rgba(90,16,21,0.6)] scale-[1.03] z-20 hover:scale-[1.05]'
                    : 'bg-[#0E0709]/90 border border-[#C5A059]/20 hover:border-[#C5A059]/50 hover:bg-[#140B0D] hover:scale-[1.02] shadow-xl z-10'
                }`}
              >
                {/* Center Badge if highlighted */}
                {isCenter && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#C5A059] text-[#0B0B0B] text-[9px] font-extrabold tracking-widest uppercase rounded-full shadow-md flex items-center gap-1">
                    <Sparkles size={11} />
                    FLAGSHIP SOVEREIGN
                  </div>
                )}

                {/* Product Bottle Image Container */}
                <div className="relative w-full h-44 sm:h-48 my-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="max-h-full max-w-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Soft light reflection behind bottle */}
                  <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 pointer-events-none ${isCenter ? 'bg-[#C5A059]' : 'bg-[#5A1015]'}`} />
                </div>

                {/* Card Title & Subtitle */}
                <div className="space-y-1 my-2 w-full">
                  <h3 className={`font-serif text-lg sm:text-xl font-normal tracking-wider ${isCenter ? 'text-[#FAFAFA]' : 'text-gray-200 group-hover:text-[#C5A059]'} transition-colors`}>
                    {perfume.name}
                  </h3>
                  <p className="text-[11px] text-gray-400 font-light tracking-wide font-sans">
                    {perfume.subtitle}
                  </p>
                </div>

                {/* Card Footer: Price & Add Action */}
                <div className="mt-3 pt-3 w-full border-t border-[#C5A059]/20 flex items-center justify-between px-1">
                  <span className="text-sm font-extrabold text-[#C5A059]">£{perfume.price}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(perfume);
                    }}
                    className="px-3 py-1 bg-[#5A1015]/60 hover:bg-[#C5A059] hover:text-[#0B0B0B] text-[#FAFAFA] border border-[#C5A059]/40 text-[10px] font-bold uppercase tracking-widest rounded transition-all cursor-pointer"
                  >
                    ADD +
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Fragrances Button */}
        <div className="mt-12 text-center">
          <button 
            onClick={() => {
              const el = document.getElementById('product-details');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 px-8 py-3 border border-[#C5A059] text-[#C5A059] text-xs font-bold uppercase tracking-[0.25em] rounded-sm hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,162,39,0.3)] group cursor-pointer"
          >
            VIEW ALL FRAGRANCES
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
