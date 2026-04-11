'use client';

import { useState, useEffect, useMemo, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { subDays, format } from 'date-fns';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { CandlestickChart } from '@/components/charts/CandlestickChart';
import { FundamentalsPanel } from '@/components/education/FundamentalsPanel';
import OptionsChain from '@/components/trading/OptionsChain';
import OptionOrderForm from '@/components/trading/OptionOrderForm';
import { OrderBook } from '@/components/trading/OrderBook';
import MarginPanel from '@/components/trading/MarginPanel';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { useToastStore } from '@/stores/useToastStore';
import { formatCurrency, formatPercent, formatCompactNumber, formatShares } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { OrderSide, OrderType, OHLCVBar } from '@/types';
import type { OptionContract } from '@/types/options';

// ---------------------------------------------------------------------------
// Animation helpers
// ---------------------------------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

// ---------------------------------------------------------------------------
// Time range options
// ---------------------------------------------------------------------------

const TIME_RANGES = [
  { label: '1W', days: 7 },
  { label: '1M', days: 30 },
  { label: '3M', days: 90 },
  { label: '6M', days: 180 },
  { label: '1Y', days: 365 },
  { label: '5Y', days: 1825 },
] as const;

// ---------------------------------------------------------------------------
// Research tabs
// ---------------------------------------------------------------------------

type ChartTab = 'chart' | 'options' | 'orderbook';
type ResearchTab = 'fundamentals' | 'overview';

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

interface TradePageProps {
  params: Promise<{ symbol: string }>;
}

export default function TradePage({ params }: TradePageProps) {
  const { symbol } = use(params);
  const router = useRouter();

  // -- Stores --
  const session = usePortfolioStore((s) => s.session);
  const placeOrder = usePortfolioStore((s) => s.placeOrder);
  const quotes = useMarketStore((s) => s.quotes);
  const fetchQuotes = useMarketStore((s) => s.fetchQuotes);
  const fetchHistorical = useMarketStore((s) => s.fetchHistorical);
  const fundamentals = useMarketStore((s) => s.fundamentals);
  const awardXP = usePlayerStore((s) => s.awardXP);

  // -- Local state --
  const [side, setSide] = useState<OrderSide>('buy');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [orderMode, setOrderMode] = useState<'shares' | 'dollars'>('shares');
  const [quantity, setQuantity] = useState<string>('');
  const [dollarAmount, setDollarAmount] = useState<string>('');
  const [limitPrice, setLimitPrice] = useState<string>('');
  const [stopPrice, setStopPrice] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState<string>('3M');
  const [chartData, setChartData] = useState<OHLCVBar[]>([]);
  const [chartLoading, setChartLoading] = useState(true);
  const [researchTab, setResearchTab] = useState<ResearchTab>('overview');
  const [chartTab, setChartTab] = useState<ChartTab>('chart');
  const [selectedOption, setSelectedOption] = useState<OptionContract | null>(null);
  const [showMargin, setShowMargin] = useState(false);

  // -- Redirect if no session --
  useEffect(() => {
    if (!session) router.replace('/simulator');
  }, [session, router]);

  // -- Fetch quote on mount + interval --
  useEffect(() => {
    fetchQuotes([symbol]);
    const id = setInterval(() => fetchQuotes([symbol]), 15_000);
    return () => clearInterval(id);
  }, [symbol, fetchQuotes]);

  // -- Fetch fundamentals on mount --
  useEffect(() => {
    useMarketStore.getState().fetchFundamentals(symbol);
  }, [symbol]);

  // -- Load chart data when range changes --
  const loadChart = useCallback(
    async (rangeDays: number) => {
      setChartLoading(true);
      const today = new Date();
      const from = format(subDays(today, rangeDays), 'yyyy-MM-dd');
      const to = format(today, 'yyyy-MM-dd');
      const bars = await fetchHistorical(symbol, from, to);
      setChartData(bars);
      setChartLoading(false);
    },
    [symbol, fetchHistorical],
  );

  useEffect(() => {
    const range = TIME_RANGES.find((r) => r.label === selectedRange) ?? TIME_RANGES[2];
    loadChart(range.days);
  }, [selectedRange, loadChart]);

  // -- Derived data --
  const quote = quotes[symbol];
  const currentPrice = quote?.price ?? 0;
  const change = quote?.change ?? 0;
  const changePercent = quote?.changePercent ?? 0;
  const assetName = quote?.name ?? symbol;
  const isPositive = change >= 0;
  const fund = fundamentals[symbol.toUpperCase()] ?? fundamentals[symbol] ?? null;

  const dollarAmt = parseFloat(dollarAmount) || 0;
  const qty = useMemo(() => {
    if (orderMode === 'dollars' && currentPrice > 0) {
      return parseFloat((dollarAmt / currentPrice).toFixed(6));
    }
    return parseFloat(quantity) || 0;
  }, [orderMode, quantity, dollarAmt, currentPrice]);

  const estimatedTotal = useMemo(() => {
    if (orderMode === 'dollars') return dollarAmt;
    if (orderType === 'limit' && limitPrice) return qty * parseFloat(limitPrice);
    if (orderType === 'stop' && stopPrice) return qty * parseFloat(stopPrice);
    return qty * currentPrice;
  }, [orderMode, qty, dollarAmt, currentPrice, orderType, limitPrice, stopPrice]);

  const symbolOrders = useMemo(
    () =>
      session?.orders
        .filter((o) => o.symbol === symbol)
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 20) ?? [],
    [session?.orders, symbol],
  );

  const position = session?.portfolio.positions.find((p) => p.symbol === symbol);

  // -- Place order handler --
  function handlePlaceOrder() {
    if (!session || qty <= 0) return;
    try {
      const order = placeOrder({
        symbol,
        name: assetName,
        assetType: quote?.assetType ?? 'stock',
        side,
        type: orderType,
        quantity: qty,
        orderMode,
        dollarAmount: orderMode === 'dollars' ? dollarAmt : undefined,
        limitPrice: limitPrice ? parseFloat(limitPrice) : undefined,
        stopPrice: stopPrice ? parseFloat(stopPrice) : undefined,
      });
      awardXP(10, `Placed ${side} order for ${symbol}`);

      // Increment totalTradesExecuted and check for first trade
      const playerState = usePlayerStore.getState();
      const newTradeCount = playerState.profile.totalTradesExecuted + 1;
      usePlayerStore.setState({
        profile: { ...playerState.profile, totalTradesExecuted: newTradeCount },
      });

      const addToast = useToastStore.getState().add;

      if (newTradeCount === 1) {
        // First ever trade — special celebration
        addToast({
          type: 'success',
          title: '\u{1F389} First trade! You\'re officially an investor!',
          description: 'Trade executed! +10 XP',
          duration: 5000,
        });
      } else {
        addToast({
          type: 'success',
          title: order.status === 'filled'
            ? `Order filled at ${formatCurrency(order.filledPrice ?? currentPrice)}`
            : `${orderType.charAt(0).toUpperCase() + orderType.slice(1)} order placed`,
          description: '+10 XP',
          duration: 3000,
        });
      }

      setToast(null);
      setQuantity('');
      setDollarAmount('');
      setLimitPrice('');
      setStopPrice('');
    } catch (err) {
      setToast(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setTimeout(() => setToast(null), 4000);
    }
  }

  if (!session) return null;

  // -- 52-week range helpers --
  const w52Low = fund?.fiftyTwoWeekLow ?? 0;
  const w52High = fund?.fiftyTwoWeekHigh ?? 0;
  const w52Range = w52High - w52Low;
  const w52Progress = w52Range > 0 ? (currentPrice - w52Low) / w52Range : 0.5;

  return (
    <AppShell>
      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mx-auto max-w-7xl space-y-6 px-2 py-6"
      >
        {/* Back link */}
        <motion.div variants={fadeUp}>
          <Link
            href="/simulator/trade"
            className="text-sm text-gray-500 transition-colors hover:text-cyan-400"
          >
            &larr; Back to Search
          </Link>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Header: Symbol / Price / Change                                  */}
        {/* ---------------------------------------------------------------- */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-end gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white">{symbol}</h1>
              {quote?.assetType && (
                <CyberpunkBadge
                  label={quote.assetType.toUpperCase()}
                  variant="medium"
                  size="sm"
                />
              )}
            </div>
            <p className="text-sm text-gray-500">{assetName}</p>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold tabular-nums text-white">
              {currentPrice > 0 ? formatCurrency(currentPrice) : '--'}
            </span>
            {currentPrice > 0 && (
              <>
                <span
                  className={cn(
                    'text-lg font-semibold tabular-nums',
                    isPositive ? 'text-emerald-400' : 'text-rose-400',
                  )}
                >
                  {isPositive ? '+' : ''}
                  {formatCurrency(change)}
                </span>
                <CyberpunkBadge
                  label={formatPercent(changePercent)}
                  variant={isPositive ? 'profit' : 'loss'}
                />
              </>
            )}
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Main grid: Chart + Research  |  Trade form                       */}
        {/* ---------------------------------------------------------------- */}
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* ---- Chart / Options / Order Book tabs ---- */}
            <motion.div variants={fadeUp}>
              <GlowCard glow="none" className="space-y-3 p-0 overflow-hidden">
                {/* Main content tab bar */}
                <div className="flex items-center gap-1 border-b border-[#1a1a2e] px-4 pt-3 pb-2">
                  {(['chart', 'options', 'orderbook'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setChartTab(tab)}
                      className={cn(
                        'rounded-md px-4 py-1.5 text-xs font-semibold transition-all',
                        chartTab === tab
                          ? 'bg-cyan-500/15 text-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                          : 'text-gray-500 hover:bg-white/[0.03] hover:text-gray-300',
                      )}
                    >
                      {tab === 'chart' ? 'Chart' : tab === 'options' ? 'Options' : 'Order Book'}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {/* ---- Chart tab ---- */}
                  {chartTab === 'chart' && (
                    <motion.div
                      key="chart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                      exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
                    >
                      {/* Time range tabs */}
                      <div className="flex items-center gap-1 px-4 pb-2">
                        {TIME_RANGES.map((r) => (
                          <button
                            key={r.label}
                            type="button"
                            onClick={() => setSelectedRange(r.label)}
                            className={cn(
                              'rounded-md px-3 py-1.5 text-xs font-semibold transition-all',
                              selectedRange === r.label
                                ? 'bg-cyan-500/15 text-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                                : 'text-gray-500 hover:bg-white/[0.03] hover:text-gray-300',
                            )}
                          >
                            {r.label}
                          </button>
                        ))}
                        {chartLoading && (
                          <span className="ml-auto text-[10px] text-gray-600 animate-pulse">
                            Loading...
                          </span>
                        )}
                      </div>
                      <div className="px-1 pb-1">
                        <CandlestickChart data={chartData} height={420} />
                      </div>
                    </motion.div>
                  )}

                  {/* ---- Options tab ---- */}
                  {chartTab === 'options' && (
                    <motion.div
                      key="options"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                      exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
                      className="px-2 pb-3 space-y-4"
                    >
                      <OptionsChain
                        underlying={symbol}
                        currentPrice={currentPrice}
                        onSelectContract={setSelectedOption}
                        selectedContract={selectedOption}
                      />
                      {selectedOption && (
                        <OptionOrderForm
                          contract={selectedOption}
                          onSubmitOrder={(order) => {
                            awardXP(15, `Placed option order on ${symbol}`);
                            setToast(`Option order: ${order.side} ${order.quantity}x ${order.contract.type} @ $${order.contract.strike}`);
                            setSelectedOption(null);
                            setTimeout(() => setToast(null), 3000);
                          }}
                          onCancel={() => setSelectedOption(null)}
                        />
                      )}
                    </motion.div>
                  )}

                  {/* ---- Order Book tab ---- */}
                  {chartTab === 'orderbook' && (
                    <motion.div
                      key="orderbook"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                      exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
                      className="px-2 pb-3"
                    >
                      <OrderBook symbol={symbol} currentPrice={currentPrice} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlowCard>
            </motion.div>

            {/* ---- Current Position ---- */}
            {position && (
              <motion.div variants={fadeUp}>
                <GlowCard glow="none" className="flex flex-wrap gap-8">
                  <div>
                    <p className="text-xs text-gray-500">Your Position</p>
                    <p className="text-sm font-semibold text-white">
                      {formatShares(position.quantity)} shares
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Avg Cost</p>
                    <p className="text-sm tabular-nums text-gray-300">
                      {formatCurrency(position.averageCostBasis)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Market Value</p>
                    <p className="text-sm tabular-nums text-white">
                      {formatCurrency(position.marketValue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Unrealized P&L</p>
                    <p
                      className={cn(
                        'text-sm font-semibold tabular-nums',
                        position.unrealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400',
                      )}
                    >
                      {position.unrealizedPnL >= 0 ? '+' : ''}
                      {formatCurrency(position.unrealizedPnL)} (
                      {formatPercent(position.unrealizedPnLPercent)})
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            )}

            {/* ---- Research Panel (tabbed) ---- */}
            <motion.div variants={fadeUp}>
              <GlowCard glow="none" className="space-y-4">
                {/* Tab switcher */}
                <div className="flex gap-1 border-b border-[#1a1a2e] pb-2">
                  {(['overview', 'fundamentals'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setResearchTab(tab)}
                      className={cn(
                        'rounded-md px-4 py-1.5 text-xs font-semibold capitalize transition-all',
                        researchTab === tab
                          ? 'bg-cyan-500/15 text-cyan-400'
                          : 'text-gray-500 hover:text-gray-300',
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Overview tab */}
                {researchTab === 'overview' && (
                  <div className="space-y-5">
                    {/* 52-Week Range */}
                    {w52Range > 0 && (
                      <div>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="text-gray-500">52-Week Range</span>
                          <span className="tabular-nums text-gray-400">
                            {formatCurrency(w52Low)} &mdash; {formatCurrency(w52High)}
                          </span>
                        </div>
                        <ProgressBar value={w52Progress} color="cyan" />
                      </div>
                    )}

                    {/* Key stats grid */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                      <StatItem
                        label="Market Cap"
                        value={fund?.marketCap ? formatCompactNumber(fund.marketCap) : '--'}
                      />
                      <StatItem
                        label="P/E Ratio"
                        value={fund?.peRatio != null ? fund.peRatio.toFixed(2) : '--'}
                      />
                      <StatItem
                        label="EPS"
                        value={fund?.eps != null ? formatCurrency(fund.eps) : '--'}
                      />
                      <StatItem
                        label="Dividend Yield"
                        value={
                          fund?.dividendYield != null
                            ? `${(fund.dividendYield * 100).toFixed(2)}%`
                            : '--'
                        }
                      />
                      <StatItem
                        label="Beta"
                        value={fund?.beta != null ? fund.beta.toFixed(2) : '--'}
                      />
                      <StatItem
                        label="Sector"
                        value={fund?.sector ?? '--'}
                      />
                      <StatItem
                        label="Forward P/E"
                        value={fund?.forwardPE != null ? fund.forwardPE.toFixed(2) : '--'}
                      />
                      <StatItem
                        label="Profit Margin"
                        value={
                          fund?.profitMargin != null
                            ? `${(fund.profitMargin * 100).toFixed(1)}%`
                            : '--'
                        }
                      />
                      <StatItem
                        label="Revenue Growth"
                        value={
                          fund?.revenueGrowth != null
                            ? `${(fund.revenueGrowth * 100).toFixed(1)}%`
                            : '--'
                        }
                      />
                    </div>
                  </div>
                )}

                {/* Fundamentals tab */}
                {researchTab === 'fundamentals' && (
                  <FundamentalsPanel fundamentals={fund} />
                )}
              </GlowCard>
            </motion.div>
          </div>

          {/* RIGHT COLUMN -- Trade form */}
          <motion.div variants={fadeUp} className="lg:sticky lg:top-6 lg:self-start">
            <GlowCard glow="cyan" className="space-y-5">
              <p className="text-sm font-semibold text-white">Place Order</p>

              {/* Buy / Sell toggle */}
              <div className="flex overflow-hidden rounded-lg border border-[#1a1a2e]">
                <button
                  type="button"
                  onClick={() => setSide('buy')}
                  className={cn(
                    'flex-1 py-2.5 text-sm font-semibold transition-all',
                    side === 'buy'
                      ? 'bg-emerald-500/15 text-emerald-400 shadow-[inset_0_-2px_0_0] shadow-emerald-400'
                      : 'bg-transparent text-gray-500 hover:text-gray-300',
                  )}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSide('sell')}
                  className={cn(
                    'flex-1 py-2.5 text-sm font-semibold transition-all',
                    side === 'sell'
                      ? 'bg-rose-500/15 text-rose-400 shadow-[inset_0_-2px_0_0] shadow-rose-400'
                      : 'bg-transparent text-gray-500 hover:text-gray-300',
                  )}
                >
                  Sell
                </button>
              </div>

              {/* Order type */}
              <div>
                <label className="mb-1.5 block text-xs text-gray-500">Order Type</label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as OrderType)}
                  className={cn(
                    'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2.5',
                    'text-sm text-white outline-none',
                    'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
                  )}
                >
                  <option value="market">Market</option>
                  <option value="limit">Limit</option>
                  <option value="stop">Stop</option>
                </select>
              </div>

              {/* Shares / Dollars toggle */}
              <div>
                <label className="mb-1.5 block text-xs text-gray-500">Order Mode</label>
                <div className="flex overflow-hidden rounded-lg border border-[#1a1a2e]">
                  {(['shares', 'dollars'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderMode(mode)}
                      className={cn(
                        'flex-1 py-2 text-xs font-semibold capitalize transition-all',
                        orderMode === mode
                          ? 'bg-cyan-500/15 text-cyan-400'
                          : 'bg-transparent text-gray-500 hover:text-gray-300',
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity / Dollar Amount input */}
              {orderMode === 'shares' ? (
                <div>
                  <label className="mb-1.5 block text-xs text-gray-500">Shares</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="0"
                    className={cn(
                      'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2.5',
                      'text-sm text-white placeholder-gray-600 outline-none tabular-nums',
                      'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
                    )}
                  />
                </div>
              ) : (
                <div>
                  <label className="mb-1.5 block text-xs text-gray-500">Dollar Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">$</span>
                    <input
                      type="number"
                      min={0}
                      step={0.01}
                      value={dollarAmount}
                      onChange={(e) => setDollarAmount(e.target.value)}
                      placeholder="0.00"
                      className={cn(
                        'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] pl-7 pr-3 py-2.5',
                        'text-sm text-white placeholder-gray-600 outline-none tabular-nums',
                        'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
                      )}
                    />
                  </div>
                  {currentPrice > 0 && dollarAmt > 0 && (
                    <p className="mt-1.5 text-xs text-gray-500">
                      &asymp; {formatShares(qty)} shares at {formatCurrency(currentPrice)}/share
                    </p>
                  )}
                </div>
              )}

              {/* Limit price */}
              {orderType === 'limit' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="mb-1.5 block text-xs text-gray-500">Limit Price</label>
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    placeholder={currentPrice.toFixed(2)}
                    className={cn(
                      'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2.5',
                      'text-sm text-white placeholder-gray-600 outline-none tabular-nums',
                      'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
                    )}
                  />
                </motion.div>
              )}

              {/* Stop price */}
              {orderType === 'stop' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="mb-1.5 block text-xs text-gray-500">Stop Price</label>
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={stopPrice}
                    onChange={(e) => setStopPrice(e.target.value)}
                    placeholder={currentPrice.toFixed(2)}
                    className={cn(
                      'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2.5',
                      'text-sm text-white placeholder-gray-600 outline-none tabular-nums',
                      'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
                    )}
                  />
                </motion.div>
              )}

              {/* Order summary */}
              <div className="rounded-lg border border-[#1a1a2e] bg-[#0a0a14] px-4 py-3 space-y-1">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{side === 'buy' ? 'Estimated Cost' : 'Estimated Proceeds'}</span>
                  <span className="font-mono text-sm text-white">
                    {formatCurrency(estimatedTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>Shares</span>
                  <span className="font-mono">{formatShares(qty)}</span>
                </div>
                {side === 'buy' && (
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Cash Available</span>
                    <span className="font-mono">{formatCurrency(session.portfolio.cash)}</span>
                  </div>
                )}
                {side === 'sell' && position && (
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Shares Held</span>
                    <span className="font-mono">{formatShares(position.quantity)}</span>
                  </div>
                )}
              </div>

              {/* Place order button */}
              <NeonButton
                variant={side === 'buy' ? 'success' : 'danger'}
                size="lg"
                onClick={handlePlaceOrder}
                disabled={
                  qty <= 0 ||
                  currentPrice === 0 ||
                  (side === 'buy' && estimatedTotal > session.portfolio.cash) ||
                  (side === 'sell' && (!position || qty > position.quantity + 1e-9))
                }
                className="w-full"
              >
                {side === 'buy' ? 'Buy' : 'Sell'} {symbol}
              </NeonButton>
            </GlowCard>

            {/* Margin Panel (collapsible) */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowMargin(!showMargin)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-xs font-semibold transition-all',
                  showMargin
                    ? 'border-amber-500/30 bg-amber-500/5 text-amber-400'
                    : 'border-[#1a1a2e] bg-[#0d0d1a] text-gray-500 hover:text-gray-300',
                )}
              >
                <span>Margin Trading</span>
                <span className="text-[10px]">{showMargin ? '[-]' : '[+]'}</span>
              </button>
              <AnimatePresence>
                {showMargin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto', transition: { duration: 0.3, ease: 'easeOut' as const } }}
                    exit={{ opacity: 0, height: 0, transition: { duration: 0.2, ease: 'easeOut' as const } }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3">
                      <MarginPanel />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Recent Orders                                                    */}
        {/* ---------------------------------------------------------------- */}
        {symbolOrders.length > 0 && (
          <motion.div variants={fadeUp}>
            <GlowCard glow="none">
              <p className="mb-4 text-sm font-medium text-gray-400">
                Recent Orders for {symbol}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#1a1a2e] text-left text-xs uppercase tracking-wider text-gray-500">
                      <th className="pb-2 pr-4">Time</th>
                      <th className="pb-2 pr-4">Side</th>
                      <th className="pb-2 pr-4">Type</th>
                      <th className="pb-2 pr-4 text-right">Qty</th>
                      <th className="pb-2 pr-4 text-right">Price</th>
                      <th className="pb-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {symbolOrders.map((order) => (
                      <tr key={order.id} className="border-b border-[#1a1a2e]/50">
                        <td className="py-2 pr-4 text-xs text-gray-500">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </td>
                        <td className="py-2 pr-4">
                          <span
                            className={cn(
                              'text-xs font-semibold uppercase',
                              order.side === 'buy' ? 'text-emerald-400' : 'text-rose-400',
                            )}
                          >
                            {order.side}
                          </span>
                        </td>
                        <td className="py-2 pr-4 text-xs text-gray-400">{order.type}</td>
                        <td className="py-2 pr-4 text-right tabular-nums text-gray-300">
                          {formatShares(order.quantity)}
                        </td>
                        <td className="py-2 pr-4 text-right tabular-nums text-gray-300">
                          {order.filledPrice
                            ? formatCurrency(order.filledPrice)
                            : order.limitPrice
                              ? formatCurrency(order.limitPrice)
                              : '--'}
                        </td>
                        <td className="py-2">
                          <CyberpunkBadge
                            label={order.status}
                            variant={
                              order.status === 'filled'
                                ? 'profit'
                                : order.status === 'cancelled'
                                  ? 'loss'
                                  : 'medium'
                            }
                            size="sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlowCard>
          </motion.div>
        )}

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className={cn(
                'fixed bottom-6 right-6 z-50 rounded-lg border px-5 py-3 text-sm font-medium shadow-lg',
                toast.startsWith('Error')
                  ? 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                  : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
              )}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AppShell>
  );
}

// ---------------------------------------------------------------------------
// StatItem helper
// ---------------------------------------------------------------------------

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium tabular-nums text-gray-200">{value}</p>
    </div>
  );
}
