'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

const colorStyles = {
  cyan: {
    bar: 'bg-cyan-400',
    glow: 'shadow-[0_0_12px_rgba(0,240,255,0.4)]',
    track: 'bg-cyan-500/10',
  },
  green: {
    bar: 'bg-emerald-400',
    glow: 'shadow-[0_0_12px_rgba(0,255,136,0.4)]',
    track: 'bg-emerald-500/10',
  },
  gold: {
    bar: 'bg-yellow-400',
    glow: 'shadow-[0_0_12px_rgba(250,204,21,0.4)]',
    track: 'bg-yellow-500/10',
  },
  purple: {
    bar: 'bg-purple-400',
    glow: 'shadow-[0_0_12px_rgba(168,85,247,0.4)]',
    track: 'bg-purple-500/10',
  },
} as const;

interface ProgressBarProps {
  value: number;
  color?: keyof typeof colorStyles;
  label?: string;
  showPercent?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  color = 'cyan',
  label,
  showPercent = false,
  className,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const style = colorStyles[color];

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1.5 text-xs">
          {label && <span className="text-gray-400">{label}</span>}
          {showPercent && (
            <span className="text-gray-400 tabular-nums">
              {Math.round(clamped * 100)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'relative h-2 w-full overflow-hidden rounded-full',
          style.track,
        )}
      >
        <motion.div
          className={cn('absolute inset-y-0 left-0 rounded-full', style.bar, style.glow)}
          initial={{ width: 0 }}
          animate={{ width: `${clamped * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
        />
      </div>
    </div>
  );
}
