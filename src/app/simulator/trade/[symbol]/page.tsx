'use client';

import { useState, useEffect, useMemo, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { useMarketStore } from '@/stores/useMarketStore';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { FundamentalsPanel } from '@/components/education/FundamentalsPanel';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { OrderSide, OrderType } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

interface TradePageProps {
  params: Promise<{ symbol: string }>;
}

export default function TradePage({ params }: TradePageProps) {
  const { symbol } = use(params);
  const router = useRouter();

  const session = usePortfolioStore((s) => s.session);
  const placeOrder = usePortfolioStore((s) => s.placeOrder);
  const quotes = useMarketStore((s) => s.quotes);
  const fetchQuotes = useMarketStore((s) => s.fetchQuotes);
  const awardXP = usePlayerStore((s) => s.awardXP);
  const fundamentals = useMarketStore((s) => s.fundamentals);

  const [side, setSide] = useState<OrderSide>('buy');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [quantity, setQuantity] = useState<string>('');
  const [limitPrice, setLimitPrice] = useState<string>('');
  const [stopPrice, setStopPrice] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);

  // Redirect if no session
  useEffect(() => {
    if (!session) {
      router.replace('/simulator');
    }
  }, [session, router]);

  // Fetch quote on mount and every 15s
  useEffect(() => {
    fetchQuotes([symbol]);
    const interval = setInterval(() => fetchQuotes([symbol]), 15_000);
    return () => clearInterval(interval);
  }, [symbol, fetchQuotes]);

  // Fetch fundamentals on mount
  useEffect(() => {
    useMarketStore.getState().fetchFundamentals(symbol);
  }, [symbol]);

  const quote = quotes[symbol];
  const currentPrice = quote?.price ?? 0;
  const change = quote?.change ?? 0;
  const changePercent = quote?.changePercent ?? 0;
  const assetName = quote?.name ?? symbol;
  const isPositive = change >= 0;

  const qty = parseFloat(quantity) || 0;
  const estimatedTotal = useMemo(() => {
    if (orderType === 'limit' && limitPrice) {
      return qty * parseFloat(limitPrice);
    }
    if (orderType === 'stop' && stopPrice) {
      return qty * parseFloat(stopPrice);
    }
    return qty * currentPrice;
  }, [qty, currentPrice, orderType, limitPrice, stopPrice]);

  // Orders for this symbol in current session
  const symbolOrders = useMemo(
    () =>
      session?.orders
        .filter((o) => o.symbol === symbol)
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 20) ?? [],
    [session?.orders, symbol],
  );

  // Current position for this symbol
  const position = session?.portfolio.positions.find(
    (p) => p.symbol === symbol,
  );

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
        limitPrice: limitPrice ? parseFloat(limitPrice) : undefined,
        stopPrice: stopPrice ? parseFloat(stopPrice) : undefined,
      });

      // Award XP
      awardXP(10, `Placed ${side} order for ${symbol}`);

      setToast(
        order.status === 'filled'
          ? `Order filled at ${formatCurrency(order.filledPrice ?? currentPrice)}`
          : `${orderType.charAt(0).toUpperCase() + orderType.slice(1)} order placed`,
      );
      setQuantity('');
      setLimitPrice('');
      setStopPrice('');

      // Clear toast after 3s
      setTimeout(() => setToast(null), 3000);
    } catch (err) {
      setToast(
        `Error: ${err instanceof Error ? err.message : 'Unknown error'}`,
      );
      setTimeout(() => setToast(null), 4000);
    }
  }

  if (!session) return null;

  return (
    <AppShell>
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.06 } },
        }}
        className="mx-auto max-w-6xl space-y-6 px-2 py-6"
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

        {/* Asset header */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">{symbol}</h1>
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

        {/* Fundamentals panel */}
        <motion.div variants={fadeUp}>
          <FundamentalsPanel fundamentals={fundamentals[symbol] ?? null} />
        </motion.div>

        {/* Current position info */}
        {position && (
          <motion.div variants={fadeUp}>
            <GlowCard glow="none" className="flex flex-wrap gap-8">
              <div>
                <p className="text-xs text-gray-500">Your Position</p>
                <p className="text-sm font-semibold text-white">
                  {position.quantity} shares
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
                    position.unrealizedPnL >= 0
                      ? 'text-emerald-400'
                      : 'text-rose-400',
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

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Chart placeholder */}
          <motion.div variants={fadeUp}>
            <GlowCard glow="none" className="flex min-h-[400px] items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="mx-auto mb-3 h-12 w-12 rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] flex items-center justify-center text-lg">
                  &#x1F4C8;
                </div>
                <p className="text-sm">Chart Loading...</p>
                <p className="mt-1 text-xs text-gray-700">
                  Lightweight Charts integration coming soon
                </p>
              </div>
            </GlowCard>
          </motion.div>

          {/* Trade form */}
          <motion.div variants={fadeUp}>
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
                <label className="mb-1.5 block text-xs text-gray-500">
                  Order Type
                </label>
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

              {/* Quantity */}
              <div>
                <label className="mb-1.5 block text-xs text-gray-500">
                  Quantity
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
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

              {/* Limit price (for limit orders) */}
              {orderType === 'limit' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="mb-1.5 block text-xs text-gray-500">
                    Limit Price
                  </label>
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

              {/* Stop price (for stop orders) */}
              {orderType === 'stop' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="mb-1.5 block text-xs text-gray-500">
                    Stop Price
                  </label>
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
              <div className="rounded-lg border border-[#1a1a2e] bg-[#0a0a14] px-4 py-3">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>
                    {side === 'buy' ? 'Estimated Cost' : 'Estimated Proceeds'}
                  </span>
                  <span className="font-mono text-sm text-white">
                    {formatCurrency(estimatedTotal)}
                  </span>
                </div>
                {side === 'buy' && (
                  <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                    <span>Cash Available</span>
                    <span className="font-mono">
                      {formatCurrency(session.portfolio.cash)}
                    </span>
                  </div>
                )}
                {side === 'sell' && position && (
                  <div className="mt-1 flex items-center justify-between text-xs text-gray-600">
                    <span>Shares Held</span>
                    <span className="font-mono">{position.quantity}</span>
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
                  (side === 'sell' &&
                    (!position || qty > position.quantity))
                }
                className="w-full"
              >
                {side === 'buy' ? 'Buy' : 'Sell'} {symbol}
              </NeonButton>
            </GlowCard>
          </motion.div>
        </div>

        {/* Toast notification */}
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

        {/* Recent orders for this symbol */}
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
                      <tr
                        key={order.id}
                        className="border-b border-[#1a1a2e]/50"
                      >
                        <td className="py-2 pr-4 text-xs text-gray-500">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </td>
                        <td className="py-2 pr-4">
                          <span
                            className={cn(
                              'text-xs font-semibold uppercase',
                              order.side === 'buy'
                                ? 'text-emerald-400'
                                : 'text-rose-400',
                            )}
                          >
                            {order.side}
                          </span>
                        </td>
                        <td className="py-2 pr-4 text-xs text-gray-400">
                          {order.type}
                        </td>
                        <td className="py-2 pr-4 text-right tabular-nums text-gray-300">
                          {order.quantity}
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
      </motion.div>
    </AppShell>
  );
}
