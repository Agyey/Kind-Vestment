'use client';

import { useState, useEffect, useRef, useCallback, useMemo, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ScenarioBriefing } from '@/components/education/ScenarioBriefing';
import { FundamentalsPanel } from '@/components/education/FundamentalsPanel';
import { CoachCard } from '@/components/education/CoachCard';
import { TutorialOverlay } from '@/components/tutorial/TutorialOverlay';
import { SimulationDashboard } from '@/components/charts/SimulationDashboard';
import { SCENARIOS as SCENARIOS_V2 } from '@/data/scenarios/index';
import { SCENARIOS as SCENARIOS_V1 } from '@/data/scenarios';
import { TUTORIAL_SCENARIO } from '@/data/tutorial';
import { SCENARIO_FUNDAMENTALS } from '@/data/fundamentals-snapshots';
import { useScenarioStore } from '@/stores/useScenarioStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';
import { useCoachStore } from '@/stores/useCoachStore';
import { useTutorialStore } from '@/stores/useTutorialStore';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { PlaybackSpeed, OHLCVBar } from '@/types';

type PageState = 'intro' | 'loading' | 'playing' | 'paused' | 'ended';
type GameTab = 'portfolio' | 'charts' | 'research';

const SPEEDS: PlaybackSpeed[] = [1, 2, 5, 10];

/** Look up a scenario by ID across both data files and the tutorial scenario */
function findScenario(id: string) {
  if (TUTORIAL_SCENARIO && (TUTORIAL_SCENARIO as { id?: string }).id === id) {
    return TUTORIAL_SCENARIO;
  }
  return SCENARIOS_V2.find((s) => s.id === id) ?? SCENARIOS_V1.find((s) => s.id === id);
}

/** Generate mock price data as a fallback when API fetch fails */
function generateMockPriceData(
  symbols: string[],
  startDate: string,
  endDate: string,
): Record<string, OHLCVBar[]> {
  const data: Record<string, OHLCVBar[]> = {};
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days: string[] = [];

  const d = new Date(start);
  while (d <= end) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      days.push(d.toISOString().slice(0, 10));
    }
    d.setDate(d.getDate() + 1);
  }

  for (const symbol of symbols) {
    let price = 50 + Math.random() * 200;
    const bars: OHLCVBar[] = [];
    for (const date of days) {
      const change = (Math.random() - 0.48) * price * 0.03;
      const open = price;
      price = Math.max(1, price + change);
      const close = price;
      const high = Math.max(open, close) * (1 + Math.random() * 0.015);
      const low = Math.min(open, close) * (1 - Math.random() * 0.015);
      const volume = Math.floor(1_000_000 + Math.random() * 10_000_000);
      bars.push({ date, open, high, low, close, volume });
    }
    data[symbol] = bars;
  }
  return data;
}

/** Fetch REAL historical price data from /api/market/historical, with mock fallback */
async function fetchRealPriceData(
  symbols: string[],
  startDate: string,
  endDate: string,
): Promise<Record<string, OHLCVBar[]>> {
  const data: Record<string, OHLCVBar[]> = {};
  const promises = symbols.map(async (symbol) => {
    try {
      const res = await fetch(
        `/api/market/historical?symbol=${symbol}&from=${startDate}&to=${endDate}&interval=1d`,
      );
      if (res.ok) {
        const bars = await res.json();
        if (Array.isArray(bars) && bars.length > 0) {
          data[symbol] = bars;
          return;
        }
      }
    } catch {
      // Fall through to mock
    }
    // Fallback: generate mock for this one symbol
    const fallback = generateMockPriceData([symbol], startDate, endDate);
    data[symbol] = fallback[symbol] ?? [];
  });
  await Promise.all(promises);
  return data;
}

