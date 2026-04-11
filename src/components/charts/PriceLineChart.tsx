'use client';

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { cn } from '@/lib/cn';
import { formatCurrency, formatCompactNumber } from '@/lib/format';
import type { OHLCVBar } from '@/types';

interface PriceLineChartProps {
  data: OHLCVBar[];
  height?: number;
  showVolume?: boolean;
  className?: string;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: OHLCVBar }>;
}) {
  if (!active || !payload?.[0]) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2 text-xs shadow-lg">
      <p className="mb-1 font-medium text-gray-400">{d.date}</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-gray-300">
        <span>O: {formatCurrency(d.open)}</span>
        <span>H: {formatCurrency(d.high)}</span>
        <span>L: {formatCurrency(d.low)}</span>
        <span>C: {formatCurrency(d.close)}</span>
      </div>
      {d.volume > 0 && (
        <p className="mt-1 text-gray-500">Vol: {formatCompactNumber(d.volume)}</p>
      )}
    </div>
  );
}

export function PriceLineChart({
  data,
  height = 200,
  showVolume = false,
  className,
}: PriceLineChartProps) {
  if (data.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center text-xs text-gray-600',
          className,
        )}
        style={{ height }}
      >
        No data available
      </div>
    );
  }

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1a1a2e"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            tickLine={false}
            axisLine={{ stroke: '#1a1a2e' }}
            minTickGap={40}
          />
          <YAxis
            yAxisId="price"
            domain={['auto', 'auto']}
            tick={{ fontSize: 10, fill: '#6b7280' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => formatCurrency(v, true)}
            width={60}
          />
          {showVolume && (
            <YAxis
              yAxisId="volume"
              orientation="right"
              domain={[0, (max: number) => max * 4]}
              tick={false}
              tickLine={false}
              axisLine={false}
              width={0}
            />
          )}
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: '#00f0ff30', strokeWidth: 1 }}
          />
          <Area
            yAxisId="price"
            type="monotone"
            dataKey="close"
            stroke="#00f0ff"
            strokeWidth={1.5}
            fill="url(#priceGradient)"
            dot={false}
            activeDot={{ r: 3, fill: '#00f0ff', stroke: '#0a0a0f', strokeWidth: 2 }}
          />
          {showVolume && (
            <Bar
              yAxisId="volume"
              dataKey="volume"
              fill="#4b5563"
              opacity={0.3}
              radius={[1, 1, 0, 0]}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Tiny sparkline variant for embedding in cards */
export function MiniSparkline({
  data,
  height = 50,
  className,
}: {
  data: OHLCVBar[];
  height?: number;
  className?: string;
}) {
  if (data.length < 2) return null;

  const first = data[0].close;
  const last = data[data.length - 1].close;
  const isUp = last >= first;
  const color = isUp ? '#00ff88' : '#ff3366';

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`spark-${isUp ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="close"
            stroke={color}
            strokeWidth={1.2}
            fill={`url(#spark-${isUp ? 'up' : 'down'})`}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
