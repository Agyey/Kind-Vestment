'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency, formatPercent, formatCompactNumber } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SCREENER_STOCKS, SECTORS } from '@/data/screener-stocks';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

interface IndexQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

const INDICES: IndexQuote[] = [
  { symbol: '^GSPC', name: 'S&P 500', price: 5218.19, change: 16.91, changePercent: 0.33 },
  { symbol: '^IXIC', name: 'NASDAQ', price: 16340.87, change: -5.40, changePercent: -0.03 },
  { symbol: '^DJI', name: 'DOW', price: 39131.53, change: 62.69, changePercent: 0.16 },
  { symbol: '^RUT', name: 'Russell 2000', price: 2035.72, change: -8.43, changePercent: -0.41 },
];

function isMarketOpen(): boolean {
  const now = new Date();
  const et = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  const day = et.getDay();
  const hour = et.getHours();
  const min = et.getMinutes();
  const time = hour * 60 + min;
  return day >= 1 && day <= 5 && time >= 570 && time <= 960;
}

export default function MarketOverviewPage() {
  const [indices, setIndices] = useState<IndexQuote[]>(INDICES);
  const [marketOpen, setMarketOpen] = useState(false);

  useEffect(() => {
    setMarketOpen(isMarketOpen());
    const timer = setInterval(() => setMarketOpen(isMarketOpen()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    Promise.all(
      ['^GSPC', '^IXIC', '^DJI', '^RUT'].map((sym) =>
        fetch(`/api/trade/quote?symbol=${sym}`).then((r) => r.json()).catch(() => null),
      ),
    ).then((results) => {
      const updated = INDICES.map((idx, i) => {
        const r = results[i];
        if (r?.quote) return { ...idx, price: r.quote.price, change: r.quote.change, changePercent: r.quote.changePercent };
        return idx;
      });
      setIndices(updated);
    });
  }, []);

  const sectorPerformance = SECTORS.map((sector) => {
    const stocks = SCREENER_STOCKS.filter((s) => s.sector === sector);
    const avg = stocks.reduce((sum, s) => sum + s.change, 0) / (stocks.length || 1);
    return { sector, change: avg, count: stocks.length };
  }).sort((a, b) => b.change - a.change);

  const sorted = [...SCREENER_STOCKS].sort((a, b) => b.change - a.change);
  const gainers = sorted.slice(0, 5);
  const losers = sorted.slice(-5).reverse();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Market Overview</h1>
            <div className={cn('flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full', marketOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-500/20 text-gray-400')}>
              <span className={cn('w-2 h-2 rounded-full', marketOpen ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500')} />
              {marketOpen ? 'Market Open' : 'Market Closed'}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {indices.map((idx) => {
            const isUp = idx.changePercent >= 0;
            return (
              <Card key={idx.symbol} size="sm">
                <p className="text-[10px] text-gray-500 uppercase">{idx.name}</p>
                <p className="text-lg font-bold text-white mt-1">{formatCompactNumber(idx.price)}</p>
                <p className={cn('text-xs font-semibold', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                  {formatPercent(idx.changePercent)}
                </p>
              </Card>
            );
          })}
        </div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Sector Performance</h2>
          <Card size="sm">
            <div className="space-y-2">
              {sectorPerformance.map((sp) => {
                const isUp = sp.change >= 0;
                const width = Math.min(Math.abs(sp.change) * 20, 100);
                return (
                  <div key={sp.sector} className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-40 shrink-0 truncate">{sp.sector}</span>
                    <div className="flex-1 h-5 bg-[#0a0a0f] rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${width}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' as const }}
                        className={cn('h-full rounded-full', isUp ? 'bg-emerald-500/40' : 'bg-rose-500/40')}
                      />
                    </div>
                    <span className={cn('text-xs font-semibold w-14 text-right', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                      {isUp ? '+' : ''}{sp.change.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h2 className="text-sm font-semibold text-emerald-400 mb-3">Top Gainers</h2>
            <Card size="sm">
              {gainers.map((s) => (
                <Link key={s.symbol} href={`/stocks/${s.symbol}`} className="flex items-center justify-between py-2 border-b border-[#1a1a2e]/50 last:border-0 hover:bg-white/[0.02] transition-colors">
                  <div>
                    <span className="text-sm font-semibold text-white">{s.symbol}</span>
                    <span className="text-[10px] text-gray-500 ml-2">{s.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-emerald-400">+{s.change.toFixed(1)}%</span>
                </Link>
              ))}
            </Card>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h2 className="text-sm font-semibold text-rose-400 mb-3">Top Losers</h2>
            <Card size="sm">
              {losers.map((s) => (
                <Link key={s.symbol} href={`/stocks/${s.symbol}`} className="flex items-center justify-between py-2 border-b border-[#1a1a2e]/50 last:border-0 hover:bg-white/[0.02] transition-colors">
                  <div>
                    <span className="text-sm font-semibold text-white">{s.symbol}</span>
                    <span className="text-[10px] text-gray-500 ml-2">{s.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-rose-400">{s.change.toFixed(1)}%</span>
                </Link>
              ))}
            </Card>
          </motion.div>
        </div>

        <div className="flex gap-3">
          <Link href="/screener"><Button variant="outline" size="sm">Stock Screener</Button></Link>
          <Link href="/market/earnings"><Button variant="outline" size="sm">Earnings Calendar</Button></Link>
        </div>
      </div>
    </div>
  );
}
