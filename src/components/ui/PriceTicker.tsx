'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { cn } from '@/lib/cn';

interface PriceTickerProps {
  price: number;
  previousPrice: number;
  symbol?: string;
  className?: string;
  decimals?: number;
}

function formatPrice(n: number, decimals: number): string {
  const fixed = n.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined ? `${withCommas}.${decPart}` : withCommas;
}

export function PriceTicker({
  price,
  previousPrice,
  symbol,
  className,
  decimals = 2,
}: PriceTickerProps) {
  const [flashColor, setFlashColor] = useState<'green' | 'red' | null>(null);
  const motionValue = useMotionValue(previousPrice);
  const displayedRef = useRef<HTMLSpanElement>(null);
  const prevPriceRef = useRef(previousPrice);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const displayed = useTransform(motionValue, (v) => formatPrice(v, decimals));

  // Animate price number
  useEffect(() => {
    const controls = animate(motionValue, price, {
      duration: 0.5,
      ease: 'easeOut' as const,
    });
    return controls.stop;
  }, [price, motionValue]);

  // Subscribe to displayed changes
  useEffect(() => {
    const unsubscribe = displayed.on('change', (v) => {
      if (displayedRef.current) {
        displayedRef.current.textContent = `$${v}`;
      }
    });
    return unsubscribe;
  }, [displayed]);

  // Flash effect on price change
  useEffect(() => {
    if (price === prevPriceRef.current) return;

    const direction = price > prevPriceRef.current ? 'green' : 'red';
    setFlashColor(direction);
    prevPriceRef.current = price;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setFlashColor(null);
    }, 600);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [price]);

  const isUp = price >= previousPrice;
  const change = price - previousPrice;
  const changePct = previousPrice !== 0 ? (change / previousPrice) * 100 : 0;

  return (
    <div
      className={cn(
        'relative inline-flex items-center gap-2 overflow-hidden rounded-lg px-3 py-1.5 font-mono transition-colors duration-600',
        flashColor === 'green' && 'bg-green-500/15',
        flashColor === 'red' && 'bg-red-500/15',
        !flashColor && 'bg-transparent',
        className,
      )}
    >
      {/* Symbol label */}
      {symbol && (
        <span className="text-xs font-semibold text-gray-400">{symbol}</span>
      )}

      {/* Animated price */}
      <motion.span
        ref={displayedRef}
        className={cn(
          'tabular-nums text-sm font-semibold transition-colors duration-300',
          isUp ? 'text-green-400' : 'text-red-400',
        )}
      >
        ${formatPrice(price, decimals)}
      </motion.span>

      {/* Arrow + change */}
      <span
        className={cn(
          'flex items-center gap-0.5 text-xs tabular-nums',
          isUp ? 'text-green-400' : 'text-red-400',
        )}
      >
        <span className="text-[10px]">{isUp ? '\u25B2' : '\u25BC'}</span>
        <span>
          {changePct >= 0 ? '+' : ''}
          {changePct.toFixed(2)}%
        </span>
      </span>
    </div>
  );
}
