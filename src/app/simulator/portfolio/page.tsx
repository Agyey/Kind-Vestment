'use client';

import { useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { NeonButton } from '@/components/ui/NeonButton';
import { Sparkline } from '@/components/ui/Sparkline';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { DailyChallengeCard } from '@/components/gamification/DailyChallengeCard';
import { StreakDisplay } from '@/components/gamification/StreakDisplay';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';

const PIE_COLORS = [
  '#00f0ff',
  '#a855f7',
  '#f43f5e',
  '#facc15',
  '#22c55e',
  '#3b82f6',
  '#ec4899',
  '#f97316',
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function PortfolioDashboardPage() {
  const router = useRouter();
  const session = usePortfolioStore((s) => s.session);
  const updatePositionPrices = usePortfolioStore(
    (s) => s.updatePositionPrices,
  );
  const takeSnapshot = usePortfolioStore((s) => s.takeSnapshot);
  const fetchQuotes = useMarketStore((s) => s.fetchQuotes);
  const quotes = useMarketStore((s) => s.quotes);
  const historicalCache = useMarketStore((s) => s.historicalCache);

  // Redirect if no session
  useEffect(() => {
    if (!session) {
      router.replace('/simulator');
    }
  }, [session, router]);

  // Poll prices every 30 seconds for active positions
  const positionSymbols = useMemo(
    () => session?.portfolio.positions.map((p) => p.symbol) ?? [],
    [session?.portfolio.positions],
  );

  const refreshPrices = useCallback(async () => {
    if (positionSymbols.length === 0) return;
    await fetchQuotes(positionSymbols);

    // Build price map from fresh quotes
    const marketQuotes = useMarketStore.getState().quotes;
    const priceMap: Record<string, number> = {};
    for (const sym of positionSymbols) {
      if (marketQuotes[sym]) {
        priceMap[sym] = marketQuotes[sym].price;
      }
    }
    if (Object.keys(priceMap).length > 0) {
      updatePositionPrices(priceMap);
    }
  }, [positionSymbols, fetchQuotes, updatePositionPrices]);

  useEffect(() => {
    refreshPrices();
    const interval = setInterval(refreshPrices, 30_000);
    return () => clearInterval(interval);
  }, [refreshPrices]);

  // Take a snapshot periodically (every 5 min)
  useEffect(() => {
    if (!session) return;
    const snap = setInterval(() => takeSnapshot(), 300_000);
    return () => clearInterval(snap);
  }, [session, takeSnapshot]);

  // Fetch historical data for sparklines and benchmark
  useEffect(() => {
    if (!session) return;
    const symbols = session.portfolio.positions.map((p) => p.symbol);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    const from = threeMonthsAgo.toISOString().split('T')[0];
    const to = new Date().toISOString().split('T')[0];
    // Fetch historical data for each position symbol + SPY benchmark
    [...symbols, 'SPY'].forEach((symbol) => {
      useMarketStore.getState().fetchHistorical(symbol, from, to);
    });
  }, [session?.portfolio.positions.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session) return null;

  const { portfolio, snapshots } = session;
  const positions = portfolio.positions;

  // Today's change: difference from first snapshot or 0
  const todaysChange =
    snapshots.length > 0
      ? portfolio.totalValue - snapshots[snapshots.length - 1].totalValue
      : 0;

  // Pie chart data
  const pieData = positions.map((p) => ({
    name: p.symbol,
    value: Math.abs(p.marketValue),
  }));

  // Area chart data from snapshots, with SPY benchmark overlay
  const spyCached = Object.entries(historicalCache).find(([key]) =>
    key.startsWith('SPY'),
  );
  const spyBars = spyCached ? spyCached[1] : null;

  const chartData = snapshots.map((s) => {
    const entry: { date: string; value: number; spy?: number } = {
      date: s.date,
      value: s.totalValue,
    };
    // Normalize SPY to portfolio's starting value for visual comparison
    if (spyBars && spyBars.length > 0 && snapshots.length > 0) {
      const startValue = snapshots[0].totalValue;
      const spyStart = spyBars[0].close;
      // Find the SPY bar closest to this snapshot date
      const spyBar = spyBars.find((b) => b.date >= s.date) ?? spyBars[spyBars.length - 1];
      entry.spy = startValue * (spyBar.close / spyStart);
    }
    return entry;
  });

  return (
    <AppShell>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-7xl space-y-6 px-2 py-6"
      >
        {/* Header row */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl font-bold text-white">
              {session.fundName}
            </h1>
            <p className="text-sm text-gray-500">Free Play Portfolio</p>
          </div>
          <Link href="/simulator/trade">
            <NeonButton variant="primary" size="md">
              Trade
            </NeonButton>
          </Link>
        </motion.div>

        {/* Gamification bar */}
        <motion.div
          variants={fadeUp}
          className="grid gap-4 sm:grid-cols-2"
        >
          <DailyChallengeCard />
          <StreakDisplay compact />
        </motion.div>

        {/* Summary cards */}
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          <GlowCard glow="cyan" className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Total Value
            </p>
            <AnimatedNumber
              value={portfolio.totalValue}
              prefix="$"
              decimals={2}
              className="text-2xl font-bold text-white"
            />
          </GlowCard>

          <GlowCard
            glow={portfolio.totalPnL >= 0 ? 'green' : 'red'}
            className="space-y-1"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Total P&L
            </p>
            <AnimatedNumber
              value={Math.abs(portfolio.totalPnL)}
              prefix={portfolio.totalPnL >= 0 ? '+$' : '-$'}
              decimals={2}
              className={cn(
                'text-2xl font-bold',
                portfolio.totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400',
              )}
            />
            <span
              className={cn(
                'text-xs',
                portfolio.totalPnL >= 0 ? 'text-emerald-500' : 'text-rose-500',
              )}
            >
              {formatPercent(portfolio.totalPnLPercent)}
            </span>
          </GlowCard>

          <GlowCard glow="none" className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Cash Available
            </p>
            <AnimatedNumber
              value={portfolio.cash}
              prefix="$"
              decimals={2}
              className="text-2xl font-bold text-white"
            />
          </GlowCard>

          <GlowCard
            glow={todaysChange >= 0 ? 'green' : 'red'}
            className="space-y-1"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Today&apos;s Change
            </p>
            <span
              className={cn(
                'text-2xl font-bold tabular-nums',
                todaysChange >= 0 ? 'text-emerald-400' : 'text-rose-400',
              )}
            >
              {todaysChange >= 0 ? '+' : ''}
              {formatCurrency(todaysChange)}
            </span>
          </GlowCard>
        </motion.div>

        {/* Charts row */}
        <motion.div
          variants={fadeUp}
          className="grid gap-6 lg:grid-cols-[2fr_1fr]"
        >
          {/* Performance area chart */}
          <GlowCard glow="none" className="min-h-[300px]">
            <p className="mb-4 text-sm font-medium text-gray-400">
              Performance
            </p>
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="portfolioGrad"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#00f0ff"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="100%"
                        stopColor="#00f0ff"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#6b7280', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#6b7280', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#141423',
                      border: '1px solid #1a1a2e',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: 12,
                    }}
                    formatter={(value) => [
                      formatCurrency(Number(value ?? 0)),
                      'Value',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#00f0ff"
                    strokeWidth={2}
                    fill="url(#portfolioGrad)"
                    name="Portfolio"
                  />
                  {chartData.some((d) => d.spy != null) && (
                    <Line
                      type="monotone"
                      dataKey="spy"
                      stroke="#a855f7"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      dot={false}
                      name="SPY Benchmark"
                    />
                  )}
                  <Legend
                    verticalAlign="top"
                    align="right"
                    iconSize={10}
                    wrapperStyle={{ fontSize: 11, color: '#9ca3af' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[250px] items-center justify-center text-sm text-gray-600">
                No data yet -- snapshots will appear as you trade.
              </div>
            )}
          </GlowCard>

          {/* Allocation pie chart */}
          <GlowCard glow="none" className="min-h-[300px]">
            <p className="mb-4 text-sm font-medium text-gray-400">
              Allocation
            </p>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {pieData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={PIE_COLORS[i % PIE_COLORS.length]}
                        opacity={0.85}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#141423',
                      border: '1px solid #1a1a2e',
                      borderRadius: 8,
                      color: '#fff',
                      fontSize: 12,
                    }}
                    formatter={(value) => [
                      formatCurrency(Number(value ?? 0)),
                      'Value',
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[250px] items-center justify-center text-sm text-gray-600">
                No positions yet.
              </div>
            )}
          </GlowCard>
        </motion.div>

        {/* Positions table */}
        <motion.div variants={fadeUp}>
          <GlowCard glow="none" className="overflow-x-auto">
            <p className="mb-4 text-sm font-medium text-gray-400">Positions</p>
            {positions.length > 0 ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#1a1a2e] text-left text-xs uppercase tracking-wider text-gray-500">
                    <th className="pb-3 pr-4">Symbol</th>
                    <th className="pb-3 pr-4">Name</th>
                    <th className="pb-3 pr-4 text-right">Qty</th>
                    <th className="pb-3 pr-4 text-right">Avg Cost</th>
                    <th className="pb-3 pr-4 text-right">Price</th>
                    <th className="pb-3 pr-4 text-right">Mkt Value</th>
                    <th className="pb-3 pr-4 text-right">P&L</th>
                    <th className="pb-3 pr-4 text-right">P&L%</th>
                    <th className="pb-3">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((pos) => {
                    const isProfit = pos.unrealizedPnL >= 0;
                    // Use real historical data for sparklines when available
                    const cached = Object.entries(historicalCache).find(
                      ([key]) => key.startsWith(pos.symbol + ':'),
                    );
                    const cachedBars = cached ? cached[1] : null;
                    const sparkData =
                      cachedBars && cachedBars.length > 0
                        ? cachedBars.slice(-20).map((b) => b.close)
                        : Array.from({ length: 20 }, (_, i) => {
                            // Generate a reasonable trend from cost basis to current price
                            const t = i / 19;
                            return (
                              pos.averageCostBasis +
                              (pos.currentPrice - pos.averageCostBasis) * t +
                              (Math.random() - 0.5) * pos.currentPrice * 0.01
                            );
                          });
                    return (
                      <tr
                        key={pos.symbol}
                        onClick={() =>
                          router.push(`/simulator/trade/${pos.symbol}`)
                        }
                        className="cursor-pointer border-b border-[#1a1a2e]/50 transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="py-3 pr-4 font-mono font-semibold text-cyan-400">
                          {pos.symbol}
                        </td>
                        <td className="py-3 pr-4 text-gray-400">{pos.name}</td>
                        <td className="py-3 pr-4 text-right tabular-nums text-gray-300">
                          {pos.quantity}
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums text-gray-400">
                          {formatCurrency(pos.averageCostBasis)}
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums text-white">
                          {formatCurrency(pos.currentPrice)}
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums text-white">
                          {formatCurrency(pos.marketValue)}
                        </td>
                        <td
                          className={cn(
                            'py-3 pr-4 text-right tabular-nums font-medium',
                            isProfit ? 'text-emerald-400' : 'text-rose-400',
                          )}
                        >
                          {isProfit ? '+' : ''}
                          {formatCurrency(pos.unrealizedPnL)}
                        </td>
                        <td className="py-3 pr-4 text-right">
                          <CyberpunkBadge
                            label={formatPercent(pos.unrealizedPnLPercent)}
                            variant={isProfit ? 'profit' : 'loss'}
                            size="sm"
                          />
                        </td>
                        <td className="py-3">
                          <Sparkline
                            data={sparkData}
                            color={isProfit ? '#22c55e' : '#f43f5e'}
                            width={72}
                            height={20}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="flex flex-col items-center py-16 text-center">
                <span className="mb-3 text-5xl" role="img" aria-label="Vestor teaching">
                  {'\u{1F393}'}
                </span>
                <h3 className="mb-2 text-xl font-bold text-white">
                  Your portfolio is empty
                </h3>
                <p className="mb-8 max-w-sm text-sm text-gray-500">
                  Let&apos;s make your first trade! Pick a stock, run a
                  scenario, or browse what&apos;s popular.
                </p>

                <div className="grid w-full max-w-lg gap-3 sm:grid-cols-3">
                  <Link href="/simulator/trade">
                    <GlowCard
                      glow="cyan"
                      className="cursor-pointer p-4 text-center transition-transform hover:scale-[1.03]"
                    >
                      <span className="mb-1 block text-2xl">{'\u{1F50D}'}</span>
                      <span className="text-sm font-medium text-cyan-400">
                        Search Stocks
                      </span>
                    </GlowCard>
                  </Link>

                  <Link href="/simulator/trade">
                    <GlowCard
                      glow="purple"
                      className="cursor-pointer p-4 text-center transition-transform hover:scale-[1.03]"
                    >
                      <span className="mb-1 block text-2xl">{'\u{1F525}'}</span>
                      <span className="text-sm font-medium text-purple-400">
                        Browse Popular
                      </span>
                    </GlowCard>
                  </Link>

                  <Link href="/scenarios">
                    <GlowCard
                      glow="red"
                      className="cursor-pointer p-4 text-center transition-transform hover:scale-[1.03]"
                    >
                      <span className="mb-1 block text-2xl">{'\u{1F3AE}'}</span>
                      <span className="text-sm font-medium text-rose-400">
                        Try a Scenario
                      </span>
                    </GlowCard>
                  </Link>
                </div>
              </div>
            )}
          </GlowCard>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
