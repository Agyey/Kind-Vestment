'use client';

import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { cn } from '@/lib/cn';
import { COMPARISON_PALETTE } from '@/lib/chart-themes';
import type { OHLCVBar } from '@/types';

interface ComparisonChartProps {
  symbols: string[];
  data: Record<string, OHLCVBar[]>;
  height?: number;
  className?: string;
}

interface NormalizedPoint {
  date: string;
  [symbol: string]: number | string;
}

export function ComparisonChart({
  symbols,
  data,
  height = 400,
  className,
}: ComparisonChartProps) {
  const normalizedData = useMemo(() => {
    if (symbols.length === 0) return [];

    // Find all unique dates across all symbols
    const dateSet = new Set<string>();
    for (const sym of symbols) {
      const bars = data[sym];
      if (bars) {
        for (const bar of bars) {
          dateSet.add(bar.date);
        }
      }
    }

    const sortedDates = Array.from(dateSet).sort();
    if (sortedDates.length === 0) return [];

    // Get base prices (first available close for each symbol)
    const basePrices: Record<string, number> = {};
    for (const sym of symbols) {
      const bars = data[sym];
      if (bars && bars.length > 0) {
        basePrices[sym] = bars[0].close;
      }
    }

    // Build lookup maps for fast date access
    const lookups: Record<string, Map<string, number>> = {};
    for (const sym of symbols) {
      const map = new Map<string, number>();
      const bars = data[sym];
      if (bars) {
        for (const bar of bars) {
          map.set(bar.date, bar.close);
        }
      }
      lookups[sym] = map;
    }

    // Build normalized data points (base 100)
    const points: NormalizedPoint[] = [];
    const lastValues: Record<string, number> = {};

    for (const date of sortedDates) {
      const point: NormalizedPoint = { date };
      for (const sym of symbols) {
        const close = lookups[sym].get(date);
        const base = basePrices[sym];
        if (close !== undefined && base) {
          const normalized = (close / base) * 100;
          point[sym] = parseFloat(normalized.toFixed(2));
          lastValues[sym] = normalized;
        } else if (lastValues[sym] !== undefined) {
          point[sym] = parseFloat(lastValues[sym].toFixed(2));
        }
      }
      points.push(point);
    }

    return points;
  }, [symbols, data]);

  if (normalizedData.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-xl border border-[#1a1a2e] bg-[#0a0a0f]',
          className,
        )}
        style={{ height }}
      >
        <p className="text-xs text-gray-600">No comparison data available</p>
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl bg-[#0a0a0f] p-4', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={normalizedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
          <XAxis
            dataKey="date"
            stroke="#4b5563"
            fontSize={11}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            tickLine={false}
            axisLine={{ stroke: '#1a1a2e' }}
            minTickGap={40}
          />
          <YAxis
            stroke="#4b5563"
            fontSize={11}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            tickLine={false}
            axisLine={{ stroke: '#1a1a2e' }}
            tickFormatter={(v: number) => `${v.toFixed(0)}%`}
            domain={['auto', 'auto']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0d0d1a',
              border: '1px solid #1a1a2e',
              borderRadius: '8px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '12px',
            }}
            labelStyle={{ color: '#9ca3af' }}
            formatter={(value, name) => [
              `${Number(value ?? 0).toFixed(2)}%`,
              String(name ?? ''),
            ]}
          />
          <Legend
            wrapperStyle={{
              fontSize: '12px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            }}
          />
          {symbols.map((sym, i) => (
            <Line
              key={sym}
              type="monotone"
              dataKey={sym}
              stroke={COMPARISON_PALETTE[i % COMPARISON_PALETTE.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
