import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Sparkles, Crown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const { triggerToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      triggerToast('Please enter a valid email address.');
      return;
    }
    triggerToast('Welcome to the Private Circle of Kashif Minhaj.');
    setEmail('');
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-[#0B0B0B] text-[#FAFAFA] relative overflow-hidden border-b border-[#C5A059]/40">
      {/* Background Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-radial from-[#C5A059]/15 via-[#5A1015]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#171717] border border-[#C5A059] rounded-sm text-xs font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
          <Crown size={14} />
          The Royal Guild
        </div>

        <h2 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-[#FAFAFA] leading-tight">
          Join Our Private Circle
        </h2>

        <p className="font-body text-base text-gray-300 max-w-xl mx-auto font-light leading-relaxed">
          Be the first to receive private invitations to ultra-limited batch releases, bespoke scent trials, and private salon tastings.
        </p>

        {/* Form Input Container */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C5A059]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="w-full pl-12 pr-4 py-4 bg-[#171717] border border-[#C5A059]/40 rounded-sm text-sm text-[#FAFAFA] placeholder-gray-500 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] text-[#0B0B0B] border border-[#FAFAFA] font-bold text-xs tracking-[0.25em] uppercase rounded-sm hover:bg-[#5A1015] hover:text-[#FAFAFA] transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Subscribe
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-[11px] text-gray-500 font-body">
          We respect your privacy. Unsubscribe at any time. Complimentary sample vial voucher sent upon confirmation.
        </p>
      </div>
    </section>
  );
}
