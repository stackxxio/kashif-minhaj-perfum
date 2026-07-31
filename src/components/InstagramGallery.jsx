import React from 'react';
import { motion } from 'framer-motion';

const InstagramIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function InstagramGallery() {
  const galleryImages = [
    { id: 1, url: "/images/exp_arabian_heritage.webp", handle: "@KashifMinhajPerfumes" },
    { id: 2, url: "/images/exp_finest_ingredients.webp", handle: "@KashifMinhajPerfumes" },
    { id: 3, url: "/images/exp_master_blender.webp", handle: "@KashifMinhajPerfumes" },
    { id: 4, url: "/images/exp_luxurious_bold.webp", handle: "@KashifMinhajPerfumes" },
    { id: 5, url: "/images/exp_timeless_elegance.webp", handle: "@KashifMinhajPerfumes" },
    { id: 6, url: "/images/kashif_minhaj_silk_pedestal.webp", handle: "@KashifMinhajPerfumes" },
  ];

  return (
    <section className="py-14 sm:py-16 px-4 sm:px-8 bg-[#090909] text-[#FAFAFA] relative overflow-hidden select-none">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-6 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#14080A] border border-[#C5A059]/40 rounded-sm text-xs font-semibold tracking-[0.25em] text-[#C5A059] uppercase mb-2">
              <InstagramIcon size={14} />
              Visual Journal
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#FAFAFA]">
              Follow @KashifMinhajPerfumes
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#090909] text-xs font-bold tracking-widest uppercase rounded-sm flex items-center gap-2 transition-all duration-300 shadow-sm"
          >
            <InstagramIcon size={15} />
            Join Our Society
          </a>
        </div>

        {/* 6 Grid Images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative aspect-square overflow-hidden rounded-sm border border-[#C5A059]/25 bg-[#120B0D]"
            >
              <img
                src={img.url}
                alt="Instagram moment"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                loading="lazy"
              />

              {/* Hover Overlay with Instagram Handle */}
              <div className="absolute inset-0 bg-[#5A1015]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <InstagramIcon size={22} className="text-[#C5A059] mb-1.5" />
                <span className="text-xs font-serif font-bold text-[#FAFAFA]">
                  {img.handle}
                </span>
                <span className="text-[9.5px] text-[#C5A059] uppercase tracking-widest mt-1">
                  View Post
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
