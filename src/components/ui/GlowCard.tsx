'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

const glowColors = {
  cyan: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-cyan-500/30 hover:shadow-[0_0_25px_rgba(0,240,255,0.25)]',
  green: 'shadow-[0_0_15px_rgba(0,255,136,0.15)] border-emerald-500/30 hover:shadow-[0_0_25px_rgba(0,255,136,0.25)]',
  red: 'shadow-[0_0_15px_rgba(255,51,102,0.15)] border-rose-500/30 hover:shadow-[0_0_25px_rgba(255,51,102,0.25)]',
  purple: 'shadow-[0_0_15px_rgba(168,85,247,0.15)] border-purple-500/30 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]',
  gold: 'shadow-[0_0_15px_rgba(250,204,21,0.15)] border-yellow-500/30 hover:shadow-[0_0_25px_rgba(250,204,21,0.25)]',
  none: 'border-[#1a1a2e]',
} as const;

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: keyof typeof glowColors;
  onClick?: () => void;
}

export function GlowCard({
  children,
  className,
  glow = 'none',
  onClick,
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        'rounded-xl border bg-[#14142380] backdrop-blur-md p-4 transition-shadow duration-300',
        glowColors[glow],
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
