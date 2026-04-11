'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/cn';
import {
  type DCAConfig,
  type DCAFrequency,
  type DCAResult,
  calculateDCASchedule,
  getNextExecutionDate,
} from '@/lib/dca';
import type { OHLCVBar } from '@/types';

interface DCASetupProps {
  symbol: string;
  priceHistory?: OHLCVBar[];
  className?: string;
}

export function DCASetup({ symbol, priceHistory, className }: DCASetupProps) {
  const [amount, setAmount] = useState(100);
  const [frequency, setFrequency] = useState<DCAFrequency>('weekly');
  const [enabled, setEnabled] = useState(false);

  const startDate =
    priceHistory && priceHistory.length > 0 ? priceHistory[0].date : new Date().toISOString().slice(0, 10);

  const config: DCAConfig = useMemo(
    () => ({ symbol, dollarAmount: amount, frequency, startDate, enabled }),
    [symbol, amount, frequency, startDate, enabled],
  );

  const results: DCAResult[] = useMemo(() => {
    if (!priceHistory || priceHistory.length === 0) return [];
    return calculateDCASchedule(config, priceHistory);
  }, [config, priceHistory]);

  const lastResult = results[results.length - 1];
  const nextExec = getNextExecutionDate(new Date(), frequency);

  return (
    <div
      className={cn(
        'rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] p-4',
        className,
      )}
    >
      <h3 className="mb-3 text-sm font-medium text-gray-300">
        Dollar-Cost Averaging
      </h3>

      <div className="space-y-3">
        {/* Symbol */}
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-wider text-gray-500">
            Symbol
          </label>
          <div className="rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2 text-sm text-cyan-400">
            {symbol}
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-wider text-gray-500">
            Amount per interval ($)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Math.max(1, Number(e.target.value)))}
            min={1}
            step={25}
            className="w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50"
          />
        </div>

        {/* Frequency */}
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-wider text-gray-500">
            Frequency
          </label>
          <div className="flex gap-1">
            {(['daily', 'weekly', 'monthly'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFrequency(f)}
                className={cn(
                  'flex-1 rounded-lg border px-2 py-1.5 text-xs capitalize transition-colors',
                  frequency === f
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400'
                    : 'border-[#1a1a2e] bg-[#0d0d1a] text-gray-500 hover:text-gray-300',
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Enable toggle */}
        <button
          onClick={() => setEnabled(!enabled)}
          className={cn(
            'w-full rounded-lg border py-2 text-xs font-medium transition-colors',
            enabled
              ? 'border-green-500/50 bg-green-500/10 text-green-400'
              : 'border-[#1a1a2e] bg-[#0d0d1a] text-gray-500 hover:text-gray-300',
          )}
        >
          {enabled ? 'DCA Active' : 'Enable DCA'}
        </button>
      </div>

      {/* Schedule info */}
      <div className="mt-4 space-y-2 border-t border-[#1a1a2e] pt-3">
        <div className="flex justify-between text-[11px]">
          <span className="text-gray-500">Next execution</span>
          <span className="text-gray-300">{nextExec.toLocaleDateString()}</span>
        </div>

        {lastResult && (
          <>
            <div className="flex justify-between text-[11px]">
              <span className="text-gray-500">Total invested</span>
              <span className="text-gray-300">
                ${lastResult.totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-gray-500">Avg cost basis</span>
              <span className="text-gray-300">
                ${lastResult.averageCost.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-gray-500">Total shares</span>
              <span className="text-gray-300">
                {lastResult.totalShares.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-gray-500">Current value</span>
              <span
                className={
                  lastResult.currentValue >= lastResult.totalInvested
                    ? 'text-green-400'
                    : 'text-red-400'
                }
              >
                ${lastResult.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-gray-500">P&L</span>
              <span
                className={
                  lastResult.currentValue - lastResult.totalInvested >= 0
                    ? 'text-green-400'
                    : 'text-red-400'
                }
              >
                {((lastResult.currentValue / lastResult.totalInvested - 1) * 100).toFixed(2)}%
              </span>
            </div>
            <div className="mt-1 text-[10px] text-gray-600">
              {results.length} executions over backtest period
            </div>
          </>
        )}
      </div>
    </div>
  );
}
