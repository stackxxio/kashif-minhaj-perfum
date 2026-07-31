import React from 'react';
import { motion } from 'framer-motion';

export default function BrandExperience() {
  const topRowCards = [
    {
      id: 1,
      title: "ARABIAN HERITAGE",
      subtitle: "Inspired by the rich traditions of Arabian perfumery.",
      image: "/images/exp_arabian_heritage.webp"
    },
    {
      id: 2,
      title: "FINEST INGREDIENTS",
      subtitle: "Sourced from around the world for unmatched quality.",
      image: "/images/exp_finest_ingredients.webp"
    },
    {
      id: 3,
      title: "MASTER BLENDER",
      subtitle: "Expertly crafted by the finest perfumers.",
      image: "/images/exp_master_blender.webp"
    }
  ];

  const bottomRowCards = [
    {
      id: 4,
      title: "LUXURIOUS & BOLD",
      subtitle: "Made for those who dare to stand out.",
      image: "/images/exp_luxurious_bold.webp"
    },
    {
      id: 5,
      title: "TIMELESS ELEGANCE",
      subtitle: "A fragrance that transcends time.",
      image: "/images/exp_timeless_elegance.webp"
    }
  ];

  return (
    <section id="experience" className="py-14 sm:py-16 px-4 sm:px-8 bg-[#090909] text-[#FAFAFA] relative overflow-hidden select-none">
      {/* Subtle Background Lighting Sweep */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial from-[#5A1015]/20 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-8">
        {/* Section Header */}
        <div className="text-center">
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.35em] text-[#C5A059] uppercase block">
            THE KASHIF MINHAJ EXPERIENCE
          </span>
          <div className="w-12 h-[1.5px] bg-[#C5A059] mx-auto mt-2 rounded-full" />
        </div>

        {/* 5 Cards Grid Layout */}
        <div className="space-y-5">
          {/* Row 1: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topRowCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-[#120B0D]/90 rounded-md border border-[#C5A059]/20 overflow-hidden flex flex-col justify-between hover:border-[#C5A059]/60 hover:bg-[#160E10] transition-all duration-500 shadow-lg cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120B0D] via-transparent to-transparent opacity-80" />
                </div>

                {/* Card Title & Text (Centered) */}
                <div className="p-5 text-center space-y-1 flex-1 flex flex-col justify-center">
                  <h3 className="font-serif text-lg sm:text-xl font-normal tracking-wider text-gray-100 group-hover:text-[#C5A059] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2: 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {bottomRowCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="group relative bg-[#120B0D]/90 rounded-md border border-[#C5A059]/20 overflow-hidden flex flex-col justify-between hover:border-[#C5A059]/60 hover:bg-[#160E10] transition-all duration-500 shadow-lg cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-black">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120B0D] via-transparent to-transparent opacity-80" />
                </div>

                {/* Card Title & Text (Centered) */}
                <div className="p-5 text-center space-y-1 flex-1 flex flex-col justify-center">
                  <h3 className="font-serif text-lg sm:text-xl font-normal tracking-wider text-gray-100 group-hover:text-[#C5A059] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
