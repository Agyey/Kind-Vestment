'use client';

import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatPercent, formatCompactNumber } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { AssetQuote, OHLCVBar, StockFundamentals, NewsItem } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const TIMEFRAMES = ['1D', '1W', '1M', '3M', '6M', '1Y', '5Y'] as const;

function timeframeToRange(tf: string): string {
  const map: Record<string, string> = { '1D': '1d', '1W': '5d', '1M': '1mo', '3M': '3mo', '6M': '6mo', '1Y': '1y', '5Y': '5y' };
  return map[tf] ?? '1mo';
}

function timeframeToInterval(tf: string): string {
  const map: Record<string, string> = { '1D': '5m', '1W': '15m', '1M': '1d', '3M': '1d', '6M': '1d', '1Y': '1wk', '5Y': '1mo' };
  return map[tf] ?? '1d';
}

function MiniChart({ bars }: { bars: OHLCVBar[] }) {
  if (bars.length < 2) return null;
  const prices = bars.map((b) => b.close);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const w = 600;
  const h = 200;
  const points = prices.map((p, i) => `${(i / (prices.length - 1)) * w},${h - ((p - min) / range) * h}`).join(' ');
  const isUp = prices[prices.length - 1] >= prices[0];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-48" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isUp ? '#00ff88' : '#ff3366'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={isUp ? '#00ff88' : '#ff3366'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${points} ${w},${h}`}
        fill="url(#chartGrad)"
      />
      <polyline
        points={points}
        fill="none"
        stroke={isUp ? '#00ff88' : '#ff3366'}
        strokeWidth="2"
      />
    </svg>
  );
}

function StatBox({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="bg-[#14142380] rounded-lg p-3 border border-[#1a1a2e]">
      <p className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold text-gray-200 mt-0.5">{value ?? 'N/A'}</p>
    </div>
  );
}

