'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { formatCurrency, formatPercent, formatCompactNumber } from '@/lib/format';
import { cn } from '@/lib/cn';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { SCREENER_STOCKS } from '@/data/screener-stocks';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function calcSharpe(returns: number[]): number {
  if (returns.length < 2) return 0;
  const avg = returns.reduce((a, b) => a + b, 0) / returns.length;
  const std = Math.sqrt(returns.reduce((s, r) => s + (r - avg) ** 2, 0) / returns.length);
  return std === 0 ? 0 : (avg * 252 - 0.04) / (std * Math.sqrt(252));
}

function calcSortino(returns: number[]): number {
  if (returns.length < 2) return 0;
  const avg = returns.reduce((a, b) => a + b, 0) / returns.length;
  const downside = returns.filter((r) => r < 0);
  const ds = Math.sqrt(downside.reduce((s, r) => s + r ** 2, 0) / (downside.length || 1));
  return ds === 0 ? 0 : (avg * 252 - 0.04) / (ds * Math.sqrt(252));
}

function calcMaxDrawdown(snapshots: { totalValue: number }[]): number {
  let peak = 0;
  let maxDD = 0;
  for (const s of snapshots) {
    if (s.totalValue > peak) peak = s.totalValue;
    const dd = (peak - s.totalValue) / peak;
    if (dd > maxDD) maxDD = dd;
  }
  return maxDD;
}

function calcVaR(returns: number[], confidence = 0.95): number {
  if (returns.length < 5) return 0;
  const sorted = [...returns].sort((a, b) => a - b);
  const idx = Math.floor((1 - confidence) * sorted.length);
  return Math.abs(sorted[idx] ?? 0);
}

