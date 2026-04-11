'use client';

import { LoadingSpinner } from './LoadingSpinner';
import { cn } from '@/lib/cn';

interface PageLoaderProps {
  message?: string;
  className?: string;
}

export function PageLoader({
  message = 'Loading...',
  className,
}: PageLoaderProps) {
  return (
    <div
      className={cn(
        'flex min-h-[60vh] flex-col items-center justify-center gap-4',
        className,
      )}
    >
      <LoadingSpinner size="lg" />
      <p className="text-sm text-gray-500 animate-pulse">{message}</p>
    </div>
  );
}
