'use client';

import { useState, useEffect, useRef, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScenarioBriefing } from '@/components/education/ScenarioBriefing';
import { FundamentalsPanel } from '@/components/education/FundamentalsPanel';
import { CoachCard } from '@/components/education/CoachCard';
import { TutorialOverlay } from '@/components/tutorial/TutorialOverlay';
import { SCENARIOS as SCENARIOS_V2 } from '@/data/scenarios/index';
import { SCENARIOS as SCENARIOS_V1 } from '@/data/scenarios';
import { SCENARIO_FUNDAMENTALS } from '@/data/fundamentals-snapshots';
import { useScenarioStore } from '@/stores/useScenarioStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';
import { useCoachStore } from '@/stores/useCoachStore';
import { useTutorialStore } from '@/stores/useTutorialStore';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { PlaybackSpeed, OHLCVBar } from '@/types';

type PageState = 'intro' | 'playing' | 'paused' | 'ended';

const SPEEDS: PlaybackSpeed[] = [1, 2, 5, 10];

/** Look up a scenario by ID across both data files */
function findScenario(id: string) {
  return SCENARIOS_V2.find((s) => s.id === id) ?? SCENARIOS_V1.find((s) => s.id === id);
}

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
  const [tradeSymbol, setTradeSymbol] = useState('');
  const [tradeQuantity, setTradeQuantity] = useState('');
  const [tradeSide, setTradeSide] = useState<'buy' | 'sell'>('buy');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ---- BUG FIX: Reset scenario store on mount / scenarioId change ----
  // This prevents stale playbackState from a previous scenario from
  // auto-advancing pageState to 'playing' or 'ended'.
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
        router.push(`/scenarios/${scenario.id}/results`);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [pageState, scenario, router]);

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

  const handleBeginScenario = useCallback(() => {
    if (!scenario) return;

    // Create portfolio session
    portfolioStore.createSession(
      scenario.title,
      'scenario',
      scenario.startingCash,
      scenario.id,
    );

    // Generate mock price data
    const mockData = generateMockPriceData(
      scenario.availableSymbols,
      scenario.historicalPeriod.startDate,
      scenario.historicalPeriod.endDate,
    );

    // Load scenario into store
    scenarioStore.loadScenario(scenario, mockData);
    setTradeSymbol(scenario.availableSymbols[0] ?? '');

    // Load fundamentals snapshot into market store
    const scenarioFundamentals =
      scenario.fundamentalsSnapshots ?? SCENARIO_FUNDAMENTALS[scenarioId];
    if (scenarioFundamentals) {
      useMarketStore.getState().setFundamentals(scenarioFundamentals);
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

  // ------ INTRO STATE ------
  if (pageState === 'intro') {
    const briefingFundamentals =
      scenario.fundamentalsSnapshots ?? SCENARIO_FUNDAMENTALS[scenarioId];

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

        {/* Main area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Left: Portfolio view */}
          <div className="lg:col-span-3 flex flex-col gap-4">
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
                          className="border-b border-white/5 hover:bg-white/[0.02]"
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
          </div>

          {/* Right: Trade panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Fundamentals panel for selected symbol */}
            {tradeSymbol && fundamentals[tradeSymbol] && (
              <FundamentalsPanel
                fundamentals={fundamentals[tradeSymbol]}
                compact
              />
            )}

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
            <GlowCard glow="none" className="p-4 flex-1 max-h-64 overflow-y-auto">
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
