import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Droplets, Crown, Gift } from 'lucide-react';

export default function LuxuryFeatures() {
  const features = [
    {
      id: 1,
      title: "EXTRAIT DE PARFUM",
      desc: "The highest concentration of perfume oils for unmatched intensity and depth.",
      icon: Clock
    },
    {
      id: 2,
      title: "CRAFTED WITH PASSION",
      desc: "Each bottle is crafted with meticulous attention to detail.",
      icon: Sparkles
    },
    {
      id: 3,
      title: "UNFORGETTABLE SCENT",
      desc: "Long-lasting fragrances that leave an everlasting impression.",
      icon: Droplets
    },
    {
      id: 4,
      title: "LUXURY PACKAGING",
      desc: "Elegantly designed bottles that reflect true sophistication.",
      icon: Crown
    },
    {
      id: 5,
      title: "PERFECT GIFT",
      desc: "A timeless gift for your loved ones on any special occasion.",
      icon: Gift
    }
  ];

  return (
    <section className="pt-4 pb-14 px-4 sm:px-8 bg-[#0C0807] text-[#FAFAFA] relative select-none">
      {/* Background Radial Gold Lighting Glow */}
      <div className="absolute inset-0 bg-radial from-[#5A1015]/15 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-[1480px] mx-auto relative z-10 lg:-translate-x-8">
        {/* 5 Columns Horizontal Banner Layout (Seamlessly Integrated) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-0 items-start">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`flex items-start gap-4 p-4 md:px-6 md:py-2 transition-all duration-300 group cursor-pointer ${
                  idx < features.length - 1 ? 'md:border-r md:border-[#C5A059]/20' : ''
                }`}
              >
                {/* Circular Gold Outline Icon Badge */}
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#C5A059] flex items-center justify-center text-[#C5A059] shrink-0 bg-[#0C0807] group-hover:bg-[#C5A059] group-hover:text-[#0C0807] group-hover:scale-105 transition-all duration-300 shadow-[0_0_12px_rgba(201,162,39,0.2)]">
                  <IconComponent size={20} strokeWidth={1.5} />
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-xs font-extrabold tracking-widest text-[#C5A059] uppercase leading-snug group-hover:text-[#FFF2B2] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
