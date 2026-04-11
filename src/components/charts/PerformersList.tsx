'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/cn';
import { formatCurrency, formatPercent } from '@/lib/format';

interface Performer {
  symbol: string;
  name: string;
  changePercent: number;
  price: number;
}

interface PerformersListProps {
  performers: Performer[];
  title?: string;
  className?: string;
}

export function PerformersList({
  performers,
  title,
  className,
}: PerformersListProps) {
  const sorted = useMemo(
    () => [...performers].sort((a, b) => b.changePercent - a.changePercent),
    [performers],
  );

  const maxMagnitude = useMemo(() => {
    if (sorted.length === 0) return 1;
    return Math.max(...sorted.map((p) => Math.abs(p.changePercent)), 0.01);
  }, [sorted]);

  if (sorted.length === 0) {
    return (
      <div
        className={cn(
          'text-gray-500 text-sm text-center py-4',
          className,
        )}
      >
        No performance data
      </div>
    );
  }

  return (
    <div className={cn('space-y-1', className)}>
      {title && (
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          {title}
        </h3>
      )}

      {sorted.map((performer, index) => {
        const isPositive = performer.changePercent >= 0;
        const barWidth =
          (Math.abs(performer.changePercent) / maxMagnitude) * 100;

        return (
          <div
            key={performer.symbol}
            className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-white/[0.03] transition-colors"
          >
            {/* Rank */}
            <span className="text-[10px] font-mono text-gray-500 w-4 shrink-0 text-right">
              {index + 1}
            </span>

            {/* Symbol */}
            <span className="text-xs font-mono text-cyan-400 w-12 shrink-0 truncate">
              {performer.symbol}
            </span>

            {/* Name */}
            <span className="text-xs text-gray-300 flex-1 truncate min-w-0">
              {performer.name}
            </span>

            {/* Bar chart */}
            <div className="w-16 shrink-0 h-3 bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-500',
                  isPositive
                    ? 'bg-emerald-500/60'
                    : 'bg-rose-500/60',
                )}
                style={{ width: `${Math.max(barWidth, 3)}%` }}
              />
            </div>

            {/* Change % */}
            <span
              className={cn(
                'text-xs font-mono w-16 text-right shrink-0',
                isPositive ? 'text-emerald-400' : 'text-rose-400',
              )}
            >
              {formatPercent(performer.changePercent)}
            </span>

            {/* Price */}
            <span className="text-[10px] text-gray-500 w-14 text-right shrink-0 hidden sm:block">
              {formatCurrency(performer.price)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
