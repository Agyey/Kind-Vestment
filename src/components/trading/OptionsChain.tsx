'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { generateMockOptionsChain, generateExpirationDates } from '@/lib/options';
import type { OptionContract } from '@/types/options';

interface OptionsChainProps {
  underlying: string;
  currentPrice: number;
  onSelectContract?: (contract: OptionContract) => void;
  selectedContract?: OptionContract | null;
}

function formatNumber(n: number, decimals = 2): string {
  return n.toFixed(decimals);
}

function formatVolume(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

export default function OptionsChain({
  underlying,
  currentPrice,
  onSelectContract,
  selectedContract,
}: OptionsChainProps) {
  const expirations = useMemo(() => generateExpirationDates(), []);
  const [activeExpiration, setActiveExpiration] = useState(expirations[0]);

  const chain = useMemo(
    () => generateMockOptionsChain(underlying, currentPrice, activeExpiration),
    [underlying, currentPrice, activeExpiration],
  );

  // Separate calls and puts, group by strike
  const strikes = useMemo(() => {
    const strikeSet = new Set<number>();
    chain.forEach((c) => strikeSet.add(c.strike));
    return Array.from(strikeSet).sort((a, b) => a - b);
  }, [chain]);

  const callsByStrike = useMemo(() => {
    const map = new Map<number, OptionContract>();
    chain.filter((c) => c.type === 'call').forEach((c) => map.set(c.strike, c));
    return map;
  }, [chain]);

  const putsByStrike = useMemo(() => {
    const map = new Map<number, OptionContract>();
    chain.filter((c) => c.type === 'put').forEach((c) => map.set(c.strike, c));
    return map;
  }, [chain]);

  // Find the strike closest to current price for the indicator
  const atmStrike = useMemo(() => {
    let closest = strikes[0];
    let minDiff = Infinity;
    for (const s of strikes) {
      const diff = Math.abs(s - currentPrice);
      if (diff < minDiff) { minDiff = diff; closest = s; }
    }
    return closest;
  }, [strikes, currentPrice]);

  const colHeaders = ['Bid', 'Ask', 'Last', 'Vol', 'OI', 'IV', '\u0394'];

  const renderContractRow = (contract: OptionContract | undefined, side: 'call' | 'put') => {
    if (!contract) {
      return colHeaders.map((_, i) => (
        <td key={i} className="px-1.5 py-1 text-center text-gray-600 text-[11px]">-</td>
      ));
    }

    const isSelected = selectedContract?.symbol === contract.symbol;

    return [
      <td key="bid" className="px-1.5 py-1 text-center text-[11px] text-emerald-400 tabular-nums">
        {formatNumber(contract.bid)}
      </td>,
      <td key="ask" className="px-1.5 py-1 text-center text-[11px] text-rose-400 tabular-nums">
        {formatNumber(contract.ask)}
      </td>,
      <td key="last" className="px-1.5 py-1 text-center text-[11px] text-gray-200 tabular-nums">
        {formatNumber(contract.last)}
      </td>,
      <td key="vol" className="px-1.5 py-1 text-center text-[11px] text-gray-400 tabular-nums">
        {formatVolume(contract.volume)}
      </td>,
      <td key="oi" className="px-1.5 py-1 text-center text-[11px] text-gray-400 tabular-nums">
        {formatVolume(contract.openInterest)}
      </td>,
      <td key="iv" className="px-1.5 py-1 text-center text-[11px] text-purple-400 tabular-nums">
        {contract.impliedVolatility.toFixed(1)}%
      </td>,
      <td key="delta" className="px-1.5 py-1 text-center text-[11px] text-cyan-400 tabular-nums">
        {contract.delta.toFixed(2)}
      </td>,
    ];
  };

  return (
    <div className="w-full bg-[#0a0a1a] rounded-xl border border-[#1a1a2e] overflow-hidden">
      {/* Expiration tabs */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-[#1a1a2e] bg-[#0f0f1f]">
        <span className="text-xs text-gray-500 mr-2">Expiry:</span>
        {expirations.map((exp) => {
          const date = new Date(exp + 'T00:00:00');
          const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          const isActive = exp === activeExpiration;
          return (
            <button
              key={exp}
              onClick={() => setActiveExpiration(exp)}
              className={cn(
                'px-3 py-1 rounded text-xs font-medium transition-all duration-200',
                isActive
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-[#1a1a2e]',
              )}
            >
              {label}
            </button>
          );
        })}
        <div className="ml-auto text-xs text-gray-500">
          {underlying} <span className="text-cyan-400">${currentPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="border-b border-[#1a1a2e]">
              {/* Calls header */}
              <th colSpan={7} className="px-2 py-1.5 text-center text-[10px] font-semibold text-emerald-500 uppercase tracking-wider bg-emerald-500/5">
                Calls
              </th>
              {/* Strike header */}
              <th className="px-3 py-1.5 text-center text-[10px] font-semibold text-gray-400 uppercase tracking-wider bg-[#0f0f1f]">
                Strike
              </th>
              {/* Puts header */}
              <th colSpan={7} className="px-2 py-1.5 text-center text-[10px] font-semibold text-rose-500 uppercase tracking-wider bg-rose-500/5">
                Puts
              </th>
            </tr>
            <tr className="border-b border-[#1a1a2e] text-gray-500">
              {colHeaders.map((h) => (
                <th key={`call-${h}`} className="px-1.5 py-1 text-center text-[10px] font-medium">
                  {h}
                </th>
              ))}
              <th className="px-3 py-1 text-center text-[10px] font-medium bg-[#0f0f1f]" />
              {colHeaders.map((h) => (
                <th key={`put-${h}`} className="px-1.5 py-1 text-center text-[10px] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {strikes.map((strike) => {
                const call = callsByStrike.get(strike);
                const put = putsByStrike.get(strike);
                const isATM = strike === atmStrike;
                const callITM = call?.inTheMoney;
                const putITM = put?.inTheMoney;
                const isCallSelected = selectedContract?.symbol === call?.symbol;
                const isPutSelected = selectedContract?.symbol === put?.symbol;

                return (
                  <motion.tr
                    key={strike}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' as const }}
                    className={cn(
                      'border-b border-[#1a1a2e]/50 transition-colors',
                      isATM && 'border-b-2 border-b-cyan-500/40',
                    )}
                  >
                    {/* Calls side */}
                    <td
                      colSpan={7}
                      className={cn(
                        'p-0 cursor-pointer transition-colors',
                        callITM && 'bg-emerald-500/5',
                        isCallSelected && 'bg-cyan-500/10 ring-1 ring-inset ring-cyan-500/30',
                      )}
                      onClick={() => call && onSelectContract?.(call)}
                    >
                      <table className="w-full">
                        <tbody>
                          <tr className="hover:bg-[#1a1a2e]/60">
                            {renderContractRow(call, 'call')}
                          </tr>
                        </tbody>
                      </table>
                    </td>

                    {/* Strike column */}
                    <td
                      className={cn(
                        'px-3 py-1 text-center font-mono font-bold text-[11px] bg-[#0f0f1f]',
                        isATM ? 'text-cyan-400' : 'text-gray-300',
                      )}
                    >
                      {strike.toFixed(0)}
                      {isATM && (
                        <div className="text-[8px] text-cyan-500 font-normal">ATM</div>
                      )}
                    </td>

                    {/* Puts side */}
                    <td
                      colSpan={7}
                      className={cn(
                        'p-0 cursor-pointer transition-colors',
                        putITM && 'bg-rose-500/5',
                        isPutSelected && 'bg-cyan-500/10 ring-1 ring-inset ring-cyan-500/30',
                      )}
                      onClick={() => put && onSelectContract?.(put)}
                    >
                      <table className="w-full">
                        <tbody>
                          <tr className="hover:bg-[#1a1a2e]/60">
                            {renderContractRow(put, 'put')}
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
