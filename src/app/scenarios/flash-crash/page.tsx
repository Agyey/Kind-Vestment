'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';

// ---- Types ----
type Difficulty = 'flash-dip' | 'mini-crash' | 'black-swan';
type Phase = 'setup' | 'calm' | 'crash' | 'aftermath' | 'results';

interface TickData {
  time: number; // ms elapsed
  price: number;
  percentChange: number;
}

interface TradeAction {
  type: 'buy' | 'sell';
  price: number;
  amount: number;
  time: number;
}

interface DifficultyConfig {
  label: string;
  dropPercent: number;
  calmDurationMs: number;
  crashDurationMs: number;
  aftermathDurationMs: number;
  description: string;
  color: 'green' | 'cyan' | 'red';
}

const DIFFICULTIES: Record<Difficulty, DifficultyConfig> = {
  'flash-dip': {
    label: 'Flash Dip',
    dropPercent: 10,
    calmDurationMs: 8000,
    crashDurationMs: 3000,
    aftermathDurationMs: 10000,
    description: 'A brief -10% dip. Good for practicing quick reactions.',
    color: 'green',
  },
  'mini-crash': {
    label: 'Mini Crash',
    dropPercent: 20,
    calmDurationMs: 6000,
    crashDurationMs: 3000,
    aftermathDurationMs: 12000,
    description: 'A sharp -20% crash. Can you keep your cool?',
    color: 'cyan',
  },
  'black-swan': {
    label: 'Black Swan',
    dropPercent: 30,
    calmDurationMs: 5000,
    crashDurationMs: 3000,
    aftermathDurationMs: 15000,
    description: 'A devastating -30% collapse. Only the fearless survive.',
    color: 'red',
  },
};

const TICK_INTERVAL = 100; // ms
const STARTING_PRICE = 100;
const STARTING_CASH = 50_000;
const STARTING_SHARES = 200;

// ---- Price generation helpers ----
function generateCalmTick(prevPrice: number): number {
  const drift = (Math.random() - 0.48) * 0.15;
  return Math.max(1, prevPrice + drift);
}

function generateCrashTick(
  prevPrice: number,
  elapsed: number,
  totalDuration: number,
  totalDrop: number,
  startPrice: number,
): number {
  const progress = elapsed / totalDuration;
  const targetPrice = startPrice * (1 - (totalDrop / 100) * progress);
  const noise = (Math.random() - 0.5) * 0.3;
  const pull = (targetPrice - prevPrice) * 0.15;
  return Math.max(1, prevPrice + pull + noise);
}

function generateAftermathTick(
  prevPrice: number,
  elapsed: number,
  totalDuration: number,
  crashBottom: number,
  startPrice: number,
): number {
  const recoveryTarget = crashBottom + (startPrice - crashBottom) * 0.4;
  const progress = elapsed / totalDuration;
  const target = crashBottom + (recoveryTarget - crashBottom) * Math.sqrt(progress);
  const noise = (Math.random() - 0.5) * 0.4;
  const pull = (target - prevPrice) * 0.05;
  return Math.max(1, prevPrice + pull + noise);
}

// ---- Score calculation ----
function calculateScore(
  startingValue: number,
  finalValue: number,
  reactionTimeMs: number | null,
  trades: TradeAction[],
): { score: number; grade: string; breakdown: Record<string, number> } {
  const capitalPreserved = finalValue / startingValue;
  const capitalScore = Math.min(100, Math.max(0, capitalPreserved * 100));

  let reactionScore = 0;
  if (reactionTimeMs !== null) {
    if (reactionTimeMs < 2000) reactionScore = 100;
    else if (reactionTimeMs < 5000) reactionScore = 80;
    else if (reactionTimeMs < 10000) reactionScore = 50;
    else reactionScore = 20;
  }

  const tradeScore = Math.min(100, trades.length * 15);

  const overall = capitalScore * 0.5 + reactionScore * 0.3 + tradeScore * 0.2;
  let grade = 'F';
  if (overall >= 90) grade = 'S';
  else if (overall >= 80) grade = 'A';
  else if (overall >= 65) grade = 'B';
  else if (overall >= 50) grade = 'C';
  else if (overall >= 35) grade = 'D';

  return {
    score: Math.round(overall),
    grade,
    breakdown: {
      capitalPreservation: Math.round(capitalScore),
      reactionTime: Math.round(reactionScore),
      tradingActivity: Math.round(tradeScore),
    },
  };
}

