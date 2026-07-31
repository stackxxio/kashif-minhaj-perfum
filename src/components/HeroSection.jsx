import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Droplet, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 300;

export default function HeroSection({ scrollToSection }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const activePhaseRef = useRef(0);

  const [activePhase, setActivePhase] = useState(0);
  const [, setDisplayedFrame] = useState(1);

  // Preload 300 WebP frames into memory & decode
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/herosection/ezgif-frame-${frameNum}.webp`;

      img.onload = () => {
        loadedCount++;
        if (img.decode) {
          img.decode().catch(() => {});
        }
        if (loadedCount === 1) {
          drawCanvasFrame(0, loadedImages);
        }
      };

      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;
  }, []);

  // High DPI 60 FPS Canvas Draw Function with Mobile Responsiveness
  const drawCanvasFrame = (frameIndex, images = imagesRef.current) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndex)));
    const img = images[idx] || images[0];
    if (!img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;

    const isMobile = displayWidth < 768;
    let scale;
    let x;
    let y;

    if (isMobile) {
      const widthScale = displayWidth / imgWidth;
      const heightScale = displayHeight / imgHeight;

      scale = Math.max(widthScale * 1.18, heightScale * 0.72);
      
      x = (displayWidth - imgWidth * scale) / 2 + (displayWidth < 480 ? 12 : 0);
      y = (displayHeight - imgHeight * scale) / 2 + (displayWidth < 480 ? 25 : 0);
    } else {
      scale = Math.max(displayWidth / imgWidth, displayHeight / imgHeight);
      x = (displayWidth - imgWidth * scale) / 2;
      y = (displayHeight - imgHeight * scale) / 2;
    }

    ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
    ctx.restore();
  };

  // Continuous 60 FPS Butter Smooth Render Loop
  useEffect(() => {
    let animId;

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.005) {
        currentFrameRef.current += diff * 0.12; // Butter smooth LERP easing
        drawCanvasFrame(currentFrameRef.current);
      } else {
        currentFrameRef.current = targetFrameRef.current;
        drawCanvasFrame(currentFrameRef.current);
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Handle Resize & Orientation Change
  useEffect(() => {
    const handleResize = () => {
      drawCanvasFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // GSAP ScrollTrigger Frame Sequence Synchronization
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: 'top top',
        end: '+=4200',
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress;
          targetFrameRef.current = p * (TOTAL_FRAMES - 1);

          const newPhase = p < 0.35 ? 0 : p < 0.7 ? 1 : 2;
          if (newPhase !== activePhaseRef.current) {
            activePhaseRef.current = newPhase;
            setActivePhase(newPhase);
          }

          const frameVal = Math.min(300, Math.floor(p * 299) + 1);
          setDisplayedFrame(frameVal);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSectionScroll = (targetId) => {
    if (typeof scrollToSection === 'function') {
      scrollToSection(targetId);
    } else {
      const targetMap = { story: 'heritage', showcase: 'collection', notes: 'notes' };
      const id = targetMap[targetId] || targetId;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-[#060406] text-[#F3ECE1]"
    >
      {/* 300 WebP Frame Sequence HTML5 Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full object-cover z-0 will-change-transform"
      />

      {/* Dark Luxury Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#060406] via-transparent to-[rgba(6,4,6,0.6)] opacity-85" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-radial from-transparent via-transparent to-[rgba(6,4,6,0.85)]" />



      {/* Overlaid Cinematic Storytelling Content Container */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-12 pt-20 sm:pt-28 pb-8 sm:pb-12">
        
        {/* Dynamic Overlaid Narrative Text */}
        <div className="my-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {activePhase === 0 && (
              <motion.div
                key="phase-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col space-y-4 sm:space-y-5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#5A1015]/40 border border-[#C5A059]/40 rounded-full text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#C5A059] uppercase backdrop-blur-md w-fit">
                  <Sparkles size={12} className="text-[#C5A059] animate-pulse" />
                  <span>The Sovereign Perfume</span>
                </div>

                <h1 className="font-serif-luxury text-4xl sm:text-7xl lg:text-8xl xl:text-[92px] font-normal leading-[1.04] tracking-tight text-[#F8F4ED]">
                  A Scent <br />
                  <span className="font-handwriting text-gold-shimmer font-normal text-5xl sm:text-8xl lg:text-[110px] xl:text-[125px] leading-none inline-block my-1 drop-shadow-[0_4px_25px_rgba(197,160,89,0.35)]">
                    Beyond
                  </span> <br />
                  Luxury.
                </h1>

                <p className="text-xs sm:text-lg lg:text-xl font-light leading-relaxed text-[#F3ECE1]/90 max-w-xl">
                  Born from French mastery & rare 25-year Cambodian Oud. The single signature creation of <strong className="text-[#E6C687] font-semibold text-gold-solid">Kashif Minhaj</strong>.
                </p>

                {/* Instant CTA Buttons on Initial Screen */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                  <button
                    onClick={() => handleSectionScroll('showcase')}
                    data-cursor-text="DISCOVER"
                    className="group relative flex items-center space-x-2.5 sm:space-x-3 rounded-full bg-gradient-to-r from-[#C5A059] via-[#E6C687] to-[#C5A059] px-6 sm:px-8 py-3 sm:py-3.5 text-[10.5px] sm:text-xs font-semibold tracking-[0.22em] text-[#080507] uppercase shadow-[0_0_30px_rgba(197,160,89,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(197,160,89,0.6)] cursor-pointer"
                  >
                    <span>Discover Collection</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => handleSectionScroll('notes')}
                    data-cursor-text="NOTES"
                    className="flex items-center space-x-2.5 sm:space-x-3 rounded-full border border-[rgba(197,160,89,0.35)] bg-[rgba(20,14,16,0.7)] px-5 sm:px-7 py-3 sm:py-3.5 text-[10.5px] sm:text-xs font-medium tracking-[0.2em] text-[#F3ECE1] uppercase backdrop-blur-md transition-all hover:border-[#C5A059] hover:bg-[#3B0A12]/80 hover:text-[#E6C687] cursor-pointer"
                  >
                    <Droplet className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C5A059]" />
                    <span>Explore Notes</span>
                  </button>
                </div>
              </motion.div>
            )}

            {activePhase === 1 && (
              <motion.div
                key="phase-1"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col space-y-3 sm:space-y-4"
              >
                <span className="text-[11px] sm:text-sm tracking-[0.4em] text-[#C5A059] uppercase font-bold flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-[1px] bg-[#C5A059]" />
                  Artisanal Formulation
                </span>
                <h2 className="font-serif-luxury text-3.5xl sm:text-6xl lg:text-7xl xl:text-[85px] font-normal text-[#F8F4ED] leading-[1.06]">
                  32% Pure Extrait <br />
                  <span className="font-handwriting text-gold-shimmer font-normal text-4.5xl sm:text-7xl lg:text-[100px] xl:text-[115px] leading-none inline-block my-1 drop-shadow-[0_4px_25px_rgba(197,160,89,0.35)]">
                    & Damask Rose
                  </span>
                </h2>
                <p className="mt-2 text-xs sm:text-lg lg:text-xl font-light leading-relaxed text-[#F3ECE1]/90 max-w-xl">
                  Hand-distilled Taif rose petals, Kashmiri saffron, and royal crimson amber wrapped in heavy deep burgundy French crystal glass.
                </p>
              </motion.div>
            )}

            {activePhase === 2 && (
              <motion.div
                key="phase-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col space-y-4 sm:space-y-6"
              >
                <span className="text-[11px] sm:text-sm tracking-[0.4em] text-[#C5A059] uppercase font-bold flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-[1px] bg-[#C5A059]" />
                  The Sovereign Fragrance
                </span>
                <h2 className="font-serif-luxury text-3.5xl sm:text-6xl lg:text-7xl xl:text-[85px] font-normal text-[#F8F4ED] leading-[1.06]">
                  The Flagship <br />
                  <span className="font-handwriting text-gold-shimmer font-normal text-4.5xl sm:text-7xl lg:text-[100px] xl:text-[115px] leading-none inline-block my-1 drop-shadow-[0_4px_25px_rgba(197,160,89,0.35)]">
                    Collector's Edition
                  </span>
                </h2>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    onClick={() => handleSectionScroll('showcase')}
                    data-cursor-text="DISCOVER"
                    className="group relative flex items-center space-x-2.5 sm:space-x-3 rounded-full bg-gradient-to-r from-[#C5A059] via-[#E6C687] to-[#C5A059] px-6 sm:px-8 py-3 sm:py-4 text-[10.5px] sm:text-xs font-semibold tracking-[0.22em] text-[#080507] uppercase shadow-[0_0_30px_rgba(197,160,89,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(197,160,89,0.6)] cursor-pointer"
                  >
                    <span>Discover Collection</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => handleSectionScroll('notes')}
                    data-cursor-text="NOTES"
                    className="flex items-center space-x-2.5 sm:space-x-3 rounded-full border border-[rgba(197,160,89,0.35)] bg-[rgba(20,14,16,0.7)] px-5 sm:px-7 py-3 sm:py-4 text-[10.5px] sm:text-xs font-medium tracking-[0.2em] text-[#F3ECE1] uppercase backdrop-blur-md transition-all hover:border-[#C5A059] hover:bg-[#3B0A12]/80 hover:text-[#E6C687] cursor-pointer"
                  >
                    <Droplet className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C5A059]" />
                    <span>Explore Notes</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Bar: Luxury Floating Action */}
        <div className="flex flex-wrap items-center justify-end gap-4 pt-4 sm:pt-6">
          <button
            onClick={() => handleSectionScroll('story')}
            className="ml-auto flex items-center space-x-2.5 sm:space-x-3 rounded-full border border-[#C5A059]/45 bg-gradient-to-r from-[rgba(59,10,18,0.85)] via-[rgba(30,12,18,0.9)] to-[rgba(20,14,16,0.95)] px-5 sm:px-6 py-2 sm:py-2.5 text-[9.5px] sm:text-[10px] font-semibold tracking-widest text-[#E6C687] uppercase shadow-[0_0_25px_rgba(197,160,89,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-[#C5A059] hover:bg-[#3B0A12] hover:scale-105 cursor-pointer"
          >
            <span>SCROLL DOWN TO ANIMATE</span>
            <span className="animate-bounce font-bold">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
