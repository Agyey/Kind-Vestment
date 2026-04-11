'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatCurrency, formatCompactNumber } from '@/lib/format';
import { GlowCard } from '@/components/ui/GlowCard';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { MetricBadge } from './MetricBadge';
import { EducationTooltip } from './EducationTooltip';
import type { StockFundamentals } from '@/types';

interface FundamentalsPanelProps {
  fundamentals: StockFundamentals | null;
  loading?: boolean;
  compact?: boolean;
}

function SkeletonRow() {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <div className="h-3 w-20 rounded bg-gray-700/50 animate-pulse" />
      <div className="h-5 w-16 rounded bg-gray-700/50 animate-pulse" />
    </div>
  );
}

function FiftyTwoWeekRange({
  low,
  high,
  current,
}: {
  low: number | null;
  high: number | null;
  current?: number;
}) {
  if (low === null || high === null) {
    return <span className="text-xs text-gray-500">N/A</span>;
  }

  const range = high - low;
  const position =
    current !== undefined && range > 0
      ? Math.max(0, Math.min(1, (current - low) / range))
      : null;

  return (
    <div className="flex flex-col gap-1 w-full max-w-[140px]">
      <div className="flex items-center justify-between text-[10px] tabular-nums text-gray-400">
        <span>{formatCurrency(low, true)}</span>
        <span>{formatCurrency(high, true)}</span>
      </div>
      <div className="relative h-1.5 w-full rounded-full bg-gray-700/50">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400"
          style={{ width: '100%' }}
        />
        {position !== null && (
          <div
            className="absolute top-1/2 -translate-y-1/2 h-3 w-1.5 rounded-sm bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
            style={{ left: `calc(${position * 100}% - 3px)` }}
          />
        )}
      </div>
    </div>
  );
}

interface MetricRowProps {
  label: string;
  metricKey: string;
  children: React.ReactNode;
}

function MetricRow({ label, metricKey, children }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="text-xs text-gray-400 truncate">{label}</span>
        <EducationTooltip metricKey={metricKey} />
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

const marketCapVariant: Record<string, 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'> = {
  Micro: 'common',
  Small: 'uncommon',
  Mid: 'rare',
  Large: 'epic',
  Mega: 'legendary',
};

