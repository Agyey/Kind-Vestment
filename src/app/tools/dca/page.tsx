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

interface DCAResult {
  totalInvested: number;
  currentValue: number;
  totalShares: number;
  averageCost: number;
  returnPct: number;
  returnDollar: number;
  chartData: { date: string; invested: number; value: number }[];
}

interface LumpSumResult {
  totalInvested: number;
  currentValue: number;
  returnPct: number;
}

// ── Component ──

export default function DCAPage() {
  const [symbol, setSymbol] = useState('SPY');
  const [monthlyAmount, setMonthlyAmount] = useState('500');
  const [startDate, setStartDate] = useState('2020-01-01');
  const [endDate, setEndDate] = useState('2023-12-31');

  const [dcaResult, setDcaResult] = useState<DCAResult | null>(null);
  const [lumpSumResult, setLumpSumResult] = useState<LumpSumResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const amount = parseFloat(monthlyAmount);
      if (isNaN(amount) || amount <= 0) throw new Error('Invalid monthly amount');

      const res = await fetch(
        `/api/market/historical?symbol=${encodeURIComponent(symbol)}&startDate=${startDate}&endDate=${endDate}`,
      );
      if (!res.ok) throw new Error('Failed to fetch data');
      const data = await res.json();
      const bars: { date: string; close: number }[] = data.bars ?? data ?? [];
      if (bars.length < 2) throw new Error('Insufficient data');

      // Group bars by month (take first bar of each month as purchase point)
      const monthlyBars: { date: string; close: number }[] = [];
      let lastMonth = '';
      for (const bar of bars) {
        const month = bar.date.slice(0, 7);
        if (month !== lastMonth) {
          monthlyBars.push(bar);
          lastMonth = month;
        }
      }

      // DCA calculation
      let totalShares = 0;
      let totalInvested = 0;
      const chartData: { date: string; invested: number; value: number }[] = [];

      for (const bar of monthlyBars) {
        const shares = amount / bar.close;
        totalShares += shares;
        totalInvested += amount;
        const currentValue = totalShares * bar.close;
        chartData.push({
          date: bar.date,
          invested: Math.round(totalInvested * 100) / 100,
          value: Math.round(currentValue * 100) / 100,
        });
      }

      const finalPrice = bars[bars.length - 1].close;
      const currentValue = totalShares * finalPrice;
      const averageCost = totalInvested / totalShares;
      const returnDollar = currentValue - totalInvested;
      const returnPct = (returnDollar / totalInvested) * 100;

      setDcaResult({
        totalInvested,
        currentValue,
        totalShares,
        averageCost,
        returnPct,
        returnDollar,
        chartData,
      });

      // Lump sum comparison: invest the entire DCA amount on day 1
      const startPrice = bars[0].close;
      const lumpSumShares = totalInvested / startPrice;
      const lumpSumValue = lumpSumShares * finalPrice;
      const lumpSumReturn = ((lumpSumValue - totalInvested) / totalInvested) * 100;

      setLumpSumResult({
        totalInvested,
        currentValue: lumpSumValue,
        returnPct: lumpSumReturn,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Calculation failed');
    } finally {
      setIsLoading(false);
    }
  }, [symbol, monthlyAmount, startDate, endDate]);

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">DCA Simulator</h1>
          <p className="text-gray-400 text-sm mt-1">
            Backtest dollar-cost averaging strategies vs. lump sum investing.
          </p>
        </div>

        {/* Input form */}
        <Card variant="glow" glow="green" size="lg">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Strategy Setup</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Symbol</label>
                <input
                  type="text"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  placeholder="SPY"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Monthly Amount ($)</label>
                <input
                  type="number"
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  placeholder="500"
                  min="1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={calculate}
              disabled={isLoading}
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-lg transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Calculating...' : 'Run Backtest'}
            </button>

            {error && <p className="text-rose-400 text-sm">{error}</p>}
          </div>
        </Card>

        {/* Results */}
        {dcaResult && lumpSumResult && (
          <>
            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ease: 'easeOut' as const }}
              >
                <Card variant="glow" glow="green" size="md">
                  <h3 className="text-sm font-semibold text-emerald-300 mb-3">DCA Strategy</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-gray-500">Total Invested</p>
                      <p className="text-sm font-mono text-white">${dcaResult.totalInvested.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Current Value</p>
                      <p className="text-sm font-mono text-white">${dcaResult.currentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Total Shares</p>
                      <p className="text-sm font-mono text-white">{dcaResult.totalShares.toFixed(4)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Avg Cost Basis</p>
                      <p className="text-sm font-mono text-white">${dcaResult.averageCost.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Return ($)</p>
                      <p className={cn('text-sm font-mono', dcaResult.returnDollar >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                        {dcaResult.returnDollar >= 0 ? '+' : ''}${dcaResult.returnDollar.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Return (%)</p>
                      <p className={cn('text-sm font-mono', dcaResult.returnPct >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                        {dcaResult.returnPct >= 0 ? '+' : ''}{dcaResult.returnPct.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, ease: 'easeOut' as const }}
              >
                <Card variant="glow" glow="cyan" size="md">
                  <h3 className="text-sm font-semibold text-cyan-300 mb-3">Lump Sum Comparison</h3>
                  <p className="text-xs text-gray-400 mb-3">
                    If you had invested ${lumpSumResult.totalInvested.toLocaleString()} all at once on day 1:
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-gray-500">Final Value</p>
                      <p className="text-sm font-mono text-white">${lumpSumResult.currentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Return (%)</p>
                      <p className={cn('text-sm font-mono', lumpSumResult.returnPct >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                        {lumpSumResult.returnPct >= 0 ? '+' : ''}{lumpSumResult.returnPct.toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-[#0e0e1a] border border-[#252542]">
                    <p className="text-xs text-gray-400">
                      {lumpSumResult.returnPct > dcaResult.returnPct
                        ? `Lump sum outperformed DCA by ${(lumpSumResult.returnPct - dcaResult.returnPct).toFixed(1)}% in this period. Historically, lump sum beats DCA about 2/3 of the time.`
                        : `DCA outperformed lump sum by ${(dcaResult.returnPct - lumpSumResult.returnPct).toFixed(1)}% in this period. DCA shines during volatile or declining markets.`}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Chart */}
            <Card variant="default" size="lg">
              <h3 className="text-sm font-semibold text-gray-300 mb-4">DCA: Invested vs Portfolio Value</h3>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={dcaResult.chartData}>
                  <defs>
                    <linearGradient id="dca-invested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dca-value" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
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
                  <Area
                    type="monotone"
                    dataKey="invested"
                    stroke="#6b7280"
                    fill="url(#dca-invested)"
                    strokeWidth={1.5}
                    name="Total Invested"
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#22c55e"
                    fill="url(#dca-value)"
                    strokeWidth={2}
                    name="Portfolio Value"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
