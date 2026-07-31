import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/perfumesData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="py-20 px-4 sm:px-6 md:px-12 bg-[#080607] text-[#FAFAFA] relative overflow-hidden border-b border-[#C5A059]/15"
    >
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Minimal Section Header */}
        <div className="text-center space-y-3 mb-12">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] text-[#C5A059] uppercase">
            ESSENTIAL INQUIRIES
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F8F4ED]">
            Frequently Asked <span className="italic font-serif text-[#C5A059] font-normal">Questions</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#C5A059]/40 mx-auto mt-3" />
        </div>

        {/* Ultra-Minimal Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const qText = faq.question || faq.q;
            const aText = faq.answer || faq.a;

            return (
              <div
                key={idx}
                className={`rounded-lg border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#110B0D] border-[#C5A059]/50 shadow-[0_4px_20px_rgba(0,0,0,0.6)]'
                    : 'bg-[#0E090A]/80 border-white/10 hover:border-[#C5A059]/30 hover:bg-[#120B0D]'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 group cursor-pointer focus:outline-none"
                >
                  <span className={`font-heading text-base sm:text-lg font-semibold transition-colors duration-300 ${
                    isOpen ? 'text-[#C5A059]' : 'text-[#F8F4ED] group-hover:text-[#E6C687]'
                  }`}>
                    {qText}
                  </span>

                  <div className={`p-1.5 rounded-full shrink-0 transition-all duration-300 ${
                    isOpen 
                      ? 'bg-[#C5A059] text-[#080607] rotate-180' 
                      : 'bg-white/5 text-[#C5A059] border border-[#C5A059]/20 group-hover:border-[#C5A059]/60'
                  }`}>
                    {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#C5A059]/10">
                        <p className="font-body text-xs sm:text-sm text-[#C5BBAE] font-light leading-relaxed pt-2">
                          {aText}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
