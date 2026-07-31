import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Star, Award, ShieldCheck, Clock, Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, setIsCartOpen } = useStore();

  if (!quickViewProduct) return null;

  const handleBuyNow = () => {
    addToCart(quickViewProduct, 1);
    setQuickViewProduct(null);
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#0B0B0B]/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-[#171717] text-[#FAFAFA] rounded-sm border border-[#C5A059] shadow-luxuryDark overflow-hidden my-8"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 bg-[#0B0B0B]/80 text-gray-400 hover:text-[#C5A059] rounded-full border border-[#C5A059]/40"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Image Column */}
            <div className="md:col-span-5 relative bg-[#0B0B0B] p-8 flex items-center justify-center border-r border-[#C5A059]/30">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full max-h-[380px] object-contain rounded-sm border border-[#C5A059]/40 shadow-luxuryDark"
              />
            </div>

            {/* Right Product Details Column */}
            <div className="md:col-span-7 p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">
                    {quickViewProduct.subtitle}
                  </span>
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    <Star size={14} fill="#C5A059" />
                    <span className="text-xs font-bold">{quickViewProduct.rating}</span>
                  </div>
                </div>

                <h3 className="font-heading text-3xl font-bold text-[#FAFAFA]">
                  {quickViewProduct.name}
                </h3>

                <p className="text-xs text-gray-300 font-body leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#C5A059]/20 text-xs">
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-[#C5A059]" />
                    <span>32% Extrait Concentration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-[#C5A059]" />
                    <span>18+ Hours Longevity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe size={14} className="text-[#C5A059]" />
                    <span>UK & Dubai Heritage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#C5A059]" />
                    <span>100% Pure Essential Oil</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-[#C5A059]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block">EXCL. UK PRICE</span>
                  <span className="font-heading text-3xl font-bold text-[#C5A059]">
                    £{quickViewProduct.price} GBP
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, 1);
                      setQuickViewProduct(null);
                    }}
                    className="btn-luxury-burgundy flex-1 sm:flex-none px-6 py-3 text-xs font-bold tracking-widest uppercase rounded-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={14} />
                    Add To Cart
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="btn-luxury-outline flex-1 sm:flex-none px-6 py-3 text-xs font-bold tracking-widest uppercase rounded-sm bg-[#C5A059] text-[#0B0B0B]"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
