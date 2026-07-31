import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Clock, Package, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CraftsmanshipSection() {
  const sectionRef = useRef(null);
  const heroAssetRef = useRef(null);
  const pathRefs = useRef([]);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Slow Gentle Bottle Floating (3px up/down over 12s)
      gsap.to(heroAssetRef.current, {
        y: -3,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 2. Ultra-Thin Glowing Gold Connector Lines Animation
      pathRefs.current.forEach((path) => {
        if (!path) return;
        const totalLen = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 50%',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const leftFeatures = [
    {
      id: "premium-ingredients",
      number: "01",
      title: "PREMIUM INGREDIENTS",
      desc: "Sourced from the finest origins around the world.",
      icon: Leaf,
    },
    {
      id: "extrait-de-parfum",
      number: "02",
      title: "EXTRAIT DE PARFUM",
      desc: "Highest concentration for maximum depth & longevity.",
      icon: Droplets,
    },
    {
      id: "long-lasting",
      number: "03",
      title: "LONG LASTING",
      desc: "Crafted to stay with you, wherever you go.",
      icon: Clock,
    },
  ];

  const rightFeatures = [
    {
      id: "luxury-packaging",
      number: "04",
      title: "LUXURY PACKAGING",
      desc: "Designed to reflect elegance in every detail.",
      icon: Package,
    },
    {
      id: "trusted-quality",
      number: "05",
      title: "TRUSTED QUALITY",
      desc: "Produced with precision and strict quality control.",
      icon: ShieldCheck,
    },
    {
      id: "arabian-heritage",
      number: "06",
      title: "ARABIAN HERITAGE",
      desc: "Inspired by timeless traditions of Arabian perfumery.",
      icon: Sparkles,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative w-full py-10 sm:py-14 px-4 sm:px-8 lg:px-12 bg-[#050304] text-[#F4F1EB] overflow-hidden select-none transform-gpu border-b border-[#C5A059]/20"
    >
      {/* 1. Cinematic Luxury Atmosphere Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3A0A10]/25 via-[#0A0506] to-[#040203] pointer-events-none" />

      {/* 2. Edge Vignette Shadow */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.95)] pointer-events-none z-10" />

      {/* 3. Subtle Arabian Geometric Pattern Backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0 overflow-hidden bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* 4. Soft Circular Glow Behind Products */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[450px] bg-radial from-[#C5A059]/20 via-[#5A1015]/10 to-transparent blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      {/* 5. Overhead Warm Spotlight Light Cone */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[250px] bg-gradient-to-b from-[#FFF2B2]/12 via-[#C5A059]/05 to-transparent blur-2xl pointer-events-none z-10" />

      {/* 6. Subtle Floating Golden Dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 z-10">
        <div className="absolute top-10 left-1/4 w-1 h-1 bg-[#C5A059] rounded-full blur-[0.5px] animate-ping" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-[#FFF2B2] rounded-full blur-[1px] animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-12 left-1/3 w-1 h-1 bg-[#C5A059] rounded-full blur-[0.5px] animate-pulse" style={{ animationDuration: '5s' }} />
      </div>

      <div className="max-w-[1550px] mx-auto relative z-20 space-y-4 sm:space-y-6">
        
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-1.5 max-w-2xl mx-auto"
        >
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.4em] text-[#C5A059] uppercase block">
            OUR CRAFTSMANSHIP
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EB] tracking-tight">
            The Essence Within
          </h2>

          <div className="flex items-center justify-center gap-2 pt-0.5">
            <div className="w-8 h-[1px] bg-[#C5A059]/70" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
            <div className="w-8 h-[1px] bg-[#C5A059]/70" />
          </div>

          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
            Every ingredient. Every detail. Purposefully chosen.
          </p>
        </motion.div>

        {/* Main Grid: Left Ornate Cards | Center Product + Arch | Right Ornate Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-2 items-center relative">
          
          {/* LEFT COLUMN (3 Ornate Arabian Filigree Cards) */}
          <div className="lg:col-span-3 space-y-4 z-20">
            {leftFeatures.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -25, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setHoveredFeature(item.id)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className="relative rounded-xl border border-[#C5A059]/25 bg-gradient-to-r from-[#180A0D]/90 via-[#100608]/90 to-[#0A0405]/90 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 group cursor-pointer hover:-translate-y-1.5 hover:border-[#C5A059]/80 hover:shadow-[0_10px_30px_rgba(197,160,89,0.25)] flex items-start gap-3.5 overflow-hidden"
                >
                  {/* Ornate Gold Filigree Corner Accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#C5A059]/60 group-hover:border-[#C5A059] group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#C5A059]/60 group-hover:border-[#C5A059] group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  
                  {/* Subtle Arabic Calligraphy Background Watermark */}
                  <div className="absolute -right-2 -bottom-2 text-[45px] font-serif text-[#C5A059]/[0.05] group-hover:text-[#C5A059]/[0.12] transition-colors pointer-events-none select-none font-bold leading-none">
                    كاشف
                  </div>

                  {/* Top-Right Index Badge */}
                  <span className="absolute top-2.5 right-3 text-[10px] font-mono font-bold tracking-widest text-[#C5A059]/40 group-hover:text-[#C5A059] transition-colors">
                    {item.number}
                  </span>

                  {/* Luxury Circular Icon with Gold Ring */}
                  <div className="w-[44px] h-[44px] rounded-full border border-[#C5A059]/60 flex items-center justify-center shrink-0 bg-gradient-to-br from-[#5A1015] via-[#200508] to-[#0A0506] text-[#C5A059] group-hover:border-[#FFF2B2] group-hover:bg-[#C5A059] group-hover:text-[#0A0506] group-hover:rotate-6 transition-all duration-300 shadow-[0_0_15px_rgba(197,160,89,0.3)]">
                    <IconComponent size={19} strokeWidth={1.5} />
                  </div>

                  <div className="space-y-1 relative z-10">
                    <h3 className="font-serif text-xs font-bold tracking-widest text-[#C5A059] uppercase group-hover:text-[#FFF2B2] transition-colors flex items-center gap-1.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-300 font-light leading-relaxed group-hover:text-white transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CENTER COLUMN (Product Image + Arabian Arch Outline + Stone Pedestal) */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center z-10 py-2">
            
            {/* SVG Connecting Lines (Card -> Product with Soft Glow) */}
            <svg viewBox="0 0 500 380" className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0">
              <defs>
                <linearGradient id="ultraGoldLine" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C5A059" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#FFF2B2" stopOpacity="0.3" />
                </linearGradient>
                <filter id="goldLineGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Left Thin Glowing Lines */}
              <path ref={(el) => (pathRefs.current[0] = el)} d="M 120 70 L 25 70" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="25" cy="70" r="2.5" fill="#C5A059" />

              <path ref={(el) => (pathRefs.current[1] = el)} d="M 120 190 L 25 190" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="25" cy="190" r="2.5" fill="#C5A059" />

              <path ref={(el) => (pathRefs.current[2] = el)} d="M 120 310 L 25 310" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="25" cy="310" r="2.5" fill="#C5A059" />

              {/* Right Thin Glowing Lines */}
              <path ref={(el) => (pathRefs.current[3] = el)} d="M 380 70 L 475 70" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="475" cy="70" r="2.5" fill="#C5A059" />

              <path ref={(el) => (pathRefs.current[4] = el)} d="M 380 190 L 475 190" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="475" cy="190" r="2.5" fill="#C5A059" />

              <path ref={(el) => (pathRefs.current[5] = el)} d="M 380 310 L 475 310" stroke="url(#ultraGoldLine)" strokeWidth="1" filter="url(#goldLineGlow)" fill="none" />
              <circle cx="475" cy="310" r="2.5" fill="#C5A059" />
            </svg>

            {/* Ultra-Thin Luxury Golden Arabian Arch Outline Frame */}
            <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none z-0">
              <svg viewBox="0 0 420 440" className="w-[380px] h-[440px] stroke-[#C5A059]/40 fill-none">
                <path d="M 35,440 L 35,170 C 35,80 210,20 210,20 C 210,20 385,80 385,170 L 385,440" strokeWidth="1.2" strokeDasharray="4 2" />
              </svg>
            </div>

            {/* Product Image Container */}
            <div
              ref={heroAssetRef}
              className="relative z-20 w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px] flex flex-col items-center justify-center transition-all duration-700"
            >
              {/* Product Image */}
              <img
                src="/images/exact_user_bottle_box.webp"
                alt="Kashif Minhaj Luxury Perfume Bottle & Gift Box"
                className="w-full h-auto object-contain filter drop-shadow-[0_30px_45px_rgba(0,0,0,0.95)] transform scale-100"
              />

              {/* Glossy Floor Reflection Effect */}
              <div className="w-4/5 h-8 bg-gradient-to-b from-[#C5A059]/10 to-transparent rounded-full blur-xl -mt-4 pointer-events-none" />
            </div>

            {/* Realistic Dark Stone Pedestal Base */}
            <div className="relative z-10 w-[380px] sm:w-[480px] h-5 bg-gradient-to-r from-stone-950 via-stone-850 to-stone-950 rounded-sm border-t border-[#C5A059]/40 shadow-[0_15px_30px_rgba(0,0,0,0.95)] flex items-center justify-center -mt-6">
              <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent absolute top-0" />
            </div>

          </div>

          {/* RIGHT COLUMN (3 Ornate Arabian Filigree Cards) */}
          <div className="lg:col-span-3 space-y-4 z-20">
            {rightFeatures.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 25, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setHoveredFeature(item.id)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className="relative rounded-xl border border-[#C5A059]/25 bg-gradient-to-r from-[#180A0D]/90 via-[#100608]/90 to-[#0A0405]/90 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 group cursor-pointer hover:-translate-y-1.5 hover:border-[#C5A059]/80 hover:shadow-[0_10px_30px_rgba(197,160,89,0.25)] flex items-start gap-3.5 overflow-hidden"
                >
                  {/* Ornate Gold Filigree Corner Accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#C5A059]/60 group-hover:border-[#C5A059] group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#C5A059]/60 group-hover:border-[#C5A059] group-hover:w-4 group-hover:h-4 transition-all duration-300 pointer-events-none" />

                  {/* Subtle Arabic Calligraphy Background Watermark */}
                  <div className="absolute -right-2 -bottom-2 text-[45px] font-serif text-[#C5A059]/[0.05] group-hover:text-[#C5A059]/[0.12] transition-colors pointer-events-none select-none font-bold leading-none">
                    منهاج
                  </div>

                  {/* Top-Right Index Badge */}
                  <span className="absolute top-2.5 right-3 text-[10px] font-mono font-bold tracking-widest text-[#C5A059]/40 group-hover:text-[#C5A059] transition-colors">
                    {item.number}
                  </span>

                  {/* Luxury Circular Icon with Gold Ring */}
                  <div className="w-[44px] h-[44px] rounded-full border border-[#C5A059]/60 flex items-center justify-center shrink-0 bg-gradient-to-br from-[#5A1015] via-[#200508] to-[#0A0506] text-[#C5A059] group-hover:border-[#FFF2B2] group-hover:bg-[#C5A059] group-hover:text-[#0A0506] group-hover:rotate-6 transition-all duration-300 shadow-[0_0_15px_rgba(197,160,89,0.3)]">
                    <IconComponent size={19} strokeWidth={1.5} />
                  </div>

                  <div className="space-y-1 relative z-10">
                    <h3 className="font-serif text-xs font-bold tracking-widest text-[#C5A059] uppercase group-hover:text-[#FFF2B2] transition-colors flex items-center gap-1.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-300 font-light leading-relaxed group-hover:text-white transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
