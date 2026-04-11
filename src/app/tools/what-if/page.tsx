'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// ── Types ──

interface InvestmentResult {
  symbol: string;
  amount: number;
  startDate: string;
  finalValue: number;
  totalReturn: number;
  totalReturnPct: number;
  annualizedReturn: number;
  maxDrawdown: number;
  chartData: { date: string; value: number }[];
}

const CHART_COLORS = ['#00f0ff', '#a855f7', '#f59e0b', '#22c55e', '#f43f5e'];

// ── Component ──

export default function WhatIfPage() {
  const [investments, setInvestments] = useState<{ symbol: string; amount: string; startDate: string }[]>([
    { symbol: 'AAPL', amount: '10000', startDate: '2020-01-02' },
  ]);
  const [results, setResults] = useState<InvestmentResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addInvestment = useCallback(() => {
    if (investments.length >= 5) return;
    setInvestments((prev) => [...prev, { symbol: '', amount: '10000', startDate: '2020-01-02' }]);
  }, [investments.length]);

  const removeInvestment = useCallback((index: number) => {
    setInvestments((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateInvestment = useCallback((index: number, field: string, value: string) => {
    setInvestments((prev) =>
      prev.map((inv, i) => (i === index ? { ...inv, [field]: field === 'symbol' ? value.toUpperCase() : value } : inv)),
    );
  }, []);

  const calculate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      const allResults: InvestmentResult[] = [];

      for (const inv of investments) {
        if (!inv.symbol || !inv.amount || !inv.startDate) continue;

        const amount = parseFloat(inv.amount);
        if (isNaN(amount) || amount <= 0) continue;

        const res = await fetch(
          `/api/market/historical?symbol=${encodeURIComponent(inv.symbol)}&startDate=${inv.startDate}&endDate=${new Date().toISOString().slice(0, 10)}`,
        );

        if (!res.ok) throw new Error(`Failed to fetch data for ${inv.symbol}`);
        const data = await res.json();
        const bars = data.bars ?? data ?? [];

        if (bars.length < 2) {
          throw new Error(`Insufficient data for ${inv.symbol}`);
        }

        const startPrice = bars[0].close;
        const shares = amount / startPrice;

        let maxValue = amount;
        let maxDrawdown = 0;

        const chartData = bars.map((bar: { date: string; close: number }) => {
          const value = shares * bar.close;
          maxValue = Math.max(maxValue, value);
          const drawdown = (maxValue - value) / maxValue;
          maxDrawdown = Math.max(maxDrawdown, drawdown);
          return { date: bar.date, value: Math.round(value * 100) / 100 };
        });

        const finalValue = chartData[chartData.length - 1].value;
        const totalReturn = finalValue - amount;
        const totalReturnPct = (totalReturn / amount) * 100;

        // Annualized return
        const startMs = new Date(bars[0].date).getTime();
        const endMs = new Date(bars[bars.length - 1].date).getTime();
        const yearsHeld = (endMs - startMs) / (365.25 * 24 * 60 * 60 * 1000);
        const annualizedReturn = yearsHeld > 0
          ? (Math.pow(finalValue / amount, 1 / yearsHeld) - 1) * 100
          : totalReturnPct;

        allResults.push({
          symbol: inv.symbol,
          amount,
          startDate: inv.startDate,
          finalValue,
          totalReturn,
          totalReturnPct,
          annualizedReturn,
          maxDrawdown: maxDrawdown * 100,
          chartData,
        });
      }

      setResults(allResults);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Calculation failed');
    } finally {
      setIsLoading(false);
    }
  }, [investments]);

  // Merge chart data for comparison
  const mergedChartData = results.length > 0
    ? results[0].chartData.map((point, i) => {
        const merged: Record<string, string | number> = { date: point.date };
        for (const r of results) {
          if (r.chartData[i]) {
            merged[r.symbol] = r.chartData[i].value;
          }
        }
        return merged;
      })
    : [];

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">What-If Calculator</h1>
          <p className="text-gray-400 text-sm mt-1">
            See what your investments would be worth if you had invested at a different time.
          </p>
        </div>

        {/* Input form */}
        <Card variant="glow" glow="cyan" size="lg">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Investment Setup</h2>

            {investments.map((inv, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, ease: 'easeOut' as const }}
                className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Symbol</label>
                  <input
                    type="text"
                    value={inv.symbol}
                    onChange={(e) => updateInvestment(index, 'symbol', e.target.value)}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                    placeholder="AAPL"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Amount ($)</label>
                  <input
                    type="number"
                    value={inv.amount}
                    onChange={(e) => updateInvestment(index, 'amount', e.target.value)}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                    placeholder="10000"
                    min="1"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Start Date</label>
                  <input
                    type="date"
                    value={inv.startDate}
                    onChange={(e) => updateInvestment(index, 'startDate', e.target.value)}
                    className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  {investments.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeInvestment(index)}
                      className="px-3 py-2 text-xs text-rose-400 hover:text-rose-300 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="flex gap-3">
              {investments.length < 5 && (
                <button
                  type="button"
                  onClick={addInvestment}
                  className="px-4 py-2 text-sm bg-[#1a1a2e] border border-[#252542] rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                  + Add Comparison
                </button>
              )}
              <button
                type="button"
                onClick={calculate}
                disabled={isLoading}
                className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Calculating...' : 'Calculate'}
              </button>
            </div>

            {error && <p className="text-rose-400 text-sm">{error}</p>}
          </div>
        </Card>

        {/* Results */}
        {results.length > 0 && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((r, i) => (
                <motion.div
                  key={r.symbol}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, ease: 'easeOut' as const }}
                >
                  <Card variant="glow" glow={r.totalReturn >= 0 ? 'green' : 'red'} size="md">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">{r.symbol}</h3>
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                        />
                      </div>

                      <p className="text-xs text-gray-400">
                        ${r.amount.toLocaleString()} invested on {r.startDate}
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-[10px] text-gray-500">Final Value</p>
                          <p className="text-sm font-mono text-white">
                            ${r.finalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Total Return</p>
                          <p className={cn(
                            'text-sm font-mono',
                            r.totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400',
                          )}>
                            {r.totalReturnPct >= 0 ? '+' : ''}{r.totalReturnPct.toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Annualized</p>
                          <p className={cn(
                            'text-sm font-mono',
                            r.annualizedReturn >= 0 ? 'text-emerald-400' : 'text-rose-400',
                          )}>
                            {r.annualizedReturn >= 0 ? '+' : ''}{r.annualizedReturn.toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Max Drawdown</p>
                          <p className="text-sm font-mono text-rose-400">
                            -{r.maxDrawdown.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Chart */}
            <Card variant="default" size="lg">
              <h3 className="text-sm font-semibold text-gray-300 mb-4">Investment Growth</h3>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={mergedChartData}>
                  <defs>
                    {results.map((r, i) => (
                      <linearGradient key={r.symbol} id={`grad-${r.symbol}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0} />
                      </linearGradient>
                    ))}
                  </defs>
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#6b7280' }}
                    tickFormatter={(d: string) => d.slice(0, 7)}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#6b7280' }}
                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #252542', borderRadius: '8px', fontSize: '12px' }}
                    labelStyle={{ color: '#9ca3af' }}
                    formatter={(value) => [`$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })}`, '']}
                  />
                  <Legend />
                  {results.map((r, i) => (
                    <Area
                      key={r.symbol}
                      type="monotone"
                      dataKey={r.symbol}
                      stroke={CHART_COLORS[i % CHART_COLORS.length]}
                      fill={`url(#grad-${r.symbol})`}
                      strokeWidth={2}
                    />
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
