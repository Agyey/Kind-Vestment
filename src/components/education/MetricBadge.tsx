'use client';

import { cn } from '@/lib/cn';
import { formatCurrency, formatPercent, formatCompactNumber, formatNumber } from '@/lib/format';

interface MetricBadgeProps {
  value: number | null;
  format?: 'number' | 'currency' | 'percent' | 'ratio';
  thresholds?: {
    green: [number, number];
    amber: [number, number];
  };
  className?: string;
}

function getColor(
  value: number,
  thresholds?: MetricBadgeProps['thresholds'],
): 'green' | 'amber' | 'red' {
  if (!thresholds) return 'green';

  const { green, amber } = thresholds;
  if (value >= green[0] && value <= green[1]) return 'green';
  if (value >= amber[0] && value <= amber[1]) return 'amber';
  return 'red';
}

const colorStyles = {
  green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  red: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  gray: 'bg-gray-500/10 text-gray-500 border-gray-500/30',
} as const;

function formatValue(
  value: number,
  format: MetricBadgeProps['format'],
): string {
  switch (format) {
    case 'currency':
      return formatCurrency(value);
    case 'percent':
      return formatPercent(value);
    case 'ratio':
      return value.toFixed(2);
    case 'number':
    default:
      return formatNumber(value);
  }
}

export function MetricBadge({
  value,
  format = 'number',
  thresholds,
  className,
}: MetricBadgeProps) {
  if (value === null || value === undefined) {
    return (
      <span
        className={cn(
          'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium tabular-nums',
          colorStyles.gray,
          className,
        )}
      >
        N/A
      </span>
    );
  }

  const color = getColor(value, thresholds);

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium tabular-nums',
        colorStyles[color],
        className,
      )}
    >
      {formatValue(value, format)}
    </span>
  );
}
