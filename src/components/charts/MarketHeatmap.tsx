'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/cn';

interface HeatmapItem {
  symbol: string;
  name: string;
  marketCap: number;
  changePercent: number;
}

interface MarketHeatmapProps {
  data: HeatmapItem[];
  onSymbolClick?: (symbol: string) => void;
  className?: string;
}

function getHeatColor(changePercent: number): string {
  const clamped = Math.max(-10, Math.min(10, changePercent));
  const intensity = Math.abs(clamped) / 10;

  if (clamped > 0) {
    // Green: more intense = more saturated
    const r = Math.round(10 + (1 - intensity) * 20);
    const g = Math.round(60 + intensity * 180);
    const b = Math.round(20 + (1 - intensity) * 20);
    return `rgb(${r}, ${g}, ${b})`;
  } else if (clamped < 0) {
    // Red: more intense = more saturated
    const r = Math.round(60 + intensity * 180);
    const g = Math.round(10 + (1 - intensity) * 20);
    const b = Math.round(20 + (1 - intensity) * 10);
    return `rgb(${r}, ${g}, ${b})`;
  }
  return '#1a1a2e';
}

function getTextColor(changePercent: number): string {
  const intensity = Math.min(Math.abs(changePercent) / 10, 1);
  return intensity > 0.3 ? '#ffffff' : '#d1d5db';
}

/**
 * Squarified treemap layout algorithm.
 * Returns items with x, y, w, h in [0, containerW] x [0, containerH].
 */
function squarify(
  items: { symbol: string; weight: number; originalIndex: number }[],
  containerW: number,
  containerH: number,
): { symbol: string; x: number; y: number; w: number; h: number; originalIndex: number }[] {
  if (items.length === 0) return [];

  const totalWeight = items.reduce((s, it) => s + it.weight, 0);
  if (totalWeight <= 0) return [];

  const result: { symbol: string; x: number; y: number; w: number; h: number; originalIndex: number }[] = [];

  function layoutRow(
    row: typeof items,
    rowWeight: number,
    x: number,
    y: number,
    w: number,
    h: number,
    totalRemainingWeight: number,
  ) {
    const isHorizontal = w >= h;
    const rowSize = (rowWeight / totalRemainingWeight) * (isHorizontal ? w : h);

    let offset = 0;
    for (const item of row) {
      const itemFraction = item.weight / rowWeight;
      const itemSize = itemFraction * (isHorizontal ? h : w);

      if (isHorizontal) {
        result.push({
          symbol: item.symbol,
          x: x,
          y: y + offset,
          w: rowSize,
          h: itemSize,
          originalIndex: item.originalIndex,
        });
      } else {
        result.push({
          symbol: item.symbol,
          x: x + offset,
          y: y,
          w: itemSize,
          h: rowSize,
          originalIndex: item.originalIndex,
        });
      }
      offset += itemSize;
    }

    // Return remaining rectangle
    if (isHorizontal) {
      return { x: x + rowSize, y, w: w - rowSize, h };
    }
    return { x, y: y + rowSize, w, h: h - rowSize };
  }

  function worstRatio(row: typeof items, rowWeight: number, sideLength: number): number {
    if (sideLength <= 0) return Infinity;
    let worst = 0;
    for (const item of row) {
      const area = (item.weight / totalWeight) * containerW * containerH;
      const rowArea = (rowWeight / totalWeight) * containerW * containerH;
      const rowSideLen = rowArea / sideLength;
      const itemSide = area / rowSideLen;
      const ratio = Math.max(rowSideLen / itemSide, itemSide / rowSideLen);
      if (ratio > worst) worst = ratio;
    }
    return worst;
  }

  let rect = { x: 0, y: 0, w: containerW, h: containerH };
  let remaining = [...items];
  let remainingWeight = totalWeight;

  while (remaining.length > 0) {
    const side = Math.min(rect.w, rect.h);
    const row: typeof items = [];
    let rowWeight = 0;

    for (let i = 0; i < remaining.length; i++) {
      const next = remaining[i];
      const newRow = [...row, next];
      const newWeight = rowWeight + next.weight;

      if (row.length === 0) {
        row.push(next);
        rowWeight = newWeight;
        continue;
      }

      const currentWorst = worstRatio(row, rowWeight, side);
      const newWorst = worstRatio(newRow, newWeight, side);

      if (newWorst <= currentWorst) {
        row.push(next);
        rowWeight = newWeight;
      } else {
        break;
      }
    }

    rect = layoutRow(row, rowWeight, rect.x, rect.y, rect.w, rect.h, remainingWeight);
    remaining = remaining.slice(row.length);
    remainingWeight -= rowWeight;
  }

  return result;
}

export function MarketHeatmap({
  data,
  onSymbolClick,
  className,
}: MarketHeatmapProps) {
  const cells = useMemo(() => {
    if (data.length === 0) return [];

    // Sort by market cap descending
    const sorted = [...data].sort((a, b) => b.marketCap - a.marketCap);

    const weighted = sorted.map((item, i) => ({
      symbol: item.symbol,
      weight: Math.max(item.marketCap, 1),
      originalIndex: i,
    }));

    // Use a fixed aspect ratio container
    const W = 1000;
    const H = 600;
    const layout = squarify(weighted, W, H);

    return layout.map((cell) => {
      const original = sorted[cell.originalIndex];
      return {
        ...cell,
        name: original.name,
        changePercent: original.changePercent,
        marketCap: original.marketCap,
      };
    });
  }, [data]);

  if (data.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] p-8',
          className,
        )}
      >
        <p className="text-xs text-gray-600">No heatmap data available</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-xl border border-[#1a1a2e] bg-[#0a0a0f]',
        className,
      )}
      style={{ aspectRatio: '1000 / 600' }}
    >
      <div className="absolute inset-0">
        {cells.map((cell) => {
          const bgColor = getHeatColor(cell.changePercent);
          const txtColor = getTextColor(cell.changePercent);
          const widthPct = (cell.w / 1000) * 100;
          const heightPct = (cell.h / 600) * 100;
          const leftPct = (cell.x / 1000) * 100;
          const topPct = (cell.y / 600) * 100;

          // Hide text on very small cells
          const isTiny = widthPct < 4 || heightPct < 5;

          return (
            <button
              key={cell.symbol}
              onClick={() => onSymbolClick?.(cell.symbol)}
              className="absolute overflow-hidden border border-[#0a0a0f]/40 transition-opacity hover:opacity-80"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: `${widthPct}%`,
                height: `${heightPct}%`,
                backgroundColor: bgColor,
                color: txtColor,
              }}
              title={`${cell.symbol} — ${cell.name}: ${cell.changePercent >= 0 ? '+' : ''}${cell.changePercent.toFixed(2)}%`}
            >
              {!isTiny && (
                <div className="flex h-full flex-col items-center justify-center gap-0.5 px-1">
                  <span className="truncate text-[10px] font-bold leading-tight sm:text-xs">
                    {cell.symbol}
                  </span>
                  <span className="text-[9px] leading-tight opacity-90 sm:text-[10px]">
                    {cell.changePercent >= 0 ? '+' : ''}
                    {cell.changePercent.toFixed(2)}%
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
