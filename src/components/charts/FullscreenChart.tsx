'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CandlestickChart } from './CandlestickChart';
import { cn } from '@/lib/cn';
import type { OHLCVBar } from '@/types';

interface FullscreenChartProps {
  data: OHLCVBar[];
  symbol: string;
  price?: number;
  className?: string;
}

export function FullscreenChart({
  data,
  symbol,
  price,
  className,
}: FullscreenChartProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const openFullscreen = useCallback(() => setIsFullscreen(true), []);
  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);

  // Escape key to exit
  useEffect(() => {
    if (!isFullscreen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  // Prevent body scroll when fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  return (
    <>
      {/* Inline chart with expand button */}
      <div className={cn('relative', className)}>
        <CandlestickChart data={data} />
        <button
          onClick={openFullscreen}
          className="absolute right-2 top-2 z-10 rounded-lg border border-[#1a1a2e] bg-[#0d0d1a]/80 p-1.5 text-gray-400 backdrop-blur-sm transition-colors hover:border-cyan-500/30 hover:text-cyan-400"
          title="Fullscreen"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Fullscreen overlay */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-[#0a0a0f]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-[#1a1a2e] px-4 py-2">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm font-semibold text-white">
                  {symbol}
                </span>
                {price !== undefined && (
                  <span className="font-mono text-sm text-cyan-400">
                    ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                )}
              </div>
              <button
                onClick={closeFullscreen}
                className="rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] p-1.5 text-gray-400 transition-colors hover:border-red-500/30 hover:text-red-400"
                title="Exit fullscreen (Esc)"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Chart fills remaining space */}
            <div className="flex-1 p-2">
              <CandlestickChart data={data} height={window.innerHeight - 60} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
