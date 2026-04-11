'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { CandlestickChart } from '@/components/charts/CandlestickChart';
import { cn } from '@/lib/cn';
import type { OHLCVBar } from '@/types';

// ── Types ──

interface ReplayTrade {
  type: 'buy' | 'sell';
  price: number;
  barIndex: number;
  date: string;
}

// ── Speed options ──

const SPEEDS = [
  { label: '0.5x', ms: 2000 },
  { label: '1x', ms: 1000 },
  { label: '2x', ms: 500 },
  { label: '5x', ms: 200 },
];

// ── Component ──

export default function ReplayPage() {
  // Setup state
  const [symbol, setSymbol] = useState('AAPL');
  const [startDate, setStartDate] = useState('2023-01-01');
  const [endDate, setEndDate] = useState('2023-12-31');
  const [hideDate, setHideDate] = useState(false);

  // Playback state
  const [bars, setBars] = useState<OHLCVBar[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Trading state
  const [trades, setTrades] = useState<ReplayTrade[]>([]);
  const [position, setPosition] = useState(0); // shares held
  const [cash, setCash] = useState(10000);
  const INITIAL_CASH = 10000;

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Fetch data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/market/historical?symbol=${encodeURIComponent(symbol)}&startDate=${startDate}&endDate=${endDate}`,
      );
      if (!res.ok) throw new Error('Failed to fetch data');
      const data = await res.json();
      const ohlcv: OHLCVBar[] = data.bars ?? data ?? [];
      if (ohlcv.length === 0) throw new Error('No data available for this symbol/range');
      setBars(ohlcv);
      setCurrentIndex(0);
      setStarted(true);
      setRevealed(false);
      setTrades([]);
      setPosition(0);
      setCash(INITIAL_CASH);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  }, [symbol, startDate, endDate]);

  // Playback controls
  useEffect(() => {
    if (isPlaying && bars.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= bars.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, SPEEDS[speedIndex].ms);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speedIndex, bars.length]);

  const stepForward = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, bars.length - 1));
  }, [bars.length]);

  const stepBack = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const togglePlay = useCallback(() => {
    if (currentIndex >= bars.length - 1) {
      setCurrentIndex(0);
    }
    setIsPlaying((prev) => !prev);
  }, [currentIndex, bars.length]);

  // Trading
  const currentBar = bars[currentIndex];
  const currentPrice = currentBar?.close ?? 0;
  const positionValue = position * currentPrice;
  const totalValue = cash + positionValue;
  const pnl = totalValue - INITIAL_CASH;
  const pnlPct = INITIAL_CASH > 0 ? (pnl / INITIAL_CASH) * 100 : 0;

  const handleBuy = useCallback(() => {
    if (!currentBar || cash < currentPrice) return;
    const shares = Math.floor(cash / currentPrice);
    if (shares <= 0) return;
    setPosition((prev) => prev + shares);
    setCash((prev) => prev - shares * currentPrice);
    setTrades((prev) => [...prev, { type: 'buy', price: currentPrice, barIndex: currentIndex, date: currentBar.date }]);
  }, [currentBar, cash, currentPrice, currentIndex]);

  const handleSell = useCallback(() => {
    if (!currentBar || position <= 0) return;
    setCash((prev) => prev + position * currentPrice);
    setTrades((prev) => [...prev, { type: 'sell', price: currentPrice, barIndex: currentIndex, date: currentBar.date }]);
    setPosition(0);
  }, [currentBar, position, currentPrice, currentIndex]);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  const visibleBars = bars.slice(0, currentIndex + 1);
  const progressPct = bars.length > 0 ? ((currentIndex + 1) / bars.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Bar Replay Mode</h1>
          <p className="text-gray-400 text-sm mt-1">
            Step through historical candles one at a time. Practice reading price action.
          </p>
        </div>

        {/* Setup form */}
        {!started && (
          <Card variant="glow" glow="cyan" size="lg">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Setup Replay</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Symbol</label>
                  <input
                    type="text"
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                    placeholder="AAPL"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hideDate}
                    onChange={(e) => setHideDate(e.target.checked)}
                    className="rounded bg-[#1a1a2e] border-[#252542]"
                  />
                  Blind mode (hide dates until reveal)
                </label>
              </div>

              <button
                type="button"
                onClick={fetchData}
                disabled={isLoading}
                className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Loading...' : 'Start Replay'}
              </button>

              {error && <p className="text-rose-400 text-sm">{error}</p>}
            </div>
          </Card>
        )}

        {/* Replay area */}
        {started && bars.length > 0 && (
          <>
            {/* Chart */}
            <Card variant="default" size="md">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-white">{symbol}</span>
                  {(!hideDate || revealed) && currentBar && (
                    <span className="text-xs text-gray-400 ml-2">{currentBar.date}</span>
                  )}
                  {hideDate && !revealed && (
                    <span className="text-xs text-gray-500 ml-2">[Date Hidden]</span>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  Bar {currentIndex + 1} / {bars.length}
                </span>
              </div>
              <CandlestickChart data={visibleBars} height={350} />

              {/* Progress bar */}
              <div className="mt-2 h-1 rounded-full bg-[#1a1a2e] overflow-hidden">
                <div
                  className="h-full rounded-full bg-cyan-500 transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </Card>

            {/* Controls */}
            <Card variant="default" size="md">
              <div className="flex flex-wrap items-center gap-3">
                {/* Step controls */}
                <button
                  type="button"
                  onClick={stepBack}
                  disabled={currentIndex <= 0 || isPlaying}
                  className="px-3 py-2 bg-[#1a1a2e] border border-[#252542] rounded-lg text-sm hover:bg-[#252542] transition-colors disabled:opacity-30"
                >
                  ◄ Back
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
                    isPlaying
                      ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300'
                      : 'bg-cyan-500 text-black',
                  )}
                >
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>

                <button
                  type="button"
                  onClick={stepForward}
                  disabled={currentIndex >= bars.length - 1 || isPlaying}
                  className="px-3 py-2 bg-[#1a1a2e] border border-[#252542] rounded-lg text-sm hover:bg-[#252542] transition-colors disabled:opacity-30"
                >
                  Next ►
                </button>

                {/* Speed selector */}
                <div className="flex items-center gap-1 ml-2">
                  <span className="text-xs text-gray-500 mr-1">Speed:</span>
                  {SPEEDS.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSpeedIndex(i)}
                      className={cn(
                        'px-2 py-1 text-xs rounded transition-colors',
                        i === speedIndex
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'bg-[#1a1a2e] text-gray-400 hover:text-white',
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Blind mode reveal */}
                {hideDate && !revealed && (
                  <button
                    type="button"
                    onClick={handleReveal}
                    className="px-3 py-2 bg-purple-500/20 border border-purple-500/40 text-purple-300 rounded-lg text-sm ml-auto"
                  >
                    Reveal Dates
                  </button>
                )}

                {/* Reset */}
                <button
                  type="button"
                  onClick={() => {
                    setStarted(false);
                    setIsPlaying(false);
                    setBars([]);
                  }}
                  className="px-3 py-2 text-xs text-gray-500 hover:text-white transition-colors ml-auto"
                >
                  Reset
                </button>
              </div>
            </Card>

            {/* Trading panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card variant="default" size="md">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Virtual Trading</h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-[10px] text-gray-500">Cash</p>
                    <p className="text-sm font-mono text-white">${cash.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500">Position</p>
                    <p className="text-sm font-mono text-white">{position} shares</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500">Total Value</p>
                    <p className="text-sm font-mono text-white">${totalValue.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500">P&L</p>
                    <p className={cn(
                      'text-sm font-mono',
                      pnl >= 0 ? 'text-emerald-400' : 'text-rose-400',
                    )}>
                      {pnl >= 0 ? '+' : ''}{pnl.toFixed(2)} ({pnlPct.toFixed(1)}%)
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleBuy}
                    disabled={cash < currentPrice}
                    className="flex-1 px-3 py-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-lg text-sm font-semibold hover:bg-emerald-500/30 transition-colors disabled:opacity-30"
                  >
                    Buy All
                  </button>
                  <button
                    type="button"
                    onClick={handleSell}
                    disabled={position <= 0}
                    className="flex-1 px-3 py-2 bg-rose-500/20 border border-rose-500/40 text-rose-300 rounded-lg text-sm font-semibold hover:bg-rose-500/30 transition-colors disabled:opacity-30"
                  >
                    Sell All
                  </button>
                </div>
              </Card>

              <Card variant="default" size="md">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Trade History</h3>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {trades.length === 0 ? (
                    <p className="text-xs text-gray-500">No trades yet</p>
                  ) : (
                    trades.map((t, i) => (
                      <div key={i} className="flex items-center justify-between text-xs">
                        <span className={t.type === 'buy' ? 'text-emerald-400' : 'text-rose-400'}>
                          {t.type === 'buy' ? 'BUY' : 'SELL'}
                        </span>
                        <span className="text-gray-400">${t.price.toFixed(2)}</span>
                        <span className="text-gray-500">
                          {hideDate && !revealed ? `Bar ${t.barIndex + 1}` : t.date}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
