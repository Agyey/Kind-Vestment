'use client';

import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { PortfolioSnapshot } from '@/types';
import { cn } from '@/lib/cn';
import { formatPercent } from '@/lib/format';

interface PerformanceChartProps {
  snapshots: PortfolioSnapshot[];
  initialValue: number;
  benchmarkData?: { date: string; value: number }[];
  benchmarkLabel?: string;
  className?: string;
}

interface ChartPoint {
  date: string;
  portfolio: number;
  benchmark?: number;
}

export function PerformanceChart({
  snapshots,
  initialValue,
  benchmarkData,
  benchmarkLabel = 'S&P 500',
  className,
}: PerformanceChartProps) {
  const chartData = useMemo<ChartPoint[]>(() => {
    if (snapshots.length === 0) return [];

    const portfolioBase = initialValue || snapshots[0].totalValue;

    // Build a date-keyed map for benchmark values
    const benchmarkMap = new Map<string, number>();
    if (benchmarkData && benchmarkData.length > 0) {
      const benchBase = benchmarkData[0].value;
      for (const b of benchmarkData) {
        benchmarkMap.set(b.date, benchBase > 0 ? (b.value / benchBase) * 100 : 100);
      }
    }

    return snapshots.map((snap) => {
      const portfolioNormalized =
        portfolioBase > 0 ? (snap.totalValue / portfolioBase) * 100 : 100;

      const point: ChartPoint = {
        date: snap.date,
        portfolio: Math.round(portfolioNormalized * 100) / 100,
      };

      const bVal = benchmarkMap.get(snap.date);
      if (bVal !== undefined) {
        point.benchmark = Math.round(bVal * 100) / 100;
      }

      return point;
    });
  }, [snapshots, initialValue, benchmarkData]);

  if (chartData.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center h-64 text-gray-500 text-sm',
          className,
        )}
      >
        No performance data yet
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={cn('w-full h-72', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
        >
          <defs>
            <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#ffffff10"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#666"
            tick={{ fill: '#888', fontSize: 11 }}
            axisLine={{ stroke: '#333' }}
            tickLine={false}
            interval="preserveStartEnd"
          />

          <YAxis
            stroke="#666"
            tick={{ fill: '#888', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${v.toFixed(0)}`}
            domain={['auto', 'auto']}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: '#0d0d1a',
              border: '1px solid #1a1a2e',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '12px',
            }}
            labelFormatter={(label: any) => formatDate(String(label))}
            formatter={(value: any, name: any) => {
              const num = Number(value);
              const returnPct = num - 100;
              const label = name === 'portfolio' ? 'Portfolio' : benchmarkLabel;
              return [`${num.toFixed(2)} (${formatPercent(returnPct)})`, label] as [string, string];
            }}
          />

          <Legend
            verticalAlign="top"
            height={28}
            formatter={(value: string) =>
              value === 'portfolio' ? 'Portfolio' : benchmarkLabel
            }
            wrapperStyle={{ color: '#ccc', fontSize: '12px' }}
          />

          <Area
            type="monotone"
            dataKey="portfolio"
            stroke="#00f0ff"
            strokeWidth={2}
            fill="url(#portfolioGradient)"
            dot={false}
            activeDot={{ r: 4, fill: '#00f0ff', stroke: '#0d0d1a', strokeWidth: 2 }}
          />

          {benchmarkData && benchmarkData.length > 0 && (
            <Area
              type="monotone"
              dataKey="benchmark"
              stroke="#666"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              fill="none"
              dot={false}
              activeDot={{ r: 3, fill: '#888', stroke: '#0d0d1a', strokeWidth: 2 }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
