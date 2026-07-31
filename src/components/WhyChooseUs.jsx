import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock, ShieldCheck, Globe, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/perfumesData';

export default function WhyChooseUs() {
  const iconMap = {
    Droplets,
    Clock,
    ShieldCheck,
    Globe,
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAFAFA] text-[#0B0B0B] relative overflow-hidden border-b border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F8F4ED] border border-[#C5A059] rounded-sm text-xs font-semibold tracking-[0.25em] text-[#5A1015] uppercase">
            <Sparkles size={14} className="text-[#C5A059]" />
            Distinction & Integrity
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B]">
            Why Choose Kashif Minhaj
          </h2>
          <p className="font-body text-sm text-[#0B0B0B]/80 font-light">
            We pledge pure ingredient authenticity, artisan master blending, and global white-glove service.
          </p>
        </div>

        {/* 4 Minimal Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;

            return (
              <motion.div
                key={i => idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="p-8 rounded-sm bg-white border border-[#C5A059]/30 shadow-luxuryLight transition-all duration-300 hover:border-[#5A1015] hover:-translate-y-1 hover:shadow-goldGlow flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-sm bg-[#5A1015] text-[#C5A059] border border-[#C5A059] flex items-center justify-center mb-6">
                    <IconComponent size={22} />
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-[#0B0B0B] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-body font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs text-[#5A1015] font-semibold tracking-widest">
                  <span>GUARANTEE</span>
                  <span>0{idx + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
