'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Sparkline } from '@/components/ui/Sparkline';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import { useWatchlistStore } from '@/stores/useWatchlistStore';

interface SymbolPrice {
  price: number;
  change: number;
  changePercent: number;
  sparkline: number[];
}

export default function WatchlistsPage() {
  const { watchlists, createWatchlist, deleteWatchlist, removeSymbol } = useWatchlistStore();
  const [activeId, setActiveId] = useState(watchlists[0]?.id ?? '');
  const [prices, setPrices] = useState<Record<string, SymbolPrice>>({});
  const [newName, setNewName] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [addSymbol, setAddSymbol] = useState('');

  const activeWatchlist = watchlists.find((w) => w.id === activeId);

  const fetchPrices = useCallback(async (symbols: string[]) => {
    if (symbols.length === 0) return;
    const results: Record<string, SymbolPrice> = {};
    await Promise.all(
      symbols.map(async (sym) => {
        try {
          const res = await fetch(`/api/trade/quote?symbol=${sym}`);
          const data = await res.json();
          if (data?.quote) {
            results[sym] = {
              price: data.quote.price,
              change: data.quote.change,
              changePercent: data.quote.changePercent,
              sparkline: [],
            };
          }
        } catch {}
      }),
    );
    setPrices((prev) => ({ ...prev, ...results }));
  }, []);

  useEffect(() => {
    if (activeWatchlist) fetchPrices(activeWatchlist.symbols);
  }, [activeWatchlist, fetchPrices]);

  const handleCreate = () => {
    if (!newName.trim()) return;
    const id = createWatchlist(newName.trim());
    setActiveId(id);
    setNewName('');
    setShowCreate(false);
  };

  const handleAddSymbol = () => {
    if (!addSymbol.trim() || !activeWatchlist) return;
    useWatchlistStore.getState().addSymbol(activeId, addSymbol.trim().toUpperCase());
    setAddSymbol('');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Watchlists</h1>
            <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>+ New</Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showCreate && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <Card size="sm">
                <div className="flex gap-2">
                  <input value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleCreate()} placeholder="Watchlist name" className="flex-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-1.5 text-sm text-gray-300" />
                  <Button variant="success" size="sm" onClick={handleCreate}>Create</Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {watchlists.map((w) => (
            <button
              key={w.id}
              onClick={() => setActiveId(w.id)}
              className={cn(
                'px-4 py-2 text-sm rounded-lg whitespace-nowrap transition-colors',
                w.id === activeId
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-[#1a1a2e] text-gray-400 border border-[#252542] hover:text-gray-200',
              )}
            >
              {w.name} ({w.symbols.length})
            </button>
          ))}
        </div>

        {activeWatchlist && (
          <>
            <Card size="sm">
              <div className="flex gap-2">
                <input
                  value={addSymbol}
                  onChange={(e) => setAddSymbol(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSymbol()}
                  placeholder="Add symbol (e.g., AAPL)"
                  className="flex-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-1.5 text-sm text-gray-300"
                />
                <Button variant="primary" size="sm" onClick={handleAddSymbol}>Add</Button>
              </div>
            </Card>

            <div className="space-y-2">
              {activeWatchlist.symbols.map((sym) => {
                const p = prices[sym];
                const isUp = (p?.changePercent ?? 0) >= 0;
                return (
                  <motion.div key={sym} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Card variant="interactive" size="sm">
                      <div className="flex items-center justify-between gap-3">
                        <Link href={`/stocks/${sym}`} className="flex-1 min-w-0">
                          <span className="font-semibold text-white">{sym}</span>
                        </Link>
                        <div className="w-20 h-8 shrink-0">
                          {p?.sparkline && p.sparkline.length > 0 && (
                            <Sparkline data={p.sparkline} color={isUp ? '#00ff88' : '#ff3366'} />
                          )}
                        </div>
                        <div className="text-right shrink-0 min-w-[80px]">
                          <p className="text-sm font-semibold text-gray-200">{p ? formatCurrency(p.price) : '--'}</p>
                          <p className={cn('text-xs', isUp ? 'text-emerald-400' : 'text-rose-400')}>
                            {p ? formatPercent(p.changePercent) : '--'}
                          </p>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <Link href={`/simulator?symbol=${sym}`}>
                            <Button variant="primary" size="sm">Trade</Button>
                          </Link>
                          <button
                            onClick={() => removeSymbol(activeId, sym)}
                            className="p-1.5 text-gray-500 hover:text-rose-400 transition-colors"
                            title="Remove"
                          >
                            &times;
                          </button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
              {activeWatchlist.symbols.length === 0 && (
                <p className="text-center text-gray-500 py-8 text-sm">No symbols in this watchlist yet</p>
              )}
            </div>

            {watchlists.length > 1 && (
              <button
                onClick={() => { deleteWatchlist(activeId); setActiveId(watchlists.find((w) => w.id !== activeId)?.id ?? ''); }}
                className="text-xs text-rose-400/60 hover:text-rose-400 transition-colors"
              >
                Delete watchlist
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
