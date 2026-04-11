'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface XPToastProps {
  amount: number;
  reason: string;
}

export function XPToast({ amount, reason }: XPToastProps) {
  if (amount <= 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={`${reason}-${Date.now()}`}
        className="pointer-events-none fixed right-6 top-6 z-50 flex flex-col items-end gap-0.5"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -30 }}
        transition={{ duration: 1.5, ease: 'easeOut' as const }}
      >
        <span className="text-lg font-bold text-amber-400 drop-shadow-[0_0_6px_rgba(245,166,35,0.5)]">
          +{amount} XP
        </span>
        <span className="text-xs text-amber-300/70">{reason}</span>
      </motion.div>
    </AnimatePresence>
  );
}