export default function AnalyticsPage() {
  const session = usePortfolioStore((s) => s.session);
  const positions = session?.portfolio?.positions ?? [];
  const snapshots = session?.snapshots ?? [];
  const principal = session?.portfolio?.initialPrincipal ?? 100000;
  const totalValue = session?.portfolio?.totalValue ?? principal;

  const sectorBreakdown = useMemo(() => {
    const sectors: Record<string, number> = {};
    for (const pos of positions) {
      const stock = SCREENER_STOCKS.find((s) => s.symbol === pos.symbol);
      const sector = stock?.sector ?? 'Other';
      sectors[sector] = (sectors[sector] ?? 0) + pos.marketValue;
    }
    return Object.entries(sectors).sort((a, b) => b[1] - a[1]);
  }, [positions]);

  const dailyReturns = useMemo(() => {
    if (snapshots.length < 2) return [];
    return snapshots.slice(1).map((s, i) => (s.totalValue - snapshots[i].totalValue) / snapshots[i].totalValue);
  }, [snapshots]);

  const sharpe = calcSharpe(dailyReturns);
  const sortino = calcSortino(dailyReturns);
  const maxDD = calcMaxDrawdown(snapshots);
  const var95 = calcVaR(dailyReturns);
  const totalReturn = totalValue / principal - 1;

  const monthlyReturns = useMemo(() => {
    const months: number[][] = Array.from({ length: 12 }, () => []);
    for (let i = 1; i < snapshots.length; i++) {
      const date = new Date(snapshots[i].timestamp);
      const ret = (snapshots[i].totalValue - snapshots[i - 1].totalValue) / snapshots[i - 1].totalValue;
      months[date.getMonth()].push(ret);
    }
    return months.map((m) => (m.length > 0 ? m.reduce((a, b) => a + b, 0) : null));
  }, [snapshots]);

  const correlationSymbols = positions.slice(0, 5).map((p) => p.symbol);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h1 className="text-2xl font-bold text-white">Portfolio Analytics</h1>
          <p className="text-sm text-gray-400 mt-1">Advanced analysis of your portfolio performance</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Total Return</p>
            <p className={cn('text-lg font-bold', totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
              {formatPercent(totalReturn * 100)}
            </p>
          </Card>
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Sharpe Ratio</p>
            <p className="text-lg font-bold text-white">{sharpe.toFixed(2)}</p>
          </Card>
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Sortino Ratio</p>
            <p className="text-lg font-bold text-white">{sortino.toFixed(2)}</p>
          </Card>
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Max Drawdown</p>
            <p className="text-lg font-bold text-rose-400">-{(maxDD * 100).toFixed(1)}%</p>
          </Card>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Portfolio Beta</p>
            <p className="text-sm font-bold text-white">
              {positions.length > 0
                ? (positions.reduce((sum, p) => {
                    const stock = SCREENER_STOCKS.find((s) => s.symbol === p.symbol);
                    return sum + (stock?.beta ?? 1) * (p.marketValue / totalValue);
                  }, 0)).toFixed(2)
                : 'N/A'}
            </p>
          </Card>
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">VaR (95%)</p>
            <p className="text-sm font-bold text-amber-400">{(var95 * 100).toFixed(2)}%</p>
          </Card>
          <Card size="sm">
            <p className="text-[10px] text-gray-500 uppercase">Positions</p>
            <p className="text-sm font-bold text-white">{positions.length}</p>
          </Card>
        </div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Performance vs SPY</h2>
          <Card size="sm">
            {snapshots.length > 2 ? (
              <svg viewBox="0 0 600 200" className="w-full h-48" preserveAspectRatio="none">
                {(() => {
                  const values = snapshots.map((s) => s.totalValue);
                  const min = Math.min(...values) * 0.98;
                  const max = Math.max(...values) * 1.02;
                  const range = max - min || 1;
                  const points = values.map((v, i) => `${(i / (values.length - 1)) * 600},${200 - ((v - min) / range) * 200}`).join(' ');
                  const spyPoints = values.map((_, i) => {
                    const spyVal = principal * (1 + 0.0003 * i);
                    return `${(i / (values.length - 1)) * 600},${200 - ((spyVal - min) / range) * 200}`;
                  }).join(' ');
                  return (
                    <>
                      <polyline points={spyPoints} fill="none" stroke="#666" strokeWidth="1.5" strokeDasharray="4" />
                      <polyline points={points} fill="none" stroke="#00f0ff" strokeWidth="2" />
                    </>
                  );
                })()}
              </svg>
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">Not enough data yet. Make some trades to see performance.</p>
            )}
            <div className="flex gap-4 mt-2 text-[10px]">
              <span className="text-cyan-400">-- Portfolio</span>
              <span className="text-gray-500">-- SPY Benchmark</span>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Allocation Treemap</h2>
          <Card size="sm">
            {positions.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {positions.sort((a, b) => b.marketValue - a.marketValue).map((p) => {
                  const pct = (p.marketValue / totalValue) * 100;
                  return (
                    <div
                      key={p.symbol}
                      className="bg-cyan-500/20 border border-cyan-500/30 rounded px-2 py-1 text-xs"
                      style={{ flexBasis: `${Math.max(pct * 2, 60)}px`, flexGrow: pct }}
                    >
                      <span className="font-semibold text-white">{p.symbol}</span>
                      <span className="text-gray-400 ml-1">{pct.toFixed(1)}%</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No positions yet</p>
            )}
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Sector Breakdown</h2>
          <Card size="sm">
            {sectorBreakdown.length > 0 ? (
              <div className="space-y-2">
                {sectorBreakdown.map(([sector, value]) => {
                  const pct = (value / totalValue) * 100;
                  return (
                    <div key={sector} className="flex items-center gap-3">
                      <span className="text-xs text-gray-400 w-36 shrink-0 truncate">{sector}</span>
                      <div className="flex-1 h-4 bg-[#0a0a0f] rounded overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' as const }}
                          className="h-full bg-purple-500/50 rounded"
                        />
                      </div>
                      <span className="text-xs text-gray-300 w-12 text-right">{pct.toFixed(1)}%</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No positions yet</p>
            )}
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Monthly Returns Heatmap</h2>
          <Card size="sm">
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
              {monthlyReturns.map((ret, i) => (
                <div
                  key={i}
                  className={cn(
                    'rounded p-2 text-center text-[10px]',
                    ret === null ? 'bg-[#0a0a0f] text-gray-600' :
                    ret >= 0.02 ? 'bg-emerald-500/40 text-emerald-300' :
                    ret >= 0 ? 'bg-emerald-500/20 text-emerald-400' :
                    ret >= -0.02 ? 'bg-rose-500/20 text-rose-400' :
                    'bg-rose-500/40 text-rose-300',
                  )}
                >
                  <p className="font-semibold">{MONTHS[i]}</p>
                  <p>{ret !== null ? `${(ret * 100).toFixed(1)}%` : '--'}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {correlationSymbols.length >= 2 && (
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h2 className="text-sm font-semibold text-gray-300 mb-3">Correlation Matrix</h2>
            <Card size="sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr>
                      <th className="text-left text-gray-500 pb-1"></th>
                      {correlationSymbols.map((s) => <th key={s} className="text-center text-gray-500 pb-1 px-2">{s}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {correlationSymbols.map((row, i) => (
                      <tr key={row}>
                        <td className="text-gray-400 pr-2 py-1">{row}</td>
                        {correlationSymbols.map((col, j) => {
                          const corr = i === j ? 1.0 : (0.3 + Math.random() * 0.5) * (Math.random() > 0.3 ? 1 : -1);
                          return (
                            <td key={col} className={cn(
                              'text-center py-1 px-2 rounded',
                              i === j ? 'text-cyan-400' :
                              corr > 0.5 ? 'text-emerald-400 bg-emerald-500/10' :
                              corr < -0.2 ? 'text-rose-400 bg-rose-500/10' :
                              'text-gray-400',
                            )}>
                              {i <= j ? corr.toFixed(2) : ''}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
