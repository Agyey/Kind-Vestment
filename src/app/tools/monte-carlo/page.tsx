'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { runMonteCarlo, type MonteCarloResult } from '@/lib/monte-carlo';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// ── Band colors ──

const BAND_COLORS = {
  '5': { stroke: '#ef4444', fill: 'rgba(239,68,68,0.08)' },
  '25': { stroke: '#f59e0b', fill: 'rgba(245,158,11,0.12)' },
  '50': { stroke: '#22c55e', fill: 'rgba(34,197,94,0.15)' },
  '75': { stroke: '#3b82f6', fill: 'rgba(59,130,246,0.12)' },
  '95': { stroke: '#a855f7', fill: 'rgba(168,85,247,0.08)' },
};

// ── Component ──

export default function MonteCarloPage() {
  const [initialValue, setInitialValue] = useState('100000');
  const [annualReturn, setAnnualReturn] = useState('10');
  const [annualVolatility, setAnnualVolatility] = useState('20');
  const [years, setYears] = useState('5');
  const [targetValue, setTargetValue] = useState('150000');
  const [simulations, setSimulations] = useState('1000');

  const [result, setResult] = useState<MonteCarloResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const runSimulation = useCallback(() => {
    setIsRunning(true);
    // Use setTimeout to allow UI to update before heavy computation
    setTimeout(() => {
      const params = {
        initialValue: parseFloat(initialValue) || 100000,
        annualReturn: (parseFloat(annualReturn) || 10) / 100,
        annualVolatility: (parseFloat(annualVolatility) || 20) / 100,
        years: parseFloat(years) || 5,
        simulations: Math.min(parseInt(simulations) || 1000, 5000),
        targetValue: parseFloat(targetValue) || undefined,
      };
      const res = runMonteCarlo(params);
      setResult(res);
      setIsRunning(false);
    }, 50);
  }, [initialValue, annualReturn, annualVolatility, years, targetValue, simulations]);

  // Build chart data from percentiles
  const chartData = useMemo(() => {
    if (!result) return [];
    return result.months.map((month, i) => ({
      month,
      label: `M${month}`,
      p5: result.percentiles['5'][i],
      p25: result.percentiles['25'][i],
      p50: result.percentiles['50'][i],
      p75: result.percentiles['75'][i],
      p95: result.percentiles['95'][i],
    }));
  }, [result]);

  const initVal = parseFloat(initialValue) || 100000;

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Monte Carlo Simulation</h1>
          <p className="text-gray-400 text-sm mt-1">
            Project your portfolio forward using random simulations based on geometric Brownian motion.
          </p>
        </div>

        {/* Input form */}
        <Card variant="glow" glow="purple" size="lg">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Simulation Parameters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Portfolio Value ($)</label>
                <input
                  type="number"
                  value={initialValue}
                  onChange={(e) => setInitialValue(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                  min="1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Expected Annual Return (%)</label>
                <input
                  type="number"
                  value={annualReturn}
                  onChange={(e) => setAnnualReturn(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                  step="0.5"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Annual Volatility (%)</label>
                <input
                  type="number"
                  value={annualVolatility}
                  onChange={(e) => setAnnualVolatility(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                  step="0.5"
                  min="1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Time Horizon (Years)</label>
                <select
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                >
                  <option value="1">1 Year</option>
                  <option value="2">2 Years</option>
                  <option value="3">3 Years</option>
                  <option value="5">5 Years</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Target Value ($)</label>
                <input
                  type="number"
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                  min="1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Simulations</label>
                <select
                  value={simulations}
                  onChange={(e) => setSimulations(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50"
                >
                  <option value="500">500</option>
                  <option value="1000">1,000</option>
                  <option value="2500">2,500</option>
                  <option value="5000">5,000</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={runSimulation}
              disabled={isRunning}
              className="px-6 py-2.5 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
            >
              {isRunning ? 'Running Simulation...' : 'Run Simulation'}
            </button>
          </div>
        </Card>

        {/* Results */}
        {result && (
          <>
            {/* Summary stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  label: 'Median Outcome',
                  value: `$${result.medianFinal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
                  color: result.medianFinal >= initVal ? 'text-emerald-400' : 'text-rose-400',
                },
                {
                  label: 'Mean Outcome',
                  value: `$${result.stats.mean.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
                  color: 'text-white',
                },
                {
                  label: 'Best Case (95th)',
                  value: `$${result.stats.max.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
                  color: 'text-purple-400',
                },
                {
                  label: 'Worst Case (5th)',
                  value: `$${result.percentiles['5'][result.percentiles['5'].length - 1].toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
                  color: 'text-rose-400',
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, ease: 'easeOut' as const }}
                >
                  <Card variant="default" size="sm">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.label}</p>
                    <p className={cn('text-lg font-mono font-bold mt-1', stat.color)}>{stat.value}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Target probability */}
            {result.probabilityOfTarget !== null && (
              <Card variant="glow" glow={result.probabilityOfTarget >= 0.5 ? 'green' : 'red'} size="md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">
                      Probability of reaching ${parseFloat(targetValue).toLocaleString()}
                    </p>
                    <p className={cn(
                      'text-2xl font-bold mt-1',
                      result.probabilityOfTarget >= 0.7 ? 'text-emerald-400' :
                      result.probabilityOfTarget >= 0.5 ? 'text-yellow-400' :
                      'text-rose-400',
                    )}>
                      {(result.probabilityOfTarget * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="w-20 h-20 relative">
                    <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                      <circle
                        cx="18" cy="18" r="15.91"
                        fill="none"
                        stroke="#1a1a2e"
                        strokeWidth="3"
                      />
                      <circle
                        cx="18" cy="18" r="15.91"
                        fill="none"
                        stroke={result.probabilityOfTarget >= 0.7 ? '#22c55e' : result.probabilityOfTarget >= 0.5 ? '#eab308' : '#ef4444'}
                        strokeWidth="3"
                        strokeDasharray={`${result.probabilityOfTarget * 100} ${100 - result.probabilityOfTarget * 100}`}
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </Card>
            )}

            {/* Fan chart */}
            <Card variant="default" size="lg">
              <h3 className="text-sm font-semibold text-gray-300 mb-4">
                Projection Fan Chart ({simulations} simulations)
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={chartData}>
                  <defs>
                    {Object.entries(BAND_COLORS).map(([key, colors]) => (
                      <linearGradient key={key} id={`mc-${key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.stroke} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={colors.stroke} stopOpacity={0.02} />
                      </linearGradient>
                    ))}
                  </defs>
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: '#6b7280' }}
                    interval={Math.max(1, Math.floor(chartData.length / 12))}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#6b7280' }}
                    tickFormatter={(v: number) => v >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #252542', borderRadius: '8px', fontSize: '12px' }}
                    labelStyle={{ color: '#9ca3af' }}
                    formatter={(value, name) => {
                      const labels: Record<string, string> = { p5: '5th %ile', p25: '25th %ile', p50: 'Median', p75: '75th %ile', p95: '95th %ile' };
                      return [`$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 })}`, labels[String(name)] ?? String(name)];
                    }}
                  />
                  <Area type="monotone" dataKey="p95" stroke={BAND_COLORS['95'].stroke} fill={`url(#mc-95)`} strokeWidth={1} name="p95" />
                  <Area type="monotone" dataKey="p75" stroke={BAND_COLORS['75'].stroke} fill={`url(#mc-75)`} strokeWidth={1} name="p75" />
                  <Area type="monotone" dataKey="p50" stroke={BAND_COLORS['50'].stroke} fill={`url(#mc-50)`} strokeWidth={2} name="p50" />
                  <Area type="monotone" dataKey="p25" stroke={BAND_COLORS['25'].stroke} fill={`url(#mc-25)`} strokeWidth={1} name="p25" />
                  <Area type="monotone" dataKey="p5" stroke={BAND_COLORS['5'].stroke} fill={`url(#mc-5)`} strokeWidth={1} name="p5" />
                </AreaChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-3 justify-center">
                {[
                  { key: 'p95', label: '95th percentile', color: BAND_COLORS['95'].stroke },
                  { key: 'p75', label: '75th percentile', color: BAND_COLORS['75'].stroke },
                  { key: 'p50', label: 'Median', color: BAND_COLORS['50'].stroke },
                  { key: 'p25', label: '25th percentile', color: BAND_COLORS['25'].stroke },
                  { key: 'p5', label: '5th percentile', color: BAND_COLORS['5'].stroke },
                ].map((item) => (
                  <span key={item.key} className="flex items-center gap-1.5 text-xs text-gray-400">
                    <span className="w-3 h-0.5 rounded" style={{ backgroundColor: item.color }} />
                    {item.label}
                  </span>
                ))}
              </div>
            </Card>

            {/* Methodology note */}
            <Card variant="default" size="sm">
              <p className="text-xs text-gray-500">
                This simulation uses Geometric Brownian Motion (GBM) with monthly time steps.
                Each path is generated as S(t+dt) = S(t) * exp((mu - sigma^2/2)*dt + sigma*sqrt(dt)*Z),
                where Z is a standard normal random variable. Results are for educational purposes only.
              </p>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
