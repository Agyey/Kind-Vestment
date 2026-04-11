'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { SCREENER_STOCKS, SECTORS } from '@/data/screener-stocks';

interface SectorData {
  sector: string;
  change: number;
  stocks: { symbol: string; name: string; change: number }[];
}

function getSectorData(): SectorData[] {
  return SECTORS.map((sector) => {
    const stocks = SCREENER_STOCKS.filter((s) => s.sector === sector);
    const avg = stocks.reduce((sum, s) => sum + s.change, 0) / (stocks.length || 1);
    return {
      sector,
      change: avg,
      stocks: stocks.map((s) => ({ symbol: s.symbol, name: s.name, change: s.change })).sort((a, b) => b.change - a.change),
    };
  }).sort((a, b) => b.change - a.change);
}

export function SectorChart() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const sectors = getSectorData();
  const maxAbs = Math.max(...sectors.map((s) => Math.abs(s.change)), 1);

  return (
    <div className="space-y-2">
      {sectors.map((sp) => {
        const isUp = sp.change >= 0;
        const width = (Math.abs(sp.change) / maxAbs) * 100;

        return (
          <div key={sp.sector}>
            <button
              onClick={() => setExpanded(expanded === sp.sector ? null : sp.sector)}
              className="w-full flex items-center gap-3 py-2 hover:bg-white/[0.02] rounded-lg transition-colors px-2"
            >
              <span className="text-xs text-gray-300 w-44 shrink-0 text-left truncate">{sp.sector}</span>
              <div className="flex-1 h-6 bg-[#0a0a0f] rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className={cn('h-full rounded', isUp ? 'bg-emerald-500/50' : 'bg-rose-500/50')}
                />
              </div>
              <span className={cn('text-xs font-bold w-14 text-right', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                {isUp ? '+' : ''}{sp.change.toFixed(1)}%
              </span>
            </button>

            <AnimatePresence>
              {expanded === sp.sector && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                  className="overflow-hidden"
                >
                  <div className="pl-4 pr-2 py-2 space-y-1">
                    {sp.stocks.map((s) => (
                      <Link
                        key={s.symbol}
                        href={`/stocks/${s.symbol}`}
                        className="flex items-center justify-between py-1 text-xs hover:text-cyan-400 transition-colors"
                      >
                        <span className="text-gray-300">{s.symbol} <span className="text-gray-500">{s.name}</span></span>
                        <span className={s.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                          {s.change >= 0 ? '+' : ''}{s.change.toFixed(1)}%
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
