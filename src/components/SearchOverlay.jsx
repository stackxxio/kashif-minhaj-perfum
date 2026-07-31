import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ShoppingBag, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES } from '../data/perfumesData';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, addToCart, setQuickViewProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isSearchOpen) return null;

  const results = PERFUMES.filter((p) => {
    const q = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex flex-col bg-[#0B0B0B]/95 backdrop-blur-md text-[#FAFAFA]">
        {/* Header Bar */}
        <div className="p-6 max-w-5xl mx-auto w-full flex items-center justify-between border-b border-[#C5A059]/30">
          <span className="font-heading text-xl font-bold tracking-widest text-[#C5A059]">
            FRAGRANCE FINDER
          </span>
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-gray-400 hover:text-[#C5A059] transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="p-8 max-w-3xl mx-auto w-full">
          <div className="relative">
            <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C5A059]" />
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by note (Oud, Rose, Amber) or perfume name..."
              className="w-full pl-14 pr-4 py-5 bg-[#171717] border border-[#C5A059] rounded-sm text-lg text-[#FAFAFA] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
            />
          </div>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto max-w-5xl mx-auto w-full px-6 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((perfume) => (
              <div
                key={perfume.id}
                className="flex items-center gap-4 p-4 bg-[#171717] rounded-sm border border-[#C5A059]/30 hover:border-[#C5A059] transition-colors"
              >
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="w-20 h-24 object-cover rounded-sm border border-[#C5A059]/30"
                />
                <div className="flex-1">
                  <span className="text-[10px] text-[#C5A059] tracking-widest uppercase font-semibold">
                    {perfume.subtitle}
                  </span>
                  <h4 className="font-heading text-xl font-bold text-[#FAFAFA]">
                    {perfume.name}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-1 mb-3">
                    {perfume.description}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setQuickViewProduct(perfume);
                        setIsSearchOpen(false);
                      }}
                      className="px-3 py-1 bg-[#5A1015] text-[#FAFAFA] text-xs font-semibold rounded-sm border border-[#C5A059]"
                    >
                      View Notes
                    </button>
                    <button
                      onClick={() => {
                        addToCart(perfume);
                        setIsSearchOpen(false);
                      }}
                      className="px-3 py-1 bg-[#C5A059] text-[#0B0B0B] text-xs font-semibold rounded-sm"
                    >
                      Add ${perfume.price}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
