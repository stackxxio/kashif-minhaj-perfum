import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Lord Edward Harrington",
      role: "Fragrance Collector • London, UK",
      avatarInitial: "L",
      rating: 5,
      comment: "An olfactory masterpiece. Kashif Minhaj captures the soul of Arabian perfumery with unmatched sophistication."
    },
    {
      id: 2,
      name: "Sophia Al-Mansoor",
      role: "Luxury Lifestyle Editor • Dubai, UAE",
      avatarInitial: "S",
      rating: 5,
      comment: "Truly a scent that tells a story of heritage and luxury. Long-lasting, refined, and absolutely unforgettable."
    },
    {
      id: 3,
      name: "Marcus Vance",
      role: "Verified Purchaser • New York, USA",
      avatarInitial: "M",
      rating: 5,
      comment: "Exquisite craftsmanship in every drop. A signature scent worth every moment."
    },
    {
      id: 4,
      name: "Baroness Camille de Valois",
      role: "Haute Perfumery Critic • Paris, France",
      avatarInitial: "C",
      rating: 5,
      comment: "An extraordinary interplay of Omani frankincense and velvet Taif rose. Pure opulence."
    }
  ];

  // Auto carousel slide every 6 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, testimonials.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="py-28 sm:py-36 px-4 sm:px-8 bg-[#090909] text-[#FAFAFA] relative overflow-hidden border-b border-[#C5A059]/20 select-none transform-gpu"
    >
      {/* Ambient Lighting Spotlights & Subtle Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#090909]/40 to-[#090909] pointer-events-none z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-radial from-[#5A1015]/20 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Floating Gold Particles Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 z-10">
        <div className="absolute top-14 left-1/4 w-1 h-1 bg-[#C5A059] rounded-full blur-[0.5px] animate-ping" />
        <div className="absolute bottom-20 right-1/3 w-1.5 h-1.5 bg-[#FFF2B2] rounded-full blur-[1px] animate-pulse" />
      </div>

      <div className="max-w-[1480px] mx-auto relative z-20 space-y-16">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3 max-w-2xl mx-auto"
        >
          {/* Subtitle Badge */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-[1px] bg-[#C5A059]/60" />
            <span className="text-[11px] font-bold tracking-[0.35em] text-[#C5A059] uppercase">
              ⚜ PATRONS & CONNOISSEURS ⚜
            </span>
            <div className="w-6 h-[1px] bg-[#C5A059]/60" />
          </div>

          {/* Main Headline */}
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAFAFA] tracking-tight">
            Words From <span className="text-[#C5A059]">Discerning Collectors</span>
          </h2>

          {/* Paragraph */}
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
            Read authentic reviews from fragrance enthusiasts across Dubai, London, New York, and Paris.
          </p>

          {/* Gold Ornament Line */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-12 h-[1px] bg-[#C5A059]/70" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
            <div className="w-12 h-[1px] bg-[#C5A059]/70" />
          </div>
        </motion.div>

        {/* Testimonial Cards Carousel Container */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative px-2 sm:px-12"
        >
          {/* Navigation Arrows (Left & Right Buttons) */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/20 bg-[#090909]/90 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-[#C5A059] hover:border-[#C5A059] transition-all duration-300 shadow-lg cursor-pointer group"
            title="Previous Review"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/20 bg-[#090909]/90 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-[#C5A059] hover:border-[#C5A059] transition-all duration-300 shadow-lg cursor-pointer group"
            title="Next Review"
          >
            <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* 3 Active Display Cards Grid with Clean Square Edges (rounded-sm) and Subtle Borders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
            {[0, 1, 2].map((offset) => {
              const itemIdx = (activeIndex + offset) % testimonials.length;
              const item = testimonials[itemIdx];
              const isCenter = offset === 1;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: offset * 0.1 }}
                  className={`relative rounded-sm border p-7 sm:p-8 flex flex-col justify-between backdrop-blur-md transition-all duration-500 group cursor-pointer overflow-hidden ${
                    isCenter
                      ? 'bg-[#100709]/95 border-[#C5A059]/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-20'
                      : 'bg-[#0D0607]/80 border-white/10 hover:border-[#C5A059]/40 hover:-translate-y-1.5 shadow-xl z-10'
                  }`}
                >
                  <div>
                    {/* Top Row: Quote Icon + 5 Gold Stars */}
                    <div className="flex items-center justify-between mb-6">
                      {/* Subdued Gold Quote Icon */}
                      <Quote size={26} className="text-[#C5A059]/70 group-hover:rotate-6 transition-transform duration-300" strokeWidth={1.5} />

                      {/* 5-Star Rating */}
                      <div className="flex items-center gap-1 text-[#C5A059]">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={15}
                            fill="#C5A059"
                            className="opacity-90 group-hover:opacity-100 transition-opacity"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Testimonial Quote Comment */}
                    <p className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-relaxed italic mb-6 min-h-[72px]">
                      "{item.comment}"
                    </p>
                  </div>

                  {/* Author Profile Footer */}
                  <div className="pt-4 border-t border-white/10 flex items-center gap-4">
                    {/* Square Avatar Initial Frame (rounded-sm) */}
                    <div className="w-10 h-10 rounded-sm border border-[#C5A059]/60 flex items-center justify-center font-serif text-sm font-bold text-[#C5A059] bg-[#140608] shrink-0 group-hover:border-[#C5A059] transition-colors">
                      {item.avatarInitial}
                    </div>

                    {/* Author Name & Location */}
                    <div className="flex flex-col">
                      <h3 className="font-serif text-base font-bold text-gray-100 group-hover:text-[#C5A059] transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-[11px] font-sans text-gray-400 font-light">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-10">
            {testimonials.map((_, i) => {
              const isActive = i === activeIndex;

              return (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'w-6 h-1.5 bg-[#C5A059] rounded-full'
                      : 'w-1.5 h-1.5 bg-gray-600 hover:bg-gray-400 rounded-full'
                  }`}
                  title={`Go to slide ${i + 1}`}
                />
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