export function FundamentalsPanel({
  fundamentals,
  loading = false,
  compact = false,
}: FundamentalsPanelProps) {
  if (loading) {
    return (
      <GlowCard className="space-y-1">
        <h3 className="text-sm font-semibold text-white mb-3">Fundamentals</h3>
        <div className={cn('grid gap-x-4', compact ? 'grid-cols-2' : 'grid-cols-3')}>
          {Array.from({ length: compact ? 5 : 12 }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      </GlowCard>
    );
  }

  if (!fundamentals) {
    return (
      <GlowCard>
        <h3 className="text-sm font-semibold text-white mb-2">Fundamentals</h3>
        <p className="text-xs text-gray-500">No fundamentals available</p>
      </GlowCard>
    );
  }

  const f = fundamentals;

  const compactMetrics = (
    <>
      <MetricRow label="P/E Ratio" metricKey="peRatio">
        <MetricBadge
          value={f.peRatio}
          format="ratio"
          thresholds={{ green: [10, 25], amber: [25, 40] }}
        />
      </MetricRow>

      <MetricRow label="Market Cap" metricKey="marketCap">
        <div className="flex items-center gap-1.5">
          <span className="text-xs tabular-nums text-gray-300">
            {f.marketCap !== null ? formatCompactNumber(f.marketCap) : 'N/A'}
          </span>
          {f.marketCapCategory && (
            <CyberpunkBadge
              label={f.marketCapCategory}
              variant={marketCapVariant[f.marketCapCategory] ?? 'common'}
              size="sm"
            />
          )}
        </div>
      </MetricRow>

      <MetricRow label="Beta" metricKey="beta">
        <MetricBadge
          value={f.beta}
          format="ratio"
          thresholds={{ green: [0.5, 1.5], amber: [1.5, 2.5] }}
        />
      </MetricRow>

      <MetricRow label="Sector" metricKey="sector">
        <span className="text-xs text-gray-300 truncate max-w-[100px] block text-right">
          {f.sector ?? 'N/A'}
        </span>
      </MetricRow>

      <MetricRow label="Div. Yield" metricKey="dividendYield">
        <MetricBadge value={f.dividendYield} format="percent" />
      </MetricRow>
    </>
  );

  const fullMetrics = (
    <>
      {/* Column 1 */}
      <MetricRow label="P/E Ratio" metricKey="peRatio">
        <MetricBadge
          value={f.peRatio}
          format="ratio"
          thresholds={{ green: [10, 25], amber: [25, 40] }}
        />
      </MetricRow>

      <MetricRow label="Forward P/E" metricKey="forwardPE">
        <MetricBadge value={f.forwardPE} format="ratio" />
      </MetricRow>

      <MetricRow label="EPS" metricKey="eps">
        <MetricBadge value={f.eps} format="currency" />
      </MetricRow>

      <MetricRow label="Market Cap" metricKey="marketCap">
        <div className="flex items-center gap-1.5">
          <span className="text-xs tabular-nums text-gray-300">
            {f.marketCap !== null ? formatCompactNumber(f.marketCap) : 'N/A'}
          </span>
          {f.marketCapCategory && (
            <CyberpunkBadge
              label={f.marketCapCategory}
              variant={marketCapVariant[f.marketCapCategory] ?? 'common'}
              size="sm"
            />
          )}
        </div>
      </MetricRow>

      {/* Column 2 */}
      <MetricRow label="Div. Yield" metricKey="dividendYield">
        <MetricBadge value={f.dividendYield} format="percent" />
      </MetricRow>

      <MetricRow label="52-Week Range" metricKey="fiftyTwoWeekRange">
        <FiftyTwoWeekRange low={f.fiftyTwoWeekLow} high={f.fiftyTwoWeekHigh} />
      </MetricRow>

      <MetricRow label="Beta" metricKey="beta">
        <MetricBadge
          value={f.beta}
          format="ratio"
          thresholds={{ green: [0.5, 1.5], amber: [1.5, 2.5] }}
        />
      </MetricRow>

      <MetricRow label="Sector" metricKey="sector">
        <span className="text-xs text-gray-300 truncate max-w-[100px] block text-right">
          {f.sector ?? 'N/A'}
        </span>
      </MetricRow>

      {/* Column 3 */}
      <MetricRow label="Industry" metricKey="sector">
        <span className="text-xs text-gray-300 truncate max-w-[100px] block text-right">
          {f.industry ?? 'N/A'}
        </span>
      </MetricRow>

      <MetricRow label="Rev. Growth" metricKey="revenueGrowth">
        <MetricBadge
          value={f.revenueGrowth}
          format="percent"
          thresholds={{ green: [0, 1000], amber: [-10, 0] }}
        />
      </MetricRow>

      <MetricRow label="Profit Margin" metricKey="profitMargin">
        <MetricBadge
          value={f.profitMargin}
          format="percent"
          thresholds={{ green: [10, 1000], amber: [0, 10] }}
        />
      </MetricRow>

      <MetricRow label="Debt/Equity" metricKey="debtToEquity">
        <MetricBadge
          value={f.debtToEquity}
          format="ratio"
          thresholds={{ green: [0, 100], amber: [100, 200] }}
        />
      </MetricRow>

      <MetricRow label="ROE" metricKey="returnOnEquity">
        <MetricBadge
          value={f.returnOnEquity}
          format="percent"
          thresholds={{ green: [15, 1000], amber: [5, 15] }}
        />
      </MetricRow>
    </>
  );

  return (
    <GlowCard className="space-y-1">
      <h3 className="text-sm font-semibold text-white mb-3">Fundamentals</h3>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' as const }}
        className={cn(
          'grid gap-x-4',
          compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {compact ? compactMetrics : fullMetrics}
      </motion.div>
    </GlowCard>
  );
}
