import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Droplets, Award, Clock, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeritageSection() {
  const sectionRef = useRef(null);
  const mapContainerRef = useRef(null);
  const bottleContainerRef = useRef(null);
  const bottleRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);

  // Exact coordinates matching the uploaded trade route map image
  const mapLocations = [
    { name: "Arabia", x: 18, y: 15 },
    { name: "Oman", x: 33, y: 28 },
    { name: "Yemen", x: 37, y: 48 },
    { name: "Persia", x: 70, y: 32 },
    { name: "India", x: 84, y: 58 },
    { name: "Europe", x: 92, y: 78 },
  ];

  // Subtle 3D Mouse Tilt (2-3 degrees)
  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 3, y: y * -3 });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Subtle Parallax Scroll Depth
      gsap.to(mapContainerRef.current, {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(bottleContainerRef.current, {
        y: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // 2. Simplified Clean Trade Route Path & Traveling Glowing Dot
      if (pathRef.current) {
        const totalLen = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: mapContainerRef.current,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: 1,
          },
          onUpdate: function () {
            const progress = this.progress();
            const currentIdx = Math.min(
              Math.floor(progress * mapLocations.length),
              mapLocations.length - 1
            );
            setActiveLocationIndex(currentIdx);

            if (dotRef.current && pathRef.current) {
              const pt = pathRef.current.getPointAtLength(progress * totalLen);
              dotRef.current.setAttribute('cx', pt.x);
              dotRef.current.setAttribute('cy', pt.y);
            }
          },
        });
      }

      // 3. Slow Bottle Floating Animation (6px vertical movement)
      gsap.to(bottleRef.current, {
        y: -6,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Rich Heritage",
      desc: "Rooted in centuries of Arabian perfumery.",
      icon: Flame,
    },
    {
      title: "Finest Ingredients",
      desc: "We use only the rarest and highest quality oils.",
      icon: Droplets,
    },
    {
      title: "Expert Craftsmanship",
      desc: "Blended by master perfumers with passion and precision.",
      icon: Award,
    },
    {
      title: "Timeless Elegance",
      desc: "Scents that stay with you, beyond time.",
      icon: Clock,
    },
  ];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="heritage"
      className="relative w-full py-28 sm:py-36 px-6 lg:px-16 bg-[#090909] text-[#F4F1EB] overflow-hidden select-none transform-gpu"
    >
      {/* 1. Luxury Vignette & Ambient Radial Lighting */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#090909]/20 to-[#090909] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090909] via-[#120406]/30 to-[#090909] pointer-events-none" />

      {/* Center Content Burgundy Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[520px] bg-radial from-[#5A1015]/15 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Floating Golden Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-10">
        <div className="absolute top-16 left-1/4 w-1 h-1 bg-[#C5A059] rounded-full blur-[0.5px] animate-ping" />
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-[#FFF2B2] rounded-full blur-[1px] animate-pulse" />
        <div className="absolute bottom-28 left-1/3 w-1 h-1 bg-[#C5A059] rounded-full blur-[0.5px] animate-pulse" />
      </div>

      <div className="max-w-[1480px] mx-auto relative z-20 space-y-20">
        
        {/* Main 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT SIDE (5 Columns): Uploaded Trade Route Map */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div
              ref={mapContainerRef}
              className="relative w-full rounded-[10px] border border-[#C5A059]/15 p-1.5 bg-[#0D0B0C] shadow-2xl overflow-hidden transform-gpu transition-border duration-500 hover:border-[#C5A059]/30"
            >
              {/* Uploaded Trade Route Map Image */}
              <img
                src="/images/uploaded_trade_map.webp"
                alt="Arabian Trade Route Map"
                className="w-full h-auto rounded-[8px] object-contain block opacity-95"
              />

              {/* Clean Single Route SVG Overlay */}
              <svg
                viewBox="0 0 1000 1000"
                className="absolute inset-0 w-full h-full pointer-events-none p-1.5"
              >
                <defs>
                  <linearGradient id="routeGoldGradClean" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C5A059" />
                    <stop offset="50%" stopColor="#FFF2B2" />
                    <stop offset="100%" stopColor="#C5A059" />
                  </linearGradient>
                </defs>

                {/* Clean Direct Route Line */}
                <path
                  ref={pathRef}
                  d="M 180,150 Q 250,220 330,280 T 370,480 T 700,320 T 840,580 T 920,780"
                  fill="none"
                  stroke="url(#routeGoldGradClean)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="filter drop-shadow-[0_0_6px_rgba(201,162,39,0.7)]"
                />

                {/* Single Continuous Traveling Glowing Dot */}
                <circle
                  ref={dotRef}
                  cx="180"
                  cy="150"
                  r="5"
                  fill="#FFF2B2"
                  className="filter drop-shadow-[0_0_10px_#FFF2B2] animate-pulse"
                />

                {/* Soft Glowing Location Ring Markers */}
                {mapLocations.map((loc, idx) => {
                  const isActive = idx <= activeLocationIndex;
                  return (
                    <g key={loc.name}>
                      {isActive && (
                        <circle
                          cx={`${loc.x}%`}
                          cy={`${loc.y}%`}
                          r="10"
                          fill="none"
                          stroke="#C5A059"
                          strokeWidth="1.2"
                          className="animate-ping opacity-50"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* CENTER (4 Columns): Balanced Editorial Typography */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-6 text-left lg:-ml-6">
            
            {/* Small Subtitle Label */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[11px] font-bold tracking-[0.35em] text-[#C5A059] uppercase block"
            >
              CRAFTED BEYOND TIME
            </motion.span>

            {/* Large Heading (Cormorant Garamond Serif - Mask Reveal) */}
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EB] leading-[1.08] tracking-tight"
              >
                Crafted <br />
                Beyond Time
              </motion.h2>
            </div>

            {/* Gold Divider Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="w-12 h-[1px] bg-[#C5A059]/70 my-2 origin-left"
            />

            {/* Paragraph Text (Optimal Readability ~350px max-width) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="space-y-4 font-sans text-sm text-[#9A9A9A] font-light leading-relaxed max-w-[350px]"
            >
              <p>
                Inspired by centuries of Arabian fragrance traditions, our perfumes are a tribute to timeless artistry and unmatched craftsmanship.
              </p>
              <p>
                From the ancient routes of the East to the present day, we carry forward a legacy that transcends time.
              </p>
            </motion.div>

            {/* Luxury Shimmer Button */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="pt-3"
            >
              <a
                href="#collection"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#5A1015] hover:bg-[#C5A059] text-[#F4F1EB] hover:text-[#090909] text-xs font-bold tracking-[0.25em] uppercase rounded-sm border border-[#C5A059]/50 transition-all duration-500 hover:shadow-[0_0_25px_rgba(201,162,39,0.35)] overflow-hidden"
              >
                {/* Gold Shimmer Sweep */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                
                <span className="relative z-10">Discover Our Heritage</span>
                <ArrowRight size={15} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE (3 Columns): Seamless Standing Bottle (Larger Size ~380px) on Uploaded Arabian Archway Background */}
          <div
            ref={bottleContainerRef}
            className="lg:col-span-3 relative min-h-[520px] lg:min-h-[580px] flex flex-col items-center justify-center transform-gpu"
          >
            {/* Uploaded Arabian Heritage Archway Background (Clean, Seamless) */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none shadow-2xl border border-white/5">
              <img
                src="/images/uploaded_bg_arch.webp"
                alt="Arabian Background Archway"
                className="w-full h-full object-cover opacity-85 scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/40" />
            </div>

            {/* Subtle Warm Golden Spotlight Glow Behind Bottle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-radial from-[#C5A059]/20 via-[#5A1015]/10 to-transparent blur-3xl pointer-events-none" />

            {/* Standing Bottle */}
            <div
              ref={bottleRef}
              style={{
                transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
                transformStyle: 'preserve-3d',
              }}
              className="relative z-20 w-full max-w-[360px] sm:max-w-[390px] flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 ease-out"
            >
              {/* Uploaded Transparent Perfume Bottle PNG (Perfectly Sharp) */}
              <img
                src="/images/uploaded_bottle.webp"
                alt="Kashif Minhaj Luxury Perfume Bottle"
                className="w-full h-auto object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)]"
              />
            </div>
          </div>

        </div>

        {/* BOTTOM FEATURE PILLARS: Integrated Seamlessly without Partition Line or Heavy Box Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
          {features.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg bg-transparent hover:bg-white/[0.02] transition-colors duration-300 group cursor-pointer"
              >
                {/* Clean Circular Gold Icon Badge */}
                <div className="w-10 h-10 rounded-full border border-[#C5A059]/60 flex items-center justify-center text-[#C5A059] shrink-0 bg-[#090909] group-hover:bg-[#C5A059] group-hover:text-[#090909] group-hover:scale-105 transition-all duration-300 shadow-[0_0_12px_rgba(201,162,39,0.15)]">
                  <IconComponent size={18} strokeWidth={1.5} />
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="font-serif text-sm font-bold text-[#F4F1EB] group-hover:text-[#C5A059] transition-colors tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#9A9A9A] font-light leading-relaxed">
                    {item.desc}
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