export default function ScenarioPlayPage({
  params,
}: {
  params: Promise<{ scenarioId: string }>;
}) {
  const { scenarioId } = use(params);
  const router = useRouter();
  const scenario = findScenario(scenarioId);

  const scenarioStore = useScenarioStore();
  const portfolioStore = usePortfolioStore();
  const quotes = useMarketStore((s) => s.quotes);
  const fundamentals = useMarketStore((s) => s.fundamentals);
  const coachStore = useCoachStore();

  const [pageState, setPageState] = useState<PageState>('intro');
  const [activeTab, setActiveTab] = useState<GameTab>('portfolio');
  const [tradeSymbol, setTradeSymbol] = useState('');
  const [tradeQuantity, setTradeQuantity] = useState('');
  const [tradeSide, setTradeSide] = useState<'buy' | 'sell'>('buy');
  const [preHistoryData, setPreHistoryData] = useState<Record<string, OHLCVBar[]>>({});
  const [researchRange, setResearchRange] = useState<'scenario' | '1y-before' | '2y-before' | 'all'>('all');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ---- Reset scenario store on mount / scenarioId change ----
  useEffect(() => {
    scenarioStore.reset();
    setPageState('intro');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenarioId]);

  // Sync pageState from store ONLY when the loaded scenario matches this page
  useEffect(() => {
    if (scenarioStore.scenario?.id !== scenarioId) return;

    if (scenarioStore.playbackState === 'playing') setPageState('playing');
    else if (scenarioStore.playbackState === 'paused') setPageState('paused');
    else if (scenarioStore.playbackState === 'ended') setPageState('ended');
  }, [scenarioStore.playbackState, scenarioStore.scenario?.id, scenarioId]);

  // Redirect on end
  useEffect(() => {
    if (pageState === 'ended' && scenario) {
      const timeout = setTimeout(() => {
        router.push(`/scenarios/${scenarioId}/results`);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [pageState, scenario, scenarioId, router]);

  // Tick loop
  useEffect(() => {
    if (scenarioStore.playbackState !== 'playing') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const baseMs = (scenario?.timeStepSeconds ?? 2) * 1000;
    const ms = baseMs / scenarioStore.speed;

    intervalRef.current = setInterval(() => {
      scenarioStore.advanceDay();

      // Evaluate coach triggers after each day advance
      const ss = useScenarioStore.getState();
      const ps = usePortfolioStore.getState();
      if (ss.scenario?.coachMessages && ps.session) {
        coachStore.evaluateCoachTriggers({
          firedEventIds: ss.firedEvents.map((e) => e.headline),
          simulationDate: ss.simulationDate,
          portfolio: ps.session.portfolio,
          coachMessages: ss.scenario.coachMessages,
        });
      }
    }, ms);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [scenarioStore.playbackState, scenarioStore.speed, scenario, scenarioStore, coachStore]);

  const handleBeginScenario = useCallback(async () => {
    if (!scenario) return;

    // Show loading state while fetching real data
    setPageState('loading');

    // Create portfolio session
    portfolioStore.createSession(
      scenario.title,
      'scenario',
      scenario.startingCash,
      scenario.id,
    );

    // Fetch REAL historical data from API
    const priceData = await fetchRealPriceData(
      scenario.availableSymbols,
      scenario.historicalPeriod.startDate,
      scenario.historicalPeriod.endDate,
    );

    // Fetch 2 years of pre-scenario historical data for the Research tab
    const preStartDate = new Date(scenario.historicalPeriod.startDate);
    preStartDate.setFullYear(preStartDate.getFullYear() - 2);
    const preStart = preStartDate.toISOString().split('T')[0];
    const preEnd = scenario.historicalPeriod.startDate;
    const preData = await fetchRealPriceData(
      scenario.availableSymbols,
      preStart,
      preEnd,
    );
    setPreHistoryData(preData);

    // Load scenario into store with real data
    scenarioStore.loadScenario(scenario, priceData);
    setTradeSymbol(scenario.availableSymbols[0] ?? '');

    // Load fundamentals snapshot into market store
    const scenarioFundamentals =
      ('fundamentalsSnapshots' in scenario ? scenario.fundamentalsSnapshots : null) ?? SCENARIO_FUNDAMENTALS[scenarioId];
    if (scenarioFundamentals) {
      useMarketStore.getState().setFundamentals(scenarioFundamentals as Record<string, import('@/types').StockFundamentals>);
    }

    // Start tutorial if this is a tutorial scenario
    if (scenario.isTutorial) {
      useTutorialStore.getState().startTutorial();
    }
  }, [scenario, scenarioId, portfolioStore, scenarioStore]);

  const handleTrade = useCallback(() => {
    const qty = parseInt(tradeQuantity, 10);
    if (!tradeSymbol || isNaN(qty) || qty <= 0) return;

    try {
      portfolioStore.placeOrder({
        symbol: tradeSymbol,
        name: tradeSymbol,
        assetType: 'stock',
        side: tradeSide,
        type: 'market',
        quantity: qty,
      });
      setTradeQuantity('');
    } catch {
      // Not enough cash or no position to sell
    }
  }, [tradeSymbol, tradeQuantity, tradeSide, portfolioStore]);

  // Build mini price chart data for the selected symbol up to current dayIndex
  const miniChartData = useMemo(() => {
    if (!tradeSymbol) return [];
    const bars = scenarioStore.priceData[tradeSymbol];
    if (!bars || bars.length === 0) return [];
    const limit = Math.min(scenarioStore.dayIndex + 1, bars.length);
    return bars.slice(0, limit).map((bar) => ({
      date: bar.date,
      price: bar.close,
    }));
  }, [tradeSymbol, scenarioStore.priceData, scenarioStore.dayIndex]);

  // Build full price chart data for Research tab
  const researchChartData = useMemo(() => {
    if (!tradeSymbol) return [];
    const scenarioBars = scenarioStore.priceData[tradeSymbol] ?? [];
    const limit = Math.min(scenarioStore.dayIndex + 1, scenarioBars.length);
    const currentBars = scenarioBars.slice(0, limit);
    const preBars = preHistoryData[tradeSymbol] ?? [];

    // Combine pre-history + scenario data based on selected range
    let combinedBars: OHLCVBar[] = [];
    if (researchRange === 'scenario') {
      combinedBars = currentBars;
    } else if (researchRange === '1y-before') {
      const oneYearAgo = new Date(scenarioBars[0]?.date ?? '');
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
      const cutoff = oneYearAgo.toISOString().split('T')[0];
      combinedBars = [...preBars.filter(b => b.date >= cutoff), ...currentBars];
    } else if (researchRange === '2y-before') {
      combinedBars = [...preBars, ...currentBars];
    } else {
      // 'all' - show everything
      combinedBars = [...preBars, ...currentBars];
    }

    const scenarioStartDate = scenario?.historicalPeriod.startDate ?? '';

    return combinedBars.map((bar) => ({
      date: bar.date,
      open: bar.open,
      high: bar.high,
      low: bar.low,
      close: bar.close,
      volume: bar.volume,
      isPreHistory: bar.date < scenarioStartDate,
    }));
  }, [tradeSymbol, scenarioStore.priceData, scenarioStore.dayIndex, preHistoryData, researchRange, scenario]);

  // Not found
  if (!scenario) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <GlowCard glow="red" className="max-w-md text-center">
            <h2 className="text-xl font-bold text-white mb-2">
              Scenario Not Found
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              The scenario &quot;{scenarioId}&quot; does not exist.
            </p>
            <NeonButton onClick={() => router.push('/scenarios')}>
              Back to Scenarios
            </NeonButton>
          </GlowCard>
        </div>
      </AppShell>
    );
  }

  // ------ LOADING STATE ------
  if (pageState === 'loading') {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
          <LoadingSpinner size="lg" />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
            className="text-center"
          >
            <h2 className="text-xl font-bold text-white mb-2">
              Fetching Real Market Data
            </h2>
            <p className="text-cyan-400/70 text-sm font-mono">
              Loading historical prices for {scenario.availableSymbols.length} symbols...
            </p>
            <p className="text-gray-500 text-xs mt-2">
              {scenario.historicalPeriod.startDate} to {scenario.historicalPeriod.endDate}
            </p>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  // ------ INTRO STATE ------
  if (pageState === 'intro') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const briefingFundamentals: Record<string, import('@/types').StockFundamentals> | undefined =
      (('fundamentalsSnapshots' in scenario ? scenario.fundamentalsSnapshots : null) ?? SCENARIO_FUNDAMENTALS[scenarioId]) as any;

    return (
      <AppShell>
        <div className="p-6 lg:p-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          >
            <GlowCard
              glow={
                scenario.difficulty === 'easy'
                  ? 'green'
                  : scenario.difficulty === 'medium'
                    ? 'cyan'
                    : 'red'
              }
              className="p-6 lg:p-8"
            >
              {/* Difficulty badge */}
              <div className="flex items-center gap-3 mb-4">
                <CyberpunkBadge
                  label={scenario.difficulty}
                  variant={scenario.difficulty}
                />
                <span className="text-xs text-purple-400 font-mono">
                  +{scenario.xpReward} XP
                </span>
              </div>

              <h1 className="text-3xl font-bold text-white mb-2">
                {scenario.title}
              </h1>
              <p className="text-cyan-400/70 text-sm font-mono mb-4">
                {scenario.historicalPeriod.label} &middot;{' '}
                {scenario.historicalPeriod.startDate} to{' '}
                {scenario.historicalPeriod.endDate}
              </p>

              <p className="text-gray-300 leading-relaxed mb-6">
                {scenario.description}
              </p>

              {/* Scenario Briefing (education integration) */}
              {scenario.briefing && (
                <div className="mb-6">
                  <ScenarioBriefing
                    briefing={scenario.briefing}
                    fundamentals={briefingFundamentals}
                    symbols={scenario.availableSymbols}
                  />
                </div>
              )}

              {/* Available symbols */}
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  Available Symbols
                </h3>
                <div className="flex flex-wrap gap-2">
                  {scenario.availableSymbols.map((sym) => (
                    <span
                      key={sym}
                      className="px-3 py-1 text-xs font-mono rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    >
                      {sym}
                    </span>
                  ))}
                </div>
              </div>

              {/* Starting cash */}
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                  Starting Cash
                </h3>
                <p className="text-2xl font-bold text-emerald-400 tabular-nums">
                  {formatCurrency(scenario.startingCash)}
                </p>
              </div>

              <NeonButton size="lg" onClick={handleBeginScenario}>
                Begin Scenario
              </NeonButton>
            </GlowCard>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  // ------ PLAYING / PAUSED STATE ------
  const session = portfolioStore.session;
  const portfolio = session?.portfolio;
  const totalDays = Math.max(
    ...Object.values(scenarioStore.priceData).map((b) => b.length),
    1,
  );
  const progress = totalDays > 0 ? scenarioStore.dayIndex / totalDays : 0;

  const TABS: { key: GameTab; label: string }[] = [
    { key: 'portfolio', label: 'Portfolio' },
    { key: 'charts', label: 'Charts' },
    { key: 'research', label: 'Research' },
  ];

  return (
    <AppShell>
      <div className="relative p-4 lg:p-6 max-w-7xl mx-auto flex flex-col gap-4 min-h-[calc(100vh-3.5rem)]">
        {/* Top control bar */}
        <GlowCard glow="cyan" className="p-3">
          <div className="flex flex-wrap items-center gap-4">
            {/* Simulation date */}
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-gray-500">
                Simulation Date
              </span>
              <p className="text-lg font-mono font-bold text-white truncate">
                {scenarioStore.simulationDate || 'Loading...'}
              </p>
            </div>

            {/* Play / Pause */}
            <NeonButton
              variant={
                scenarioStore.playbackState === 'playing' ? 'danger' : 'success'
              }
              size="sm"
              onClick={() =>
                scenarioStore.playbackState === 'playing'
                  ? scenarioStore.pause()
                  : scenarioStore.play()
              }
            >
              {scenarioStore.playbackState === 'playing' ? 'Pause' : 'Play'}
            </NeonButton>

            {/* Speed selector */}
            <div className="flex items-center gap-1">
              {SPEEDS.map((spd) => (
                <button
                  key={spd}
                  onClick={() => scenarioStore.setSpeed(spd)}
                  className={cn(
                    'px-2.5 py-1 text-xs font-mono rounded border transition-all',
                    scenarioStore.speed === spd
                      ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                      : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300',
                  )}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Progress */}
            <div className="w-48">
              <ProgressBar value={progress} color="cyan" showPercent />
            </div>
          </div>
        </GlowCard>

        {/* Tab navigation */}
        <div className="flex gap-1 border-b border-white/10 pb-0">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-t-lg transition-all border border-b-0',
                activeTab === tab.key
                  ? 'bg-white/[0.04] text-cyan-400 border-cyan-500/30'
                  : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:bg-white/[0.02]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Left panel: Tab content */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              {/* ===== PORTFOLIO TAB ===== */}
              {activeTab === 'portfolio' && (
                <motion.div
                  key="portfolio"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                >
                  <GlowCard glow="green" className="p-4">
                    <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">
                      Portfolio Overview
                    </h2>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase">
                          Total Value
                        </span>
                        <p className="text-lg font-bold text-white tabular-nums">
                          {formatCurrency(portfolio?.totalValue ?? 0)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase">
                          Cash
                        </span>
                        <p className="text-lg font-bold text-emerald-400 tabular-nums">
                          {formatCurrency(portfolio?.cash ?? 0)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase">
                          P&L
                        </span>
                        <p
                          className={cn(
                            'text-lg font-bold tabular-nums',
                            (portfolio?.totalPnL ?? 0) >= 0
                              ? 'text-emerald-400'
                              : 'text-rose-400',
                          )}
                        >
                          {formatCurrency(portfolio?.totalPnL ?? 0)} (
                          {formatPercent(portfolio?.totalPnLPercent ?? 0)})
                        </p>
                      </div>
                    </div>

                    {/* Positions */}
                    {portfolio && portfolio.positions.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-white/5">
                              <th className="text-left py-2 pr-4">Symbol</th>
                              <th className="text-right py-2 pr-4">Qty</th>
                              <th className="text-right py-2 pr-4">Price</th>
                              <th className="text-right py-2 pr-4">Value</th>
                              <th className="text-right py-2">P&L</th>
                            </tr>
                          </thead>
                          <tbody>
                            {portfolio.positions.map((pos) => (
                              <tr
                                key={pos.symbol}
                                className="border-b border-white/5 hover:bg-white/[0.02] cursor-pointer"
                                onClick={() => setTradeSymbol(pos.symbol)}
                              >
                                <td className="py-2 pr-4 font-mono font-medium text-cyan-400">
                                  {pos.symbol}
                                </td>
                                <td className="py-2 pr-4 text-right text-gray-300 tabular-nums">
                                  {pos.quantity}
                                </td>
                                <td className="py-2 pr-4 text-right text-gray-300 tabular-nums">
                                  {formatCurrency(pos.currentPrice)}
                                </td>
                                <td className="py-2 pr-4 text-right text-gray-300 tabular-nums">
                                  {formatCurrency(pos.marketValue)}
                                </td>
                                <td
                                  className={cn(
                                    'py-2 text-right tabular-nums font-medium',
                                    pos.unrealizedPnL >= 0
                                      ? 'text-emerald-400'
                                      : 'text-rose-400',
                                  )}
                                >
                                  {formatPercent(pos.unrealizedPnLPercent)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 italic">
                        No open positions. Place your first trade!
                      </p>
                    )}
                  </GlowCard>
                </motion.div>
              )}

              {/* ===== CHARTS TAB ===== */}
              {activeTab === 'charts' && (
                <motion.div
                  key="charts"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                >
                  <SimulationDashboard className="p-4" />
                </motion.div>
              )}

              {/* ===== RESEARCH TAB ===== */}
              {activeTab === 'research' && (
                <motion.div
                  key="research"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                  className="space-y-4"
                >
                  {/* Symbol selector + time range for research */}
                  <GlowCard glow="cyan" className="p-4">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <h2 className="text-xs uppercase tracking-wider text-gray-500">
                          Research
                        </h2>
                        <select
                          value={tradeSymbol}
                          onChange={(e) => setTradeSymbol(e.target.value)}
                          className="bg-[#0a0a14] border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white font-mono focus:border-cyan-500/50 focus:outline-none"
                        >
                          {scenario.availableSymbols.map((sym) => (
                            <option key={sym} value={sym}>
                              {sym}
                            </option>
                          ))}
                        </select>
                      </div>
                      {/* Time range tabs */}
                      <div className="flex items-center gap-1">
                        {([
                          ['scenario', 'Scenario'],
                          ['1y-before', '+1Y History'],
                          ['2y-before', '+2Y History'],
                          ['all', 'All'],
                        ] as const).map(([key, label]) => (
                          <button
                            key={key}
                            onClick={() => setResearchRange(key)}
                            className={cn(
                              'px-2.5 py-1 text-[10px] font-mono rounded border transition-all',
                              researchRange === key
                                ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                                : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300',
                            )}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Historical stats bar */}
                    {researchChartData.length > 0 && (() => {
                      const closes = researchChartData.map(d => d.close);
                      const allTimeHigh = Math.max(...closes);
                      const allTimeLow = Math.min(...closes);
                      const firstClose = closes[0];
                      const lastClose = closes[closes.length - 1];
                      const totalChange = firstClose > 0 ? ((lastClose - firstClose) / firstClose) * 100 : 0;
                      const preHistCount = researchChartData.filter(d => d.isPreHistory).length;
                      const scenarioCount = researchChartData.length - preHistCount;
                      return (
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs">
                          <span className="text-gray-500">
                            Period High: <span className="text-emerald-400 font-mono">{formatCurrency(allTimeHigh)}</span>
                          </span>
                          <span className="text-gray-500">
                            Period Low: <span className="text-rose-400 font-mono">{formatCurrency(allTimeLow)}</span>
                          </span>
                          <span className="text-gray-500">
                            Change: <span className={cn('font-mono', totalChange >= 0 ? 'text-emerald-400' : 'text-rose-400')}>{formatPercent(totalChange)}</span>
                          </span>
                          {preHistCount > 0 && (
                            <span className="text-gray-600">
                              {preHistCount} pre-scenario days + {scenarioCount} scenario days
                            </span>
                          )}
                        </div>
                      );
                    })()}

                    {/* Historical price line chart */}
                    {researchChartData.length > 0 ? (
                      <div className="w-full h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={researchChartData}
                            margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient
                                id="researchGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="#00f0ff"
                                  stopOpacity={0.25}
                                />
                                <stop
                                  offset="100%"
                                  stopColor="#00f0ff"
                                  stopOpacity={0.02}
                                />
                              </linearGradient>
                            </defs>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#ffffff10"
                              vertical={false}
                            />
                            <XAxis
                              dataKey="date"
                              tickFormatter={(d: string) => {
                                const dt = new Date(d + 'T00:00:00');
                                return dt.toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                });
                              }}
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
                              tickFormatter={(v: number) =>
                                `$${v.toFixed(0)}`
                              }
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
                              labelFormatter={(label) => {
                                const dt = new Date(label + 'T00:00:00');
                                return dt.toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                });
                              }}
                              formatter={(value: any) => [
                                `$${value.toFixed(2)}`,
                                'Close',
                              ]}
                            />
                            <Area
                              type="monotone"
                              dataKey="close"
                              stroke="#00f0ff"
                              strokeWidth={2}
                              fill="url(#researchGradient)"
                              dot={false}
                              activeDot={{
                                r: 4,
                                fill: '#00f0ff',
                                stroke: '#0d0d1a',
                                strokeWidth: 2,
                              }}
                            />
                            {/* Scenario start marker */}
                            {researchChartData.some(d => d.isPreHistory) && scenario && (
                              <ReferenceLine
                                x={scenario.historicalPeriod.startDate}
                                stroke="#ffd700"
                                strokeDasharray="4 4"
                                strokeWidth={1.5}
                                label={{
                                  value: 'Scenario Start',
                                  position: 'top',
                                  fill: '#ffd700',
                                  fontSize: 10,
                                  fontWeight: 'bold',
                                }}
                              />
                            )}
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-48 text-gray-500 text-sm">
                        No price data available for {tradeSymbol}
                      </div>
                    )}

                    {/* Volume info */}
                    {researchChartData.length > 0 && (
                      <div className="mt-3 flex items-center gap-6 text-xs text-gray-400">
                        <span>
                          Open:{' '}
                          <span className="text-white font-mono">
                            {formatCurrency(
                              researchChartData[researchChartData.length - 1]
                                ?.open ?? 0,
                            )}
                          </span>
                        </span>
                        <span>
                          High:{' '}
                          <span className="text-emerald-400 font-mono">
                            {formatCurrency(
                              researchChartData[researchChartData.length - 1]
                                ?.high ?? 0,
                            )}
                          </span>
                        </span>
                        <span>
                          Low:{' '}
                          <span className="text-rose-400 font-mono">
                            {formatCurrency(
                              researchChartData[researchChartData.length - 1]
                                ?.low ?? 0,
                            )}
                          </span>
                        </span>
                        <span>
                          Close:{' '}
                          <span className="text-cyan-400 font-mono">
                            {formatCurrency(
                              researchChartData[researchChartData.length - 1]
                                ?.close ?? 0,
                            )}
                          </span>
                        </span>
                      </div>
                    )}
                  </GlowCard>

                  {/* Fundamentals panel for researched symbol */}
                  {tradeSymbol && fundamentals[tradeSymbol] && (
                    <FundamentalsPanel
                      fundamentals={fundamentals[tradeSymbol]}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right sidebar: Price chart + Trade panel + Events */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Mini price chart for selected symbol */}
            {miniChartData.length > 1 && (
              <GlowCard glow="cyan" className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs uppercase tracking-wider text-gray-500">
                    {tradeSymbol} Price
                  </h3>
                  {miniChartData.length > 0 && (
                    <span className="text-xs font-mono text-cyan-400">
                      {formatCurrency(
                        miniChartData[miniChartData.length - 1]?.price ?? 0,
                      )}
                    </span>
                  )}
                </div>
                <div className="w-full h-28">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={miniChartData}
                      margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="miniGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#00f0ff"
                            stopOpacity={0.2}
                          />
                          <stop
                            offset="100%"
                            stopColor="#00f0ff"
                            stopOpacity={0.01}
                          />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke="#00f0ff"
                        strokeWidth={1.5}
                        fill="url(#miniGradient)"
                        dot={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0d0d1a',
                          border: '1px solid #1a1a2e',
                          borderRadius: '6px',
                          color: '#fff',
                          fontSize: '11px',
                          padding: '4px 8px',
                        }}
                        labelFormatter={(label) => String(label)}
                        formatter={(value: any) => [
                          `$${value.toFixed(2)}`,
                          '',
                        ]}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlowCard>
            )}

            {/* Fundamentals panel for selected symbol (compact, in sidebar) */}
            {activeTab !== 'research' &&
              tradeSymbol &&
              fundamentals[tradeSymbol] && (
                <FundamentalsPanel
                  fundamentals={fundamentals[tradeSymbol]}
                  compact
                />
              )}

            {/* Quick Trade */}
            <GlowCard glow="purple" className="p-4">
              <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">
                Quick Trade
              </h2>

              {/* Symbol select */}
              <div className="mb-3">
                <label className="text-[10px] uppercase text-gray-500 mb-1 block">
                  Symbol
                </label>
                <select
                  value={tradeSymbol}
                  onChange={(e) => setTradeSymbol(e.target.value)}
                  className="w-full bg-[#0a0a14] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-cyan-500/50 focus:outline-none"
                >
                  {scenario.availableSymbols.map((sym) => (
                    <option key={sym} value={sym}>
                      {sym}{' '}
                      {quotes[sym]
                        ? `- ${formatCurrency(quotes[sym].price)}`
                        : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Buy/Sell toggle */}
              <div className="mb-3 flex gap-2">
                <button
                  onClick={() => setTradeSide('buy')}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium border transition-all',
                    tradeSide === 'buy'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40'
                      : 'bg-transparent text-gray-500 border-gray-700',
                  )}
                >
                  Buy
                </button>
                <button
                  onClick={() => setTradeSide('sell')}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium border transition-all',
                    tradeSide === 'sell'
                      ? 'bg-rose-500/15 text-rose-400 border-rose-500/40'
                      : 'bg-transparent text-gray-500 border-gray-700',
                  )}
                >
                  Sell
                </button>
              </div>

              {/* Quantity */}
              <div className="mb-4">
                <label className="text-[10px] uppercase text-gray-500 mb-1 block">
                  Quantity
                </label>
                <input
                  type="number"
                  min={1}
                  value={tradeQuantity}
                  onChange={(e) => setTradeQuantity(e.target.value)}
                  placeholder="0"
                  className="w-full bg-[#0a0a14] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white tabular-nums font-mono focus:border-cyan-500/50 focus:outline-none placeholder:text-gray-600"
                />
              </div>

              {/* Estimated cost */}
              {tradeSymbol && quotes[tradeSymbol] && tradeQuantity && (
                <div className="mb-4 p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] uppercase text-gray-500">
                    Estimated {tradeSide === 'buy' ? 'Cost' : 'Proceeds'}
                  </span>
                  <p className="text-sm font-medium text-white tabular-nums">
                    {formatCurrency(
                      quotes[tradeSymbol].price *
                        (parseInt(tradeQuantity, 10) || 0),
                    )}
                  </p>
                </div>
              )}

              <NeonButton
                variant={tradeSide === 'buy' ? 'success' : 'danger'}
                size="md"
                className="w-full"
                onClick={handleTrade}
                disabled={
                  !tradeSymbol ||
                  !tradeQuantity ||
                  parseInt(tradeQuantity, 10) <= 0
                }
              >
                {tradeSide === 'buy' ? 'Buy' : 'Sell'} Market Order
              </NeonButton>
            </GlowCard>

            {/* Event log */}
            <GlowCard
              glow="none"
              className="p-4 flex-1 max-h-64 overflow-y-auto"
            >
              <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">
                Event Feed
              </h2>
              <AnimatePresence mode="popLayout">
                {scenarioStore.firedEvents.length > 0 ? (
                  [...scenarioStore.firedEvents].reverse().map((evt, i) => (
                    <motion.div
                      key={`${evt.triggerDate}-${i}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-3 last:mb-0"
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={cn(
                            'w-1.5 h-1.5 rounded-full',
                            evt.impact === 'positive'
                              ? 'bg-emerald-400'
                              : evt.impact === 'negative'
                                ? 'bg-rose-400'
                                : 'bg-gray-400',
                          )}
                        />
                        <span className="text-[10px] font-mono text-gray-500">
                          {evt.triggerDate}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-white">
                        {evt.headline}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {evt.description}
                      </p>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-sm text-gray-600 italic">
                    No events yet. Start the simulation to see market events.
                  </p>
                )}
              </AnimatePresence>
            </GlowCard>
          </div>
        </div>

        {/* Coach card - absolutely positioned bottom-right */}
        <div className="absolute bottom-6 right-6 z-40">
          <CoachCard
            message={coachStore.activeMessage}
            onDismiss={() => coachStore.dismissMessage()}
          />
        </div>

        {/* Tutorial overlay for tutorial scenarios */}
        {scenario.isTutorial && <TutorialOverlay />}
      </div>
    </AppShell>
  );
}
