import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartSubtotal, triggerToast } = useStore();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 200;
  const progressPercentage = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    triggerToast('Redirecting to secure UK royal checkout portal...');
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-[#0B0B0B]/85 backdrop-blur-md"
        />

        {/* Slide-over Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 w-full justify-end"
        >
          <div className="w-full sm:w-screen max-w-md bg-[#0B0B0B] text-[#FAFAFA] border-l border-[#C5A059]/40 shadow-luxuryDark flex flex-col justify-between h-full">
            {/* Drawer Header */}
            <div className="p-5 sm:p-6 border-b border-[#C5A059]/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} className="text-[#C5A059]" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-[#FAFAFA]">
                  YOUR LUXURY CART
                </h2>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-gray-400 hover:text-[#C5A059] transition-colors rounded-full bg-[#171717]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-5 sm:px-6 py-3 bg-[#171717] border-b border-[#C5A059]/20 flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-body">
                <span className="text-gray-300">
                  {cartSubtotal >= freeShippingThreshold
                    ? '✨ You unlocked Complimentary Next-Day UK Express Shipping!'
                    : `Add £${freeShippingThreshold - cartSubtotal} more for Free Next-Day UK Shipping`}
                </span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#5A1015] to-[#C5A059] h-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <ShoppingBag size={48} className="mx-auto text-gray-600" />
                  <p className="font-heading text-xl text-gray-400">Your cart is empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-luxury-outline px-6 py-2.5 text-xs font-bold uppercase"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3 bg-[#171717] rounded-sm border border-[#C5A059]/20 relative group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover rounded-sm border border-[#C5A059]/30"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-[#C5A059] uppercase tracking-widest block font-bold">
                          {product.subtitle}
                        </span>
                        <h4 className="font-heading text-lg font-bold text-[#FAFAFA] leading-tight">
                          {product.name}
                        </h4>
                        <span className="font-heading text-base text-[#C5A059] font-bold block mt-1">
                          £{product.price} GBP
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-[#C5A059]/40 rounded-sm bg-[#0B0B0B]">
                          <button
                            onClick={() => updateQuantity(product.id, -1)}
                            className="p-1 text-gray-400 hover:text-[#C5A059]"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 text-xs font-bold">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, 1)}
                            className="p-1 text-gray-400 hover:text-[#C5A059]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-gray-500 hover:text-[#5A1015] p-1"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Subtotal & Checkout (iPhone Safe Area Padding) */}
            {cart.length > 0 && (
              <div className="p-5 sm:p-6 pb-9 sm:pb-8 border-t border-[#C5A059]/30 bg-[#171717] space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 uppercase tracking-widest">SUBTOTAL</span>
                  <span className="font-heading text-2xl font-bold text-[#C5A059]">
                    £{cartSubtotal} GBP
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                  <ShieldCheck size={14} className="text-[#C5A059]" />
                  <span>Includes Next-Day Royal Mail Tracked & Signature Gift Box.</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full btn-luxury-burgundy py-4 text-xs font-bold tracking-[0.2em] uppercase rounded-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(90,16,21,0.6)] cursor-pointer"
                >
                  Proceed To Secure Checkout
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
