'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/cn';
import { isForexPair } from '@/data/forex';

interface OrderBookProps {
  symbol: string;
  currentPrice: number;
  className?: string;
}

interface OrderLevel {
  price: number;
  size: number;
  cumulative: number;
}

function generateLevels(
  basePrice: number,
  side: 'bid' | 'ask',
  count: number,
  spreadPercent: number,
): OrderLevel[] {
  const levels: OrderLevel[] = [];
  const halfSpread = (basePrice * spreadPercent) / 2;
  const startPrice = side === 'bid' ? basePrice - halfSpread : basePrice + halfSpread;
  const step = basePrice * (spreadPercent * 0.4);

  let cumulative = 0;
  for (let i = 0; i < count; i++) {
    const price =
      side === 'bid' ? startPrice - step * i : startPrice + step * i;
    // Volume increases further from price (more resting orders)
    const size = Math.round(50 + Math.random() * 400 + i * 30);
    cumulative += size;
    levels.push({ price, size, cumulative });
  }

  return levels;
}

function formatPrice(price: number, isForex: boolean): string {
  if (isForex) return price.toFixed(5);
  if (price >= 1000) return price.toFixed(2);
  if (price >= 1) return price.toFixed(2);
  return price.toFixed(4);
}

export function OrderBook({ symbol, currentPrice, className }: OrderBookProps) {
  const forex = isForexPair(symbol);
  const spreadPercent = forex ? 0.0003 : 0.0015;

  const { bids, asks, maxCumulative } = useMemo(() => {
    const b = generateLevels(currentPrice, 'bid', 10, spreadPercent);
    const a = generateLevels(currentPrice, 'ask', 10, spreadPercent);
    const max = Math.max(
      b[b.length - 1]?.cumulative ?? 0,
      a[a.length - 1]?.cumulative ?? 0,
    );
    return { bids: b, asks: a, maxCumulative: max };
    // Regenerate every ~2 seconds via price changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPrice, symbol]);

  const spread = asks[0] && bids[0] ? asks[0].price - bids[0].price : 0;

  return (
    <div
      className={cn(
        'rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] p-3 font-mono text-xs',
        className,
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
          Order Book
        </span>
        <span className="text-[10px] text-gray-600">
          Spread: {formatPrice(spread, forex)}
        </span>
      </div>

      {/* Header */}
      <div className="mb-1 grid grid-cols-3 gap-1 text-[10px] text-gray-600">
        <span>Size</span>
        <span className="text-center">Price</span>
        <span className="text-right">Size</span>
      </div>

      {/* Asks (reversed so lowest ask is at bottom, near spread) */}
      <div className="space-y-px">
        {[...asks].reverse().map((level, i) => (
          <div key={`ask-${i}`} className="relative grid grid-cols-3 gap-1 py-px">
            <div
              className="absolute right-0 top-0 h-full bg-red-500/10"
              style={{
                width: `${(level.cumulative / maxCumulative) * 50}%`,
              }}
            />
            <span className="relative z-10 text-gray-500">{level.size}</span>
            <span className="relative z-10 text-center text-red-400">
              {formatPrice(level.price, forex)}
            </span>
            <span className="relative z-10 text-right text-gray-600">
              {level.cumulative}
            </span>
          </div>
        ))}
      </div>

      {/* Current price */}
      <div className="my-1 border-y border-cyan-500/20 py-1 text-center text-sm font-bold text-cyan-400">
        {formatPrice(currentPrice, forex)}
      </div>

      {/* Bids */}
      <div className="space-y-px">
        {bids.map((level, i) => (
          <div key={`bid-${i}`} className="relative grid grid-cols-3 gap-1 py-px">
            <div
              className="absolute left-0 top-0 h-full bg-green-500/10"
              style={{
                width: `${(level.cumulative / maxCumulative) * 50}%`,
              }}
            />
            <span className="relative z-10 text-gray-600">
              {level.cumulative}
            </span>
            <span className="relative z-10 text-center text-green-400">
              {formatPrice(level.price, forex)}
            </span>
            <span className="relative z-10 text-right text-gray-500">
              {level.size}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
