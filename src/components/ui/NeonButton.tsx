'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

const variants = {
  primary: [
    'bg-cyan-500/10 text-cyan-400 border-cyan-500/40',
    'hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]',
  ].join(' '),
  success: [
    'bg-emerald-500/10 text-emerald-400 border-emerald-500/40',
    'hover:bg-emerald-500/20 hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]',
  ].join(' '),
  danger: [
    'bg-rose-500/10 text-rose-400 border-rose-500/40',
    'hover:bg-rose-500/20 hover:shadow-[0_0_20px_rgba(255,51,102,0.3)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-gray-400 border-gray-700',
    'hover:bg-white/5 hover:text-gray-200',
  ].join(' '),
} as const;

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
} as const;

interface NeonButtonProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function NeonButton({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className,
  type = 'button',
}: NeonButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50',
        variants[variant],
        sizes[size],
        disabled && 'opacity-40 cursor-not-allowed',
        className,
      )}
    >
      {children}
    </motion.button>
  );
}