// ---- Component ----
export default function FlashCrashPage() {
  const [difficulty, setDifficulty] = useState<Difficulty>('flash-dip');
  const [phase, setPhase] = useState<Phase>('setup');
  const [ticks, setTicks] = useState<TickData[]>([]);
  const [cash, setCash] = useState(STARTING_CASH);
  const [shares, setShares] = useState(STARTING_SHARES);
  const [trades, setTrades] = useState<TradeAction[]>([]);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [shakeScreen, setShakeScreen] = useState(false);
  const [redFlash, setRedFlash] = useState(false);

  const phaseRef = useRef<Phase>('setup');
  const ticksRef = useRef<TickData[]>([]);
  const phaseStartRef = useRef(0);
  const crashStartPriceRef = useRef(STARTING_PRICE);
  const crashBottomRef = useRef(STARTING_PRICE);
  const crashStartTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const config = DIFFICULTIES[difficulty];
  const currentPrice = ticks.length > 0 ? ticks[ticks.length - 1].price : STARTING_PRICE;
  const portfolioValue = cash + shares * currentPrice;
  const startingValue = STARTING_CASH + STARTING_SHARES * STARTING_PRICE;

  const stopSimulation = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startSimulation = useCallback(() => {
    const initialTick: TickData = { time: 0, price: STARTING_PRICE, percentChange: 0 };
    setTicks([initialTick]);
    ticksRef.current = [initialTick];
    setCash(STARTING_CASH);
    setShares(STARTING_SHARES);
    setTrades([]);
    setReactionTime(null);
    setShakeScreen(false);
    setRedFlash(false);

    phaseRef.current = 'calm';
    setPhase('calm');
    phaseStartRef.current = Date.now();
    crashStartPriceRef.current = STARTING_PRICE;
    crashStartTimeRef.current = null;

    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const phaseElapsed = now - phaseStartRef.current;
      const prev = ticksRef.current[ticksRef.current.length - 1];
      let newPrice = prev.price;

      if (phaseRef.current === 'calm') {
        newPrice = generateCalmTick(prev.price);
        if (phaseElapsed >= config.calmDurationMs) {
          phaseRef.current = 'crash';
          phaseStartRef.current = now;
          crashStartPriceRef.current = prev.price;
          crashStartTimeRef.current = now;
          setPhase('crash');
          setShakeScreen(true);
          setRedFlash(true);
          setTimeout(() => setShakeScreen(false), 2000);
        }
      } else if (phaseRef.current === 'crash') {
        newPrice = generateCrashTick(
          prev.price,
          phaseElapsed,
          config.crashDurationMs,
          config.dropPercent,
          crashStartPriceRef.current,
        );
        if (phaseElapsed >= config.crashDurationMs) {
          phaseRef.current = 'aftermath';
          phaseStartRef.current = now;
          crashBottomRef.current = newPrice;
          setPhase('aftermath');
          setRedFlash(false);
        }
      } else if (phaseRef.current === 'aftermath') {
        newPrice = generateAftermathTick(
          prev.price,
          phaseElapsed,
          config.aftermathDurationMs,
          crashBottomRef.current,
          crashStartPriceRef.current,
        );
        if (phaseElapsed >= config.aftermathDurationMs) {
          phaseRef.current = 'results';
          setPhase('results');
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
        }
      }

      const totalElapsed = ticksRef.current.length * TICK_INTERVAL;
      const pctChange = ((newPrice - STARTING_PRICE) / STARTING_PRICE) * 100;
      const tick: TickData = { time: totalElapsed, price: newPrice, percentChange: pctChange };
      ticksRef.current = [...ticksRef.current, tick];
      setTicks((t) => [...t, tick]);
    }, TICK_INTERVAL);
  }, [config, stopSimulation]);

  useEffect(() => {
    return () => stopSimulation();
  }, [stopSimulation]);

  const executeTrade = useCallback(
    (type: 'buy' | 'sell', amount: number) => {
      const price = ticksRef.current[ticksRef.current.length - 1]?.price ?? STARTING_PRICE;

      if (type === 'buy') {
        const cost = price * amount;
        if (cost > cash) return;
        setCash((c) => c - cost);
        setShares((s) => s + amount);
      } else {
        if (amount > shares) return;
        const proceeds = price * amount;
        setCash((c) => c + proceeds);
        setShares((s) => s - amount);
      }

      const elapsed = ticksRef.current.length * TICK_INTERVAL;
      const trade: TradeAction = { type, price, amount, time: elapsed };
      setTrades((t) => [...t, trade]);

      // Track reaction time: first trade after crash starts
      if (
        reactionTime === null &&
        crashStartTimeRef.current !== null &&
        (phaseRef.current === 'crash' || phaseRef.current === 'aftermath')
      ) {
        setReactionTime(Date.now() - crashStartTimeRef.current);
      }
    },
    [cash, shares, reactionTime],
  );

  // Chart SVG rendering
  const chartWidth = 600;
  const chartHeight = 200;
  const pricePoints = ticks.map((t, i) => {
    const x = (i / Math.max(1, ticks.length - 1)) * chartWidth;
    const minP = Math.min(...ticks.map((t) => t.price));
    const maxP = Math.max(...ticks.map((t) => t.price));
    const range = maxP - minP || 1;
    const y = chartHeight - ((t.price - minP) / range) * (chartHeight - 20) - 10;
    return `${x},${y}`;
  });
  const polyline = pricePoints.join(' ');

  const elapsedSec = (ticks.length * TICK_INTERVAL) / 1000;

  const result =
    phase === 'results'
      ? calculateScore(startingValue, portfolioValue, reactionTime, trades)
      : null;

  return (
    <AppShell>
      <div
        className={cn(
          'p-6 lg:p-10 max-w-5xl mx-auto transition-transform',
          shakeScreen && 'animate-[shake_0.5s_ease-in-out_infinite]',
        )}
      >
        {/* Red flash overlay */}
        <AnimatePresence>
          {redFlash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' as const }}
              className="fixed inset-0 z-[100] bg-red-600 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Flash Crash Simulator
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            React in real-time to sudden market drops. Every millisecond counts.
          </p>
        </motion.div>

        {/* Setup Phase */}
        {phase === 'setup' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
            className="mt-8 space-y-6"
          >
            <h2 className="text-lg font-semibold text-white">Choose Difficulty</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(Object.entries(DIFFICULTIES) as [Difficulty, DifficultyConfig][]).map(
                ([key, cfg]) => (
                  <GlowCard
                    key={key}
                    glow={cfg.color}
                    onClick={() => setDifficulty(key)}
                    className={cn(
                      'cursor-pointer transition-all',
                      difficulty === key && 'ring-2 ring-cyan-400',
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <CyberpunkBadge
                        label={cfg.label}
                        variant={
                          key === 'flash-dip' ? 'easy' : key === 'mini-crash' ? 'medium' : 'hard'
                        }
                        size="sm"
                      />
                      <span className="text-sm font-mono text-red-400">-{cfg.dropPercent}%</span>
                    </div>
                    <p className="text-sm text-gray-400">{cfg.description}</p>
                  </GlowCard>
                ),
              )}
            </div>

            <div className="mt-6">
              <GlowCard glow="cyan">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Starting Portfolio</p>
                    <p className="text-lg font-semibold text-white">
                      {formatCurrency(startingValue)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatCurrency(STARTING_CASH)} cash + {STARTING_SHARES} shares @{' '}
                      {formatCurrency(STARTING_PRICE)}
                    </p>
                  </div>
                  <NeonButton onClick={startSimulation}>Start Simulation</NeonButton>
                </div>
              </GlowCard>
            </div>
          </motion.div>
        )}

        {/* Active Simulation */}
        {(phase === 'calm' || phase === 'crash' || phase === 'aftermath') && (
          <div className="mt-6 space-y-4">
            {/* Status bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CyberpunkBadge
                  label={phase === 'calm' ? 'STEADY' : phase === 'crash' ? 'CRASH!' : 'RECOVERY'}
                  variant={phase === 'calm' ? 'easy' : phase === 'crash' ? 'hard' : 'medium'}
                  size="sm"
                />
                <span className="text-sm font-mono text-gray-400">
                  {elapsedSec.toFixed(1)}s elapsed
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    'text-2xl font-bold font-mono tabular-nums',
                    currentPrice >= STARTING_PRICE ? 'text-emerald-400' : 'text-red-400',
                  )}
                >
                  {formatCurrency(currentPrice)}
                </span>
                <span
                  className={cn(
                    'text-sm font-mono',
                    ticks.length > 0 && ticks[ticks.length - 1].percentChange >= 0
                      ? 'text-emerald-400'
                      : 'text-red-400',
                  )}
                >
                  {ticks.length > 0
                    ? formatPercent(ticks[ticks.length - 1].percentChange)
                    : '+0.00%'}
                </span>
              </div>
            </div>

            {/* Chart */}
            <GlowCard glow={phase === 'crash' ? 'red' : 'cyan'}>
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-48"
                preserveAspectRatio="none"
              >
                {ticks.length > 1 && (
                  <polyline
                    points={polyline}
                    fill="none"
                    stroke={phase === 'crash' ? '#ef4444' : '#22d3ee'}
                    strokeWidth="2"
                  />
                )}
              </svg>
            </GlowCard>

            {/* Portfolio info */}
            <div className="grid grid-cols-3 gap-3">
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Cash</p>
                <p className="text-lg font-semibold text-white tabular-nums">
                  {formatCurrency(cash)}
                </p>
              </GlowCard>
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Shares</p>
                <p className="text-lg font-semibold text-white tabular-nums">{shares}</p>
              </GlowCard>
              <GlowCard glow={portfolioValue >= startingValue ? 'green' : 'red'}>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Portfolio</p>
                <p className="text-lg font-semibold text-white tabular-nums">
                  {formatCurrency(portfolioValue)}
                </p>
              </GlowCard>
            </div>

            {/* Trade buttons */}
            <div className="flex gap-3">
              <NeonButton
                className="flex-1"
                onClick={() => executeTrade('sell', 50)}
                disabled={shares < 50}
              >
                Sell 50 Shares
              </NeonButton>
              <NeonButton
                className="flex-1"
                onClick={() => executeTrade('sell', shares)}
                disabled={shares === 0}
              >
                Sell All
              </NeonButton>
              <NeonButton
                className="flex-1"
                onClick={() => {
                  const canBuy = Math.floor(cash / currentPrice);
                  if (canBuy > 0) executeTrade('buy', Math.min(50, canBuy));
                }}
                disabled={cash < currentPrice}
              >
                Buy 50 Shares
              </NeonButton>
              <NeonButton
                className="flex-1"
                onClick={() => {
                  const canBuy = Math.floor(cash / currentPrice);
                  if (canBuy > 0) executeTrade('buy', canBuy);
                }}
                disabled={cash < currentPrice}
              >
                Buy Max
              </NeonButton>
            </div>

            {/* Reaction timer */}
            {phase !== 'calm' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
                className="text-center"
              >
                {reactionTime !== null ? (
                  <p className="text-sm text-cyan-400">
                    Reaction time: <span className="font-mono font-bold">{(reactionTime / 1000).toFixed(2)}s</span>
                  </p>
                ) : (
                  <p className="text-sm text-yellow-400 animate-pulse">
                    Make a trade to record your reaction time!
                  </p>
                )}
              </motion.div>
            )}
          </div>
        )}

        {/* Results Phase */}
        {phase === 'results' && result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="mt-8 space-y-6"
          >
            <GlowCard glow={result.grade === 'S' || result.grade === 'A' ? 'green' : 'cyan'}>
              <div className="text-center py-6">
                <p className="text-6xl font-bold text-white">{result.grade}</p>
                <p className="text-2xl font-semibold text-cyan-400 mt-2">
                  Score: {result.score}/100
                </p>
                <p className="text-gray-400 mt-1">
                  {config.label} completed
                </p>
              </div>
            </GlowCard>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Capital Preserved
                </p>
                <p className="text-lg font-semibold text-white">
                  {result.breakdown.capitalPreservation}/100
                </p>
                <ProgressBar value={result.breakdown.capitalPreservation / 100} />
              </GlowCard>
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Reaction Time
                </p>
                <p className="text-lg font-semibold text-white">
                  {result.breakdown.reactionTime}/100
                </p>
                <ProgressBar value={result.breakdown.reactionTime / 100} />
              </GlowCard>
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Trading Activity
                </p>
                <p className="text-lg font-semibold text-white">
                  {result.breakdown.tradingActivity}/100
                </p>
                <ProgressBar value={result.breakdown.tradingActivity / 100} />
              </GlowCard>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Final Value</p>
                <p className="text-lg font-semibold text-white">{formatCurrency(portfolioValue)}</p>
                <p
                  className={cn(
                    'text-sm',
                    portfolioValue >= startingValue ? 'text-emerald-400' : 'text-red-400',
                  )}
                >
                  {formatPercent(((portfolioValue - startingValue) / startingValue) * 100)}
                </p>
              </GlowCard>
              <GlowCard glow="cyan">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Trades Made</p>
                <p className="text-lg font-semibold text-white">{trades.length}</p>
                {reactionTime !== null && (
                  <p className="text-sm text-cyan-400">
                    Reacted in {(reactionTime / 1000).toFixed(2)}s
                  </p>
                )}
              </GlowCard>
            </div>

            <div className="flex gap-3">
              <NeonButton
                onClick={() => {
                  setPhase('setup');
                  setTicks([]);
                }}
                className="flex-1"
              >
                Try Again
              </NeonButton>
            </div>
          </motion.div>
        )}
      </div>

      {/* CSS keyframes for shake */}
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10% { transform: translateX(-4px) translateY(2px); }
          20% { transform: translateX(4px) translateY(-2px); }
          30% { transform: translateX(-6px) translateY(1px); }
          40% { transform: translateX(6px) translateY(-1px); }
          50% { transform: translateX(-4px) translateY(2px); }
          60% { transform: translateX(4px) translateY(-2px); }
          70% { transform: translateX(-2px) translateY(1px); }
          80% { transform: translateX(2px) translateY(-1px); }
          90% { transform: translateX(-1px); }
        }
      `}</style>
    </AppShell>
  );
}
