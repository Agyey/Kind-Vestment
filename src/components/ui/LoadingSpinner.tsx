'use client';

import { cn } from '@/lib/cn';

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
} as const;

interface LoadingSpinnerProps {
  size?: keyof typeof sizeMap;
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        'animate-spin rounded-full border-cyan-400 border-t-transparent',
        'shadow-[0_0_10px_rgba(0,240,255,0.3)]',
        sizeMap[size],
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