export default function StockDetailPage({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params);
  const symbol = ticker.toUpperCase();
  const [quote, setQuote] = useState<AssetQuote | null>(null);
  const [fundamentals, setFundamentals] = useState<StockFundamentals | null>(null);
  const [bars, setBars] = useState<OHLCVBar[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [timeframe, setTimeframe] = useState<typeof TIMEFRAMES[number]>('1M');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`/api/trade/quote?symbol=${symbol}`).then((r) => r.json()).catch(() => null),
      fetch(`/api/market/fundamentals?symbol=${symbol}`).then((r) => r.json()).catch(() => null),
      fetch(`/api/market/history?symbol=${symbol}&range=${timeframeToRange(timeframe)}&interval=${timeframeToInterval(timeframe)}`).then((r) => r.json()).catch(() => null),
    ]).then(([q, f, h]) => {
      if (q?.quote) setQuote(q.quote);
      if (f) setFundamentals(f);
      if (h?.bars) setBars(h.bars);
      setLoading(false);
    });
  }, [symbol, timeframe]);

  useEffect(() => {
    fetch(`/api/market/news?symbols=${symbol}`).then((r) => r.json()).then((d) => {
      if (d?.items) setNews(d.items.slice(0, 8));
    }).catch(() => {});
  }, [symbol]);

  const isUp = (quote?.change ?? 0) >= 0;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <Link href="/simulator" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
            &larr; Back to Simulator
          </Link>

          {loading && !quote ? (
            <div className="mt-4 space-y-3">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-12 w-32" />
            </div>
          ) : quote ? (
            <div className="mt-4">
              <div className="flex items-baseline gap-3">
                <h1 className="text-2xl font-bold text-white">{symbol}</h1>
                <span className="text-sm text-gray-400">{quote.name}</span>
              </div>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-3xl font-bold text-white">{formatCurrency(quote.price)}</span>
                <span className={cn('text-lg font-semibold', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                  {formatPercent(quote.changePercent)}
                </span>
                <span className={cn('text-sm', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                  {isUp ? '+' : ''}{formatCurrency(quote.change)}
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-gray-400">Could not load quote for {symbol}</p>
          )}
        </motion.div>

        <Card>
          <div className="flex gap-1 mb-4">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={cn(
                  'px-3 py-1 text-xs rounded-md transition-colors',
                  tf === timeframe
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'text-gray-500 hover:text-gray-300',
                )}
              >
                {tf}
              </button>
            ))}
          </div>
          {bars.length > 0 ? <MiniChart bars={bars} /> : <Skeleton className="h-48 w-full" />}
        </Card>

        {fundamentals && (
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h2 className="text-sm font-semibold text-gray-300 mb-3">Key Stats</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              <StatBox label="P/E Ratio" value={fundamentals.peRatio?.toFixed(1) ?? null} />
              <StatBox label="EPS" value={fundamentals.eps ? formatCurrency(fundamentals.eps) : null} />
              <StatBox label="Market Cap" value={fundamentals.marketCap ? formatCompactNumber(fundamentals.marketCap) : null} />
              <StatBox label="Div Yield" value={fundamentals.dividendYield ? `${(fundamentals.dividendYield * 100).toFixed(2)}%` : null} />
              <StatBox label="Beta" value={fundamentals.beta?.toFixed(2) ?? null} />
              <StatBox label="52W High" value={fundamentals.fiftyTwoWeekHigh ? formatCurrency(fundamentals.fiftyTwoWeekHigh) : null} />
              <StatBox label="52W Low" value={fundamentals.fiftyTwoWeekLow ? formatCurrency(fundamentals.fiftyTwoWeekLow) : null} />
              <StatBox label="Sector" value={fundamentals.sector} />
              <StatBox label="Forward P/E" value={fundamentals.forwardPE?.toFixed(1) ?? null} />
              <StatBox label="Profit Margin" value={fundamentals.profitMargin ? `${(fundamentals.profitMargin * 100).toFixed(1)}%` : null} />
              <StatBox label="Rev Growth" value={fundamentals.revenueGrowth ? `${(fundamentals.revenueGrowth * 100).toFixed(1)}%` : null} />
              <StatBox label="D/E Ratio" value={fundamentals.debtToEquity?.toFixed(2) ?? null} />
            </div>
          </motion.div>
        )}

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Analyst Summary</h2>
          <Card variant="elevated">
            <p className="text-sm text-gray-400">
              {fundamentals?.sector ? `${symbol} operates in the ${fundamentals.sector} sector` : `${symbol}`}
              {fundamentals?.marketCapCategory ? ` as a ${fundamentals.marketCapCategory}-cap company` : ''}.
              {fundamentals?.peRatio && fundamentals.peRatio > 25
                ? ' The stock trades at a premium valuation, suggesting growth expectations.'
                : fundamentals?.peRatio
                  ? ' The stock trades at a moderate valuation relative to earnings.'
                  : ''}
              {fundamentals?.dividendYield && fundamentals.dividendYield > 0.02
                ? ` It offers an above-average dividend yield of ${(fundamentals.dividendYield * 100).toFixed(2)}%.`
                : ''}
            </p>
          </Card>
        </motion.div>

        {news.length > 0 && (
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h2 className="text-sm font-semibold text-gray-300 mb-3">News</h2>
            <div className="space-y-2">
              {news.map((item) => (
                <Card key={item.id} variant="interactive" size="sm">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-200 line-clamp-2">{item.headline}</p>
                      <p className="text-[10px] text-gray-500 mt-1">{item.source} &middot; {new Date(item.publishedAt).toLocaleDateString()}</p>
                    </div>
                    {item.sentiment && (
                      <span className={cn(
                        'text-[10px] px-2 py-0.5 rounded-full shrink-0',
                        item.sentiment === 'bullish' ? 'bg-emerald-500/20 text-emerald-400' :
                        item.sentiment === 'bearish' ? 'bg-rose-500/20 text-rose-400' :
                        'bg-gray-500/20 text-gray-400',
                      )}>
                        {item.sentiment}
                      </span>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex gap-3 pt-2">
          <Link href={`/simulator?symbol=${symbol}`} className="flex-1">
            <Button variant="primary" className="w-full">Trade {symbol}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
