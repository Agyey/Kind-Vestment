'use client';

import { cn } from '@/lib/cn';

const variantStyles = {
  // Difficulty
  easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_8px_rgba(0,255,136,0.1)]',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_8px_rgba(245,158,11,0.1)]',
  hard: 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-[0_0_8px_rgba(255,51,102,0.1)]',
  // Rarity
  common: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
  uncommon: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_8px_rgba(16,185,129,0.1)]',
  rare: 'bg-blue-500/10 text-blue-400 border-blue-500/30 shadow-[0_0_8px_rgba(59,130,246,0.15)]',
  epic: 'bg-purple-500/10 text-purple-400 border-purple-500/30 shadow-[0_0_8px_rgba(168,85,247,0.15)]',
  legendary: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30 shadow-[0_0_10px_rgba(250,204,21,0.2)]',
  // Status
  profit: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_8px_rgba(0,255,136,0.1)]',
  loss: 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-[0_0_8px_rgba(255,51,102,0.1)]',
} as const;

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
} as const;

interface CyberpunkBadgeProps {
  label: string;
  variant: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
}

export function CyberpunkBadge({
  label,
  variant,
  size = 'md',
}: CyberpunkBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border font-semibold uppercase tracking-wider',
        variantStyles[variant],
        sizeStyles[size],
      )}
    >
      {label}
    </span>
  );
}
