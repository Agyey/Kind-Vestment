'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { subDays, format } from 'date-fns';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { MiniSparkline } from '@/components/charts/PriceLineChart';
import { useMarketStore } from '@/stores/useMarketStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { cn } from '@/lib/cn';
import type { OHLCVBar } from '@/types';

const POPULAR_TICKERS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'BTC-USD', name: 'Bitcoin USD' },
  { symbol: 'ETH-USD', name: 'Ethereum USD' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust' },
  { symbol: 'GLD', name: 'SPDR Gold Shares' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const TRENDING_SYMBOLS = ['SPY', 'AAPL', 'BTC-USD'];

export default function TradeSearchPage() {
  const router = useRouter();
  const session = usePortfolioStore((s) => s.session);
  const searchAssets = useMarketStore((s) => s.searchAssets);
  const searchResults = useMarketStore((s) => s.searchResults);
  const isSearching = useMarketStore((s) => s.isSearching);
  const fetchHistorical = useMarketStore((s) => s.fetchHistorical);

  const [query, setQuery] = useState('');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [sparklines, setSparklines] = useState<Record<string, OHLCVBar[]>>({});

  // Load sparkline data for popular assets
  useEffect(() => {
    const today = new Date();
    const from = format(subDays(today, 30), 'yyyy-MM-dd');
    const to = format(today, 'yyyy-MM-dd');

    POPULAR_TICKERS.forEach(async (ticker) => {
      const data = await fetchHistorical(ticker.symbol, from, to);
      if (data.length > 0) {
        setSparklines((prev) => ({ ...prev, [ticker.symbol]: data }));
      }
    });
  }, [fetchHistorical]);

  // Redirect if no session
  useEffect(() => {
    if (!session) {
      router.replace('/simulator');
    }
  }, [session, router]);

  const handleSearch = useCallback(
    (value: string) => {
      setQuery(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        searchAssets(value);
      }, 300);
    },
    [searchAssets],
  );

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  if (!session) return null;

  return (
    <AppShell>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl space-y-8 px-2 py-6"
      >
        {/* Back link */}
        <motion.div variants={fadeUp}>
          <Link
            href="/simulator/portfolio"
            className="text-sm text-gray-500 transition-colors hover:text-cyan-400"
          >
            &larr; Back to Portfolio
          </Link>
        </motion.div>

        {/* Search heading */}
        <motion.div variants={fadeUp}>
          <h1 className="text-2xl font-bold text-white">Find an Asset</h1>
          <p className="mt-1 text-sm text-gray-500">
            Search by symbol or company name to start trading.
          </p>
        </motion.div>

        {/* Search input */}
        <motion.div variants={fadeUp} className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
            <svg
              className="h-5 w-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search symbols, e.g. AAPL, Bitcoin..."
            autoFocus
            className={cn(
              'w-full rounded-xl border border-[#1a1a2e] bg-[#0d0d1a] py-4 pl-12 pr-4',
              'text-lg text-white placeholder-gray-600',
              'outline-none transition-all duration-200',
              'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
            )}
          />
          {isSearching && (
            <div className="absolute inset-y-0 right-4 flex items-center">
              <LoadingSpinner size="sm" />
            </div>
          )}
        </motion.div>

        {/* Search results */}
        {query.trim() && searchResults.length > 0 && (
          <motion.div
            variants={fadeUp}
            className="space-y-2"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Results
            </p>
            <div className="space-y-2">
              {searchResults.map((result) => (
                <motion.div
                  key={result.symbol}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <Link href={`/simulator/trade/${result.symbol}`}>
                    <div
                      className={cn(
                        'flex items-center justify-between rounded-lg border border-[#1a1a2e] bg-[#14142380] px-4 py-3',
                        'transition-all duration-200 hover:border-cyan-500/30 hover:bg-cyan-500/[0.03]',
                        'cursor-pointer',
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span className="min-w-[72px] font-mono text-sm font-bold text-cyan-400">
                          {result.symbol}
                        </span>
                        <span className="text-sm text-gray-400">
                          {result.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600">
                        {result.exchange}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* No results */}
        {query.trim() &&
          !isSearching &&
          searchResults.length === 0 && (
            <motion.div variants={fadeUp}>
              <p className="text-center text-sm text-gray-600">
                No results found for &ldquo;{query}&rdquo;
              </p>
            </motion.div>
          )}

        {/* Popular assets */}
        <motion.div variants={fadeUp} className="space-y-4">
          <p className="text-xs uppercase tracking-wider text-gray-500">
            Popular Assets
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {POPULAR_TICKERS.map((ticker) => (
              <GlowCard
                key={ticker.symbol}
                glow="none"
                onClick={() =>
                  router.push(`/simulator/trade/${ticker.symbol}`)
                }
                className="flex flex-col items-center gap-1 py-3 transition-all hover:border-cyan-500/30 hover:bg-cyan-500/[0.03]"
              >
                <span className="font-mono text-sm font-bold text-cyan-400">
                  {ticker.symbol}
                </span>
                <span className="text-center text-[11px] leading-tight text-gray-500">
                  {ticker.name}
                </span>
                {sparklines[ticker.symbol] && (
                  <MiniSparkline
                    data={sparklines[ticker.symbol]}
                    height={40}
                    className="mt-1 w-full px-1"
                  />
                )}
              </GlowCard>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
