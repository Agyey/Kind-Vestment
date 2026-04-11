'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/cn';
import { formatCurrency, formatPercent } from '@/lib/format';
import { GlowCard } from '@/components/ui/GlowCard';
import { PerformanceChart } from './PerformanceChart';
import { PerformersList } from './PerformersList';
import { useScenarioStore } from '@/stores/useScenarioStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';

interface SimulationDashboardProps {
  className?: string;
}

export function SimulationDashboard({ className }: SimulationDashboardProps) {
  const scenario = useScenarioStore((s) => s.scenario);
  const priceData = useScenarioStore((s) => s.priceData);
  const dayIndex = useScenarioStore((s) => s.dayIndex);
  const session = usePortfolioStore((s) => s.session);
  const quotes = useMarketStore((s) => s.quotes);

  const snapshots = session?.snapshots ?? [];
  const initialValue = session?.portfolio.initialPrincipal ?? 0;

  // Build benchmark data from SPY price data
  const benchmarkData = useMemo(() => {
    const spyBars = priceData['SPY'];
    if (!spyBars || spyBars.length === 0) return undefined;

    // Only include bars up to current day index
    const limit = Math.min(dayIndex + 1, spyBars.length);
    return spyBars.slice(0, limit).map((bar) => ({
      date: bar.date,
      value: bar.close,
    }));
  }, [priceData, dayIndex]);

  // Calculate per-symbol performance from price data
  const symbolPerformances = useMemo(() => {
    if (!scenario) return [];

    const results: {
      symbol: string;
      name: string;
      changePercent: number;
      price: number;
    }[] = [];

    for (const symbol of scenario.availableSymbols) {
      const bars = priceData[symbol];
      if (!bars || bars.length === 0) continue;

      const firstClose = bars[0].close;
      const currentIndex = Math.min(dayIndex, bars.length - 1);
      const currentClose = bars[currentIndex]?.close ?? firstClose;
      const changePercent =
        firstClose > 0
          ? ((currentClose - firstClose) / firstClose) * 100
          : 0;

      const quote = quotes[symbol];
      const displayName = quote?.name ?? symbol;

      results.push({
        symbol,
        name: displayName,
        changePercent,
        price: currentClose,
      });
    }

    return results.sort((a, b) => b.changePercent - a.changePercent);
  }, [scenario, priceData, dayIndex, quotes]);

  const topPerformers = useMemo(
    () => symbolPerformances.slice(0, 3),
    [symbolPerformances],
  );

  const bottomPerformers = useMemo(
    () => symbolPerformances.slice(-3).reverse(),
    [symbolPerformances],
  );

  // Key stats
  const stats = useMemo(() => {
    if (!session || snapshots.length === 0) {
      return { totalReturn: 0, bestDay: 0, worstDay: 0 };
    }

    const principal = session.portfolio.initialPrincipal;
    const currentValue = session.portfolio.totalValue;
    const totalReturn =
      principal > 0 ? ((currentValue - principal) / principal) * 100 : 0;

    // Daily returns from snapshots
    let bestDay = 0;
    let worstDay = 0;
    for (let i = 1; i < snapshots.length; i++) {
      const prev = snapshots[i - 1].totalValue;
      if (prev === 0) continue;
      const dayReturn =
        ((snapshots[i].totalValue - prev) / prev) * 100;
      if (dayReturn > bestDay) bestDay = dayReturn;
      if (dayReturn < worstDay) worstDay = dayReturn;
    }

    return { totalReturn, bestDay, worstDay };
  }, [session, snapshots]);

  // Current allocation
  const allocation = useMemo(() => {
    if (!session) return { cash: 0, invested: 0 };
    const total = session.portfolio.totalValue;
    if (total === 0) return { cash: 0, invested: 0 };
    const cashPct = (session.portfolio.cash / total) * 100;
    return { cash: cashPct, invested: 100 - cashPct };
  }, [session]);

  if (!scenario || !session) {
    return (
      <div
        className={cn(
          'flex items-center justify-center h-64 text-gray-500 text-sm',
          className,
        )}
      >
        No active simulation
      </div>
    );
  }

  return (
    <GlowCard glow="cyan" className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white tracking-wide uppercase">
          Simulation Overview
        </h2>
        <span className="text-xs text-gray-500 font-mono">
          Day {dayIndex}
        </span>
      </div>

      {/* Performance chart - full width */}
      <PerformanceChart
        snapshots={snapshots}
        initialValue={initialValue}
        benchmarkData={benchmarkData}
        benchmarkLabel="SPY"
        className="h-64"
      />

      {/* Bottom grid: performers + stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Performers column */}
        <div className="space-y-3">
          <PerformersList
            performers={topPerformers}
            title="Top Performers"
          />
          {bottomPerformers.length > 0 && (
            <PerformersList
              performers={bottomPerformers}
              title="Bottom Performers"
            />
          )}
        </div>

        {/* Stats column */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Key Statistics
          </h3>

          <StatRow
            label="Total Return"
            value={formatPercent(stats.totalReturn)}
            valueColor={stats.totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400'}
          />
          <StatRow
            label="Portfolio Value"
            value={formatCurrency(session.portfolio.totalValue)}
            valueColor="text-white"
          />
          <StatRow
            label="Best Day"
            value={formatPercent(stats.bestDay)}
            valueColor="text-emerald-400"
          />
          <StatRow
            label="Worst Day"
            value={formatPercent(stats.worstDay)}
            valueColor="text-rose-400"
          />

          {/* Allocation bar */}
          <div className="pt-2">
            <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
              <span>Allocation</span>
              <span>
                {allocation.invested.toFixed(0)}% invested / {allocation.cash.toFixed(0)}% cash
              </span>
            </div>
            <div className="w-full h-2 bg-white/[0.04] rounded-full overflow-hidden flex">
              <div
                className="h-full bg-cyan-500/70 transition-all duration-500"
                style={{ width: `${allocation.invested}%` }}
              />
              <div
                className="h-full bg-gray-600/40 transition-all duration-500"
                style={{ width: `${allocation.cash}%` }}
              />
            </div>
          </div>

          <StatRow
            label="Positions"
            value={String(session.portfolio.positions.length)}
            valueColor="text-gray-200"
          />
          <StatRow
            label="Cash"
            value={formatCurrency(session.portfolio.cash)}
            valueColor="text-gray-200"
          />
        </div>
      </div>
    </GlowCard>
  );
}

function StatRow({
  label,
  value,
  valueColor = 'text-white',
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center justify-between py-1 border-b border-white/[0.04]">
      <span className="text-xs text-gray-400">{label}</span>
      <span className={cn('text-xs font-mono', valueColor)}>{value}</span>
    </div>
  );
}
