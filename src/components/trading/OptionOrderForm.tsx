'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { OptionContract } from '@/types/options';

interface OptionOrderFormProps {
  contract: OptionContract | null;
  onSubmitOrder?: (order: {
    contract: OptionContract;
    side: 'buy' | 'sell';
    quantity: number;
    estimatedCost: number;
  }) => void;
  onCancel?: () => void;
}

export default function OptionOrderForm({
  contract,
  onSubmitOrder,
  onCancel,
}: OptionOrderFormProps) {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [quantity, setQuantity] = useState(1);
  const [confirming, setConfirming] = useState(false);

  const estimatedCost = useMemo(() => {
    if (!contract) return 0;
    const price = side === 'buy' ? contract.ask : contract.bid;
    return quantity * 100 * price;
  }, [contract, side, quantity]);

  const maxProfit = useMemo(() => {
    if (!contract) return { value: 0, label: 'N/A' };
    if (side === 'buy') {
      if (contract.type === 'call') {
        return { value: Infinity, label: 'Unlimited' };
      }
      // Long put: max profit = (strike - premium) * 100 * qty
      return {
        value: (contract.strike - contract.ask) * 100 * quantity,
        label: `$${((contract.strike - contract.ask) * 100 * quantity).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      };
    }
    // Selling
    return {
      value: estimatedCost,
      label: `$${estimatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    };
  }, [contract, side, quantity, estimatedCost]);

  const maxLoss = useMemo(() => {
    if (!contract) return { value: 0, label: 'N/A' };
    if (side === 'buy') {
      // Max loss is the premium paid
      return {
        value: estimatedCost,
        label: `$${estimatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      };
    }
    // Selling
    if (contract.type === 'call') {
      return { value: Infinity, label: 'Unlimited' };
    }
    // Short put: max loss = (strike - premium) * 100 * qty
    return {
      value: (contract.strike - contract.bid) * 100 * quantity,
      label: `$${((contract.strike - contract.bid) * 100 * quantity).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    };
  }, [contract, side, quantity, estimatedCost]);

  if (!contract) {
    return (
      <div className="bg-[#0a0a1a] rounded-xl border border-[#1a1a2e] p-4">
        <p className="text-gray-500 text-sm text-center">
          Select an option contract from the chain to trade
        </p>
      </div>
    );
  }

  const handleSubmit = () => {
    if (confirming) {
      onSubmitOrder?.({ contract, side, quantity, estimatedCost });
      setConfirming(false);
      setQuantity(1);
    } else {
      setConfirming(true);
    }
  };

  const expiryDate = new Date(contract.expiration + 'T00:00:00');
  const expiryLabel = expiryDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' as const }}
      className="bg-[#0a0a1a] rounded-xl border border-[#1a1a2e] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1a1a2e] bg-[#0f0f1f]">
        <div className="flex items-center justify-between">
          <div>
            <span className={cn(
              'text-xs font-semibold uppercase px-1.5 py-0.5 rounded',
              contract.type === 'call'
                ? 'bg-emerald-500/15 text-emerald-400'
                : 'bg-rose-500/15 text-rose-400',
            )}>
              {contract.type}
            </span>
            <span className="ml-2 text-sm font-bold text-gray-200">
              {contract.underlying}
            </span>
            <span className="ml-2 text-sm text-gray-400">
              ${contract.strike}
            </span>
          </div>
          <span className="text-xs text-gray-500">{expiryLabel}</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Buy/Sell toggle */}
        <div className="flex rounded-lg bg-[#1a1a2e] p-0.5">
          {(['buy', 'sell'] as const).map((s) => (
            <button
              key={s}
              onClick={() => { setSide(s); setConfirming(false); }}
              className={cn(
                'flex-1 py-2 rounded-md text-sm font-semibold uppercase tracking-wide transition-all duration-200',
                side === s
                  ? s === 'buy'
                    ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_10px_rgba(0,255,136,0.1)]'
                    : 'bg-rose-500/20 text-rose-400 shadow-[0_0_10px_rgba(255,51,102,0.1)]'
                  : 'text-gray-500 hover:text-gray-300',
              )}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Contract info */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-[#1a1a2e]/50 rounded-lg p-2">
            <span className="text-gray-500">Bid</span>
            <div className="text-emerald-400 font-mono font-semibold">
              ${contract.bid.toFixed(2)}
            </div>
          </div>
          <div className="bg-[#1a1a2e]/50 rounded-lg p-2">
            <span className="text-gray-500">Ask</span>
            <div className="text-rose-400 font-mono font-semibold">
              ${contract.ask.toFixed(2)}
            </div>
          </div>
          <div className="bg-[#1a1a2e]/50 rounded-lg p-2">
            <span className="text-gray-500">IV</span>
            <div className="text-purple-400 font-mono font-semibold">
              {contract.impliedVolatility.toFixed(1)}%
            </div>
          </div>
          <div className="bg-[#1a1a2e]/50 rounded-lg p-2">
            <span className="text-gray-500">Delta</span>
            <div className="text-cyan-400 font-mono font-semibold">
              {contract.delta.toFixed(3)}
            </div>
          </div>
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-xs text-gray-500 mb-1">
            Contracts (x100 shares each)
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-md bg-[#1a1a2e] text-gray-400 hover:text-gray-200 hover:bg-[#252542] transition-colors text-lg font-bold"
            >
              -
            </button>
            <input
              type="number"
              min={1}
              max={999}
              value={quantity}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (!isNaN(v) && v >= 1) setQuantity(v);
              }}
              className="flex-1 h-8 rounded-md bg-[#1a1a2e] border border-[#252542] text-center text-gray-200 text-sm font-mono focus:outline-none focus:border-cyan-500/50"
            />
            <button
              onClick={() => setQuantity((q) => Math.min(999, q + 1))}
              className="w-8 h-8 rounded-md bg-[#1a1a2e] text-gray-400 hover:text-gray-200 hover:bg-[#252542] transition-colors text-lg font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Cost estimate */}
        <div className="bg-[#1a1a2e]/50 rounded-lg p-3 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">
              {side === 'buy' ? 'Estimated Cost' : 'Estimated Credit'}
            </span>
            <span className={cn(
              'font-mono font-bold',
              side === 'buy' ? 'text-rose-400' : 'text-emerald-400',
            )}>
              ${estimatedCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Max Profit</span>
            <span className="text-emerald-400 font-mono">{maxProfit.label}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Max Loss</span>
            <span className="text-rose-400 font-mono">{maxLoss.label}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Break Even</span>
            <span className="text-gray-300 font-mono">
              ${contract.type === 'call'
                ? (contract.strike + (side === 'buy' ? contract.ask : contract.bid)).toFixed(2)
                : (contract.strike - (side === 'buy' ? contract.ask : contract.bid)).toFixed(2)
              }
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          {onCancel && (
            <button
              onClick={() => { onCancel(); setConfirming(false); }}
              className="flex-1 py-2.5 rounded-lg text-sm font-medium text-gray-400 bg-[#1a1a2e] hover:bg-[#252542] transition-colors"
            >
              Cancel
            </button>
          )}
          <motion.button
            onClick={handleSubmit}
            whileTap={{ scale: 0.97 }}
            className={cn(
              'flex-1 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide transition-all duration-200',
              confirming
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse'
                : side === 'buy'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30',
            )}
          >
            {confirming
              ? 'Confirm Order'
              : `${side === 'buy' ? 'Buy' : 'Sell'} ${quantity} Contract${quantity !== 1 ? 's' : ''}`
            }
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
