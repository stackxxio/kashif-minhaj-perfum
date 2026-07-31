import React from 'react';
import { motion } from 'framer-motion';

export default function FragranceNotes() {
  const notesData = [
    {
      id: "top",
      title: "TOP NOTES",
      items: ["Saffron, Bergamot,", "Spicy Accord"],
      image: "/images/note_saffron_bergamot.webp"
    },
    {
      id: "heart",
      title: "HEART NOTES",
      items: ["Rose, Jasmine,", "Patchouli"],
      image: "/images/note_red_rose.webp"
    },
    {
      id: "base",
      title: "BASE NOTES",
      items: ["Oud, Amber, Musk,", "Sandalwood"],
      image: "/images/note_oud_sandalwood.webp"
    }
  ];

  return (
    <section id="notes" className="pt-14 sm:pt-18 pb-6 px-4 sm:px-8 bg-[#0C0807] text-[#FAFAFA] relative select-none">
      {/* Background Radial Gold Lighting Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-radial from-[#C5A059]/10 via-[#5A1015]/05 to-transparent blur-3xl pointer-events-none" />

      {/* Gold Arabic Calligraphy Logo Emblem (Extends Downward Seamlessly) */}
      <div className="absolute top-0 right-0 translate-x-[32%] translate-y-[-5%] pointer-events-none opacity-25 overflow-visible z-0">
        <img
          src="/images/kashif_minhaj_logo.webp"
          alt="Kashif Minhaj Arabic Calligraphy Emblem"
          className="w-[580px] sm:w-[820px] h-auto object-contain filter drop-shadow-[0_0_40px_rgba(201,162,39,0.5)] transform scale-110"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-8 lg:-translate-x-8">
        {/* Compact Section Header */}
        <div className="text-center space-y-1.5">
          <span className="text-[11px] font-bold tracking-[0.35em] text-[#C5A059] uppercase block">
            FRAGRANCE NOTES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F4F1EB] tracking-tight">
            A Harmonious Blend
          </h2>

          {/* Gold Ornament Divider */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <div className="w-8 h-[1px] bg-[#C5A059]/70" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
            <div className="w-8 h-[1px] bg-[#C5A059]/70" />
          </div>
        </div>

        {/* Main Dark Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto rounded-2xl border border-[#C5A059]/25 bg-[#130B09]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-center justify-center divide-y md:divide-y-0 md:divide-x divide-[#C5A059]/20">
            {notesData.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center px-4 pt-4 md:pt-0 group cursor-pointer"
              >
                {/* Compact Circular Gold-Framed Badge */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#C5A059] p-1 bg-black/60 shadow-[0_0_20px_rgba(201,162,39,0.2)] group-hover:scale-105 group-hover:border-[#FFF2B2] transition-all duration-300 flex items-center justify-center">
                  <img
                    src={note.image}
                    alt={note.title}
                    className="w-full h-full object-cover rounded-full opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Small Diamond Accent */}
                <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059] mt-3.5 mb-2 group-hover:bg-[#FFF2B2] transition-colors" />

                {/* Note Title */}
                <h3 className="text-xs font-bold tracking-[0.25em] text-[#C5A059] uppercase mb-1 group-hover:text-[#FFF2B2] transition-colors">
                  {note.title}
                </h3>

                {/* Ingredients List */}
                <div className="text-xs text-gray-300 font-light leading-relaxed space-y-0.5">
                  {note.items.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Center Gold Flower Emblem */}
        <div className="flex items-center justify-center pt-1 opacity-70">
          <svg viewBox="0 0 40 40" className="w-5 h-5 text-[#C5A059] filter drop-shadow-[0_0_6px_rgba(201,162,39,0.4)]">
            <path
              d="M 20,4 C 22,12 28,18 36,20 C 28,22 22,28 20,36 C 18,28 12,22 4,20 C 12,18 18,12 20,4 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="20" cy="20" r="2.5" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}
