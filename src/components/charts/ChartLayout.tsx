'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CandlestickChart } from './CandlestickChart';
import type { OHLCVBar } from '@/types';

type LayoutMode = 'single' | 'split-h' | 'split-v' | 'quad';

interface ChartLayoutProps {
  availableSymbols: string[];
  /** Data loader - parent must provide a way to get data for a symbol */
  getChartData?: (symbol: string) => OHLCVBar[];
  className?: string;
}

const LAYOUT_ICONS: { mode: LayoutMode; label: string; icon: ReactNode }[] = [
  {
    mode: 'single',
    label: 'Single',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="12" height="12" rx="1" />
      </svg>
    ),
  },
  {
    mode: 'split-h',
    label: 'Split Horizontal',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="12" height="12" rx="1" />
        <line x1="8" y1="2" x2="8" y2="14" />
      </svg>
    ),
  },
  {
    mode: 'split-v',
    label: 'Split Vertical',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="12" height="12" rx="1" />
        <line x1="2" y1="8" x2="14" y2="8" />
      </svg>
    ),
  },
  {
    mode: 'quad',
    label: 'Quad',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="12" height="12" rx="1" />
        <line x1="8" y1="2" x2="8" y2="14" />
        <line x1="2" y1="8" x2="14" y2="8" />
      </svg>
    ),
  },
];

function panelCount(mode: LayoutMode): number {
  switch (mode) {
    case 'single': return 1;
    case 'split-h': case 'split-v': return 2;
    case 'quad': return 4;
  }
}

export function ChartLayout({ availableSymbols, getChartData, className }: ChartLayoutProps) {
  const [layout, setLayout] = useState<LayoutMode>('single');
  const [panels, setPanels] = useState<string[]>([
    availableSymbols[0] ?? 'AAPL',
    availableSymbols[1] ?? availableSymbols[0] ?? 'MSFT',
    availableSymbols[2] ?? availableSymbols[0] ?? 'GOOGL',
    availableSymbols[3] ?? availableSymbols[0] ?? 'AMZN',
  ]);

  const count = panelCount(layout);

  const handleSymbolChange = (index: number, symbol: string) => {
    setPanels((prev) => {
      const next = [...prev];
      next[index] = symbol;
      return next;
    });
  };

  const gridClass = (() => {
    switch (layout) {
      case 'single': return 'grid-cols-1 grid-rows-1';
      case 'split-h': return 'grid-cols-2 grid-rows-1 max-md:grid-cols-1';
      case 'split-v': return 'grid-cols-1 grid-rows-2';
      case 'quad': return 'grid-cols-2 grid-rows-2 max-md:grid-cols-1 max-md:grid-rows-1';
    }
  })();

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {/* Toolbar */}
      <div className="flex items-center gap-1">
        {LAYOUT_ICONS.map(({ mode, label, icon }) => (
          <button
            key={mode}
            onClick={() => setLayout(mode)}
            title={label}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
              layout === mode
                ? 'bg-cyan-500/20 text-cyan-400'
                : 'text-gray-500 hover:bg-[#1a1a2e] hover:text-gray-300',
            )}
          >
            {icon}
          </button>
        ))}
      </div>

      {/* Charts grid */}
      <div className={cn('grid gap-1', gridClass)} style={{ minHeight: layout === 'single' ? 400 : 300 }}>
        {Array.from({ length: count }).map((_, idx) => {
          const sym = panels[idx] ?? availableSymbols[0] ?? 'AAPL';
          const chartData = getChartData ? getChartData(sym) : [];

          return (
            <div
              key={idx}
              className="flex flex-col overflow-hidden rounded-xl border border-[#1a1a2e] bg-[#0a0a0f]"
            >
              {/* Panel header with symbol selector */}
              <div className="flex items-center gap-2 border-b border-[#1a1a2e] px-2 py-1">
                <select
                  value={sym}
                  onChange={(e) => handleSymbolChange(idx, e.target.value)}
                  className="rounded border border-[#1a1a2e] bg-[#0d0d1a] px-2 py-0.5 text-xs text-cyan-400 outline-none"
                >
                  {availableSymbols.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <span className="text-[10px] text-gray-600">Panel {idx + 1}</span>
              </div>
              <div className="flex-1">
                <CandlestickChart
                  data={chartData}
                  height={layout === 'single' ? 370 : layout === 'quad' ? 200 : 260}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
