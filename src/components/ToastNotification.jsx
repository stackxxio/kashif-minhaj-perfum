import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastNotification() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#5A1015] text-[#FAFAFA] border border-[#C5A059] px-6 py-4 rounded-sm shadow-goldGlow flex items-center gap-3 max-w-sm"
      >
        <div className="p-2 bg-[#C5A059] text-[#0B0B0B] rounded-full">
          <Sparkles size={16} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[#C5A059] tracking-widest uppercase">
            ROYAL CONCIERGE
          </span>
          <p className="text-xs font-semibold font-body leading-tight">
            {toastMessage}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
