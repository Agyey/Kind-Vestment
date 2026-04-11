'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency, formatCompactNumber } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SCREENER_STOCKS, SECTORS, SCREEN_PRESETS, type ScreenerFilter, type ScreenerStock } from '@/data/screener-stocks';

const defaultFilter: ScreenerFilter = {
  marketCapMin: 0,
  marketCapMax: Infinity,
  peMin: 0,
  peMax: 999,
  sector: '',
  divYieldMin: 0,
  priceMin: 0,
  priceMax: Infinity,
};

type SortKey = 'symbol' | 'price' | 'change' | 'marketCap' | 'pe' | 'dividendYield' | 'beta';

export default function ScreenerPage() {
  const [filter, setFilter] = useState<ScreenerFilter>(defaultFilter);
  const [sortKey, setSortKey] = useState<SortKey>('marketCap');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = useMemo(() => {
    let stocks = SCREENER_STOCKS.filter((s) => {
      if (s.marketCap < filter.marketCapMin) return false;
      if (filter.marketCapMax < Infinity && s.marketCap > filter.marketCapMax) return false;
      if (filter.sector && s.sector !== filter.sector) return false;
      if (s.dividendYield < filter.divYieldMin) return false;
      if (s.price < filter.priceMin) return false;
      if (filter.priceMax < Infinity && s.price > filter.priceMax) return false;
      if (s.pe !== null) {
        if (s.pe < filter.peMin || s.pe > filter.peMax) return false;
      } else if (filter.peMin > 0) {
        return false;
      }
      return true;
    });

    stocks.sort((a, b) => {
      const av = a[sortKey] ?? 0;
      const bv = b[sortKey] ?? 0;
      if (typeof av === 'string' && typeof bv === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });

    return stocks;
  }, [filter, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
  };

  const applyPreset = (preset: typeof SCREEN_PRESETS[number]) => {
    setFilter({ ...defaultFilter, ...preset.filter });
  };

  const SortHeader = ({ k, label, w }: { k: SortKey; label: string; w?: string }) => (
    <button onClick={() => toggleSort(k)} className={cn('text-left text-[10px] uppercase tracking-wider hover:text-gray-200 transition-colors', sortKey === k ? 'text-cyan-400' : 'text-gray-500', w)}>
      {label} {sortKey === k && (sortDir === 'asc' ? '\u2191' : '\u2193')}
    </button>
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <h1 className="text-2xl font-bold text-white">Stock Screener</h1>
          <p className="text-sm text-gray-400 mt-1">Filter and discover stocks by fundamentals</p>
        </motion.div>

        <div className="flex gap-2 flex-wrap">
          {SCREEN_PRESETS.map((p) => (
            <button key={p.name} onClick={() => applyPreset(p)} className="px-3 py-1.5 text-xs rounded-lg bg-[#1a1a2e] border border-[#252542] text-gray-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors">
              {p.name}
            </button>
          ))}
          <button onClick={() => setFilter(defaultFilter)} className="px-3 py-1.5 text-xs rounded-lg text-gray-500 hover:text-gray-300 transition-colors">
            Reset
          </button>
        </div>

        <Card size="sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] text-gray-500 uppercase">Sector</label>
              <select value={filter.sector} onChange={(e) => setFilter({ ...filter, sector: e.target.value })} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300">
                <option value="">All Sectors</option>
                {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-gray-500 uppercase">P/E Range</label>
              <div className="flex gap-1 mt-1">
                <input type="number" placeholder="Min" value={filter.peMin || ''} onChange={(e) => setFilter({ ...filter, peMin: Number(e.target.value) || 0 })} className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300" />
                <input type="number" placeholder="Max" value={filter.peMax < 999 ? filter.peMax : ''} onChange={(e) => setFilter({ ...filter, peMax: Number(e.target.value) || 999 })} className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300" />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-gray-500 uppercase">Min Div Yield %</label>
              <input type="number" placeholder="0" value={filter.divYieldMin || ''} onChange={(e) => setFilter({ ...filter, divYieldMin: Number(e.target.value) || 0 })} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 uppercase">Price Range</label>
              <div className="flex gap-1 mt-1">
                <input type="number" placeholder="Min" value={filter.priceMin || ''} onChange={(e) => setFilter({ ...filter, priceMin: Number(e.target.value) || 0 })} className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300" />
                <input type="number" placeholder="Max" value={filter.priceMax < Infinity ? filter.priceMax : ''} onChange={(e) => setFilter({ ...filter, priceMax: Number(e.target.value) || Infinity })} className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-2 py-1.5 text-xs text-gray-300" />
              </div>
            </div>
          </div>
        </Card>

        <Card size="sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1a1a2e]">
                  <th className="pb-2 text-left"><SortHeader k="symbol" label="Symbol" /></th>
                  <th className="pb-2 text-right"><SortHeader k="price" label="Price" /></th>
                  <th className="pb-2 text-right"><SortHeader k="change" label="Change" /></th>
                  <th className="pb-2 text-right hidden sm:table-cell"><SortHeader k="marketCap" label="Mkt Cap" /></th>
                  <th className="pb-2 text-right"><SortHeader k="pe" label="P/E" /></th>
                  <th className="pb-2 text-right hidden sm:table-cell"><SortHeader k="dividendYield" label="Div %" /></th>
                  <th className="pb-2 text-right hidden md:table-cell"><SortHeader k="beta" label="Beta" /></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.symbol} className="border-b border-[#1a1a2e]/50 hover:bg-white/[0.02] transition-colors">
                    <td className="py-2">
                      <Link href={`/stocks/${s.symbol}`} className="hover:text-cyan-400 transition-colors">
                        <span className="font-semibold text-white">{s.symbol}</span>
                        <span className="text-[10px] text-gray-500 block">{s.name}</span>
                      </Link>
                    </td>
                    <td className="py-2 text-right text-gray-200">{formatCurrency(s.price)}</td>
                    <td className={cn('py-2 text-right', s.change >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                      {s.change >= 0 ? '+' : ''}{s.change.toFixed(1)}%
                    </td>
                    <td className="py-2 text-right text-gray-400 hidden sm:table-cell">{formatCompactNumber(s.marketCap)}</td>
                    <td className="py-2 text-right text-gray-400">{s.pe?.toFixed(1) ?? 'N/A'}</td>
                    <td className="py-2 text-right text-gray-400 hidden sm:table-cell">{s.dividendYield.toFixed(1)}%</td>
                    <td className="py-2 text-right text-gray-400 hidden md:table-cell">{s.beta.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="text-center text-gray-500 py-8 text-sm">No stocks match your filters</p>}
          </div>
          <p className="text-[10px] text-gray-600 mt-3">{filtered.length} of {SCREENER_STOCKS.length} stocks</p>
        </Card>
      </div>
    </div>
  );
}
