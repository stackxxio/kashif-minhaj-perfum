import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Lock, ArrowRight, Award, Clock, Package, Users, Shield, Sparkles } from 'lucide-react';
import { MAIN_PRODUCT } from '../data/perfumesData';
import { useStore } from '../context/StoreContext';

export default function FeaturedProduct() {
  const featured = MAIN_PRODUCT;
  const { addToCart, setIsCartOpen } = useStore();

  const handleBuyNow = () => {
    addToCart(featured, 1);
    setIsCartOpen(true);
  };

  const specs = [
    { label: "CONCENTRATION", val: "Extrait de Parfum", icon: Award },
    { label: "LONGEVITY", val: "16+ Hours", icon: Clock },
    { label: "VOLUME", val: "100ml e 3.4 fl.oz", icon: Package },
    { label: "GENDER", val: "Unisex", icon: Users },
    { label: "ORIGIN", val: "Made in U.A.E & Grasse", icon: Shield },
    { label: "BEST FOR", val: "Evening & Special Occasions", icon: Sparkles },
  ];

  return (
    <section id="product-details" className="w-full bg-[#0C0807] text-[#FAFAFA] overflow-hidden select-none">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[600px] items-center">
        
        {/* Left 50%: Dark Red Silk & Pedestal Studio Bottle Photo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative min-h-[420px] lg:min-h-[600px] overflow-hidden bg-[#0A0203]"
        >
          <img
            src="/images/kashif_minhaj_silk_pedestal.webp"
            alt="Kashif Minhaj Extrait de Parfum"
            className="w-full h-full object-cover object-center filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
          />
          {/* Seamless dark gradient blend into right column */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0C0807] hidden lg:block" />
        </motion.div>

        {/* Right 50%: Dark Luxury Details Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center bg-[#0C0807] space-y-6"
        >
          {/* Subtitle & Title */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold tracking-[0.3em] text-[#C5A059] uppercase block">
              OUR SIGNATURE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EB] leading-tight">
              Kashif Minhaj Extrait de Parfum
            </h2>
            <p className="text-xs sm:text-sm font-light text-gray-300 max-w-lg pt-1 leading-relaxed">
              A timeless masterpiece that blends tradition with sophistication. Deep, rich and unforgettable.
            </p>

            {/* Gold Decorative Divider Line */}
            <div className="flex items-center gap-2 pt-2">
              <div className="w-8 h-[1px] bg-[#C5A059]/70" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
              <div className="w-8 h-[1px] bg-[#C5A059]/70" />
            </div>
          </div>

          {/* Specifications 2-Column Grid with Dark Gold Icons */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-1">
            {specs.map((item, i) => {
              const IconComponent = item.icon;
              return (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-full border border-[#C5A059]/60 flex items-center justify-center text-[#C5A059] shrink-0 bg-[#14080A] shadow-[0_0_10px_rgba(201,162,39,0.15)] group-hover:border-[#FFF2B2] group-hover:bg-[#C5A059] group-hover:text-[#0C0807] transition-all duration-300">
                    <IconComponent size={17} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#C5A059] tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="text-xs text-gray-200 font-light">
                      {item.val}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => addToCart(featured, 1)}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#5A0F15] hover:bg-[#7A151D] text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm border border-[#C5A059]/40 flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(90,15,21,0.5)] cursor-pointer"
            >
              ADD TO CART
              <Lock size={14} />
            </button>

            <button
              onClick={handleBuyNow}
              className="w-full sm:w-auto px-8 py-3.5 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#0C0807] text-xs font-bold tracking-[0.2em] uppercase rounded-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              BUY NOW
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
