'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Input } from '@/components/ui/Input';
import { NeonButton } from '@/components/ui/NeonButton';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';

// ---- Types ----
interface MobileTradeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  /** Available symbols to trade */
  symbols?: Array<{ symbol: string; name: string; price: number }>;
  /** Current cash balance */
  cash?: number;
  /** Callback when trade is confirmed */
  onExecuteTrade?: (trade: {
    symbol: string;
    side: 'buy' | 'sell';
    dollarAmount: number;
    quantity: number;
  }) => void;
}

const POPULAR_QUICK_SYMBOLS = ['AAPL', 'MSFT', 'AMZN', 'GOOGL', 'SPY', 'TSLA'];

export function MobileTradeSheet({
  isOpen,
  onClose,
  symbols = [],
  cash = 0,
  onExecuteTrade,
}: MobileTradeSheetProps) {
  const [search, setSearch] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [dollarAmount, setDollarAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const selectedAsset = symbols.find((s) => s.symbol === selectedSymbol);
  const amount = parseFloat(dollarAmount) || 0;
  const quantity = selectedAsset ? amount / selectedAsset.price : 0;

  const filteredSymbols = search.trim()
    ? symbols.filter(
        (s) =>
          s.symbol.toLowerCase().includes(search.toLowerCase()) ||
          s.name.toLowerCase().includes(search.toLowerCase()),
      )
    : symbols;

  const handleConfirm = useCallback(() => {
    if (!selectedSymbol || !selectedAsset || amount <= 0) return;

    if (side === 'buy' && amount > cash) return;

    onExecuteTrade?.({
      symbol: selectedSymbol,
      side,
      dollarAmount: amount,
      quantity,
    });

    // Show success animation
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setDollarAmount('');
      setSelectedSymbol(null);
      onClose();
    }, 1500);
  }, [selectedSymbol, selectedAsset, amount, side, cash, quantity, onExecuteTrade, onClose]);

  const canExecute =
    selectedSymbol &&
    amount > 0 &&
    (side === 'sell' || amount <= cash);

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => {
            /* Parent controls isOpen */
          }}
          className={cn(
            'fixed bottom-20 right-4 z-50 lg:hidden',
            'w-14 h-14 rounded-full',
            'bg-gradient-to-br from-cyan-500 to-cyan-600',
            'flex items-center justify-center',
            'shadow-[0_0_20px_rgba(0,240,255,0.3)]',
            'active:scale-95 transition-transform',
          )}
          aria-label="Open trade sheet"
        >
          <span className="text-white text-2xl font-bold">$</span>
        </button>
      )}

      <BottomSheet isOpen={isOpen} onClose={onClose} snapPoint="full" title="Quick Trade">
        <AnimatePresence mode="wait">
          {showSuccess ? (
            /* Success Animation */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="flex flex-col items-center justify-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mb-4"
              >
                <span className="text-4xl text-emerald-400">!</span>
              </motion.div>
              <p className="text-lg font-semibold text-white">Trade Executed!</p>
              <p className="text-sm text-gray-400 mt-1">
                {side === 'buy' ? 'Bought' : 'Sold'} {formatCurrency(amount)} of {selectedSymbol}
              </p>
              {/* Vestor cheers */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3, ease: 'easeOut' as const }}
                className="text-sm text-cyan-400 mt-3 italic"
              >
                &quot;Nice move, trader!&quot; -- Vestor
              </motion.p>
            </motion.div>
          ) : (
            /* Trade Form */
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Symbol Search */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1.5">
                  Symbol
                </label>
                {selectedSymbol ? (
                  <div className="flex items-center justify-between bg-cyan-500/10 border border-cyan-500/30 rounded-lg px-4 py-2">
                    <div>
                      <span className="text-sm font-semibold text-white">{selectedSymbol}</span>
                      {selectedAsset && (
                        <span className="text-xs text-gray-400 ml-2">{selectedAsset.name}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {selectedAsset && (
                        <span className="text-sm font-mono text-cyan-400">
                          {formatCurrency(selectedAsset.price)}
                        </span>
                      )}
                      <button
                        onClick={() => setSelectedSymbol(null)}
                        className="text-gray-500 hover:text-red-400 text-sm"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Input
                      placeholder="Search symbol..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      autoFocus
                    />
                    {/* Quick picks */}
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_QUICK_SYMBOLS.map((sym) => {
                        const asset = symbols.find((s) => s.symbol === sym);
                        if (!asset) return null;
                        return (
                          <button
                            key={sym}
                            onClick={() => {
                              setSelectedSymbol(sym);
                              setSearch('');
                            }}
                            className="px-2.5 py-1 text-[11px] rounded border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                          >
                            {sym}
                          </button>
                        );
                      })}
                    </div>
                    {/* Search results */}
                    {search.trim() && filteredSymbols.length > 0 && (
                      <div className="max-h-40 overflow-y-auto rounded-lg border border-[#1a1a2e] bg-[#0a0a0f]">
                        {filteredSymbols.slice(0, 6).map((s) => (
                          <button
                            key={s.symbol}
                            onClick={() => {
                              setSelectedSymbol(s.symbol);
                              setSearch('');
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-cyan-500/10 transition-colors flex items-center justify-between"
                          >
                            <span className="text-sm font-medium text-white">{s.symbol}</span>
                            <span className="text-xs text-gray-500">{formatCurrency(s.price)}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Buy/Sell Toggle */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1.5">
                  Action
                </label>
                <div className="flex rounded-lg overflow-hidden border border-[#1a1a2e]">
                  <button
                    onClick={() => setSide('buy')}
                    className={cn(
                      'flex-1 py-2.5 text-sm font-medium transition-colors',
                      side === 'buy'
                        ? 'bg-emerald-500/20 text-emerald-400 border-r border-emerald-500/30'
                        : 'bg-transparent text-gray-500 border-r border-[#1a1a2e]',
                    )}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setSide('sell')}
                    className={cn(
                      'flex-1 py-2.5 text-sm font-medium transition-colors',
                      side === 'sell'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-transparent text-gray-500',
                    )}
                  >
                    Sell
                  </button>
                </div>
              </div>

              {/* Dollar Amount */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1.5">
                  Amount (USD)
                </label>
                <Input
                  type="number"
                  placeholder="Enter dollar amount..."
                  value={dollarAmount}
                  onChange={(e) => setDollarAmount(e.target.value)}
                  min={0}
                  step={100}
                />
                {side === 'buy' && (
                  <p className="text-xs text-gray-500 mt-1">
                    Available: {formatCurrency(cash)}
                  </p>
                )}
              </div>

              {/* Quick amount buttons */}
              {side === 'buy' && cash > 0 && (
                <div className="flex gap-2">
                  {[0.1, 0.25, 0.5, 1].map((frac) => (
                    <button
                      key={frac}
                      onClick={() => setDollarAmount(String(Math.floor(cash * frac)))}
                      className="flex-1 py-1.5 text-[11px] rounded border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                    >
                      {frac === 1 ? 'Max' : `${frac * 100}%`}
                    </button>
                  ))}
                </div>
              )}

              {/* Order Summary */}
              {selectedSymbol && amount > 0 && selectedAsset && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                  className="rounded-lg bg-[#0a0a0f] border border-[#1a1a2e] p-4 space-y-2"
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      {side === 'buy' ? 'Buying' : 'Selling'}
                    </span>
                    <span className="text-white font-medium">{selectedSymbol}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Amount</span>
                    <span className="text-white font-mono">{formatCurrency(amount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Est. Shares</span>
                    <span className="text-white font-mono">{quantity.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Price</span>
                    <span className="text-white font-mono">
                      {formatCurrency(selectedAsset.price)}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Confirm Button */}
              <NeonButton
                onClick={handleConfirm}
                disabled={!canExecute}
                className={cn(
                  'w-full',
                  !canExecute && 'opacity-50 cursor-not-allowed',
                )}
              >
                {side === 'buy' ? 'Confirm Buy' : 'Confirm Sell'}
              </NeonButton>
            </motion.div>
          )}
        </AnimatePresence>
      </BottomSheet>
    </>
  );
}
