'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { formatCurrency, formatCompactNumber } from '@/lib/format';
import { cn } from '@/lib/cn';
import { SCREENER_STOCKS } from '@/data/screener-stocks';

interface PeerComparisonProps {
  symbols: string[];
}

export function PeerComparison({ symbols }: PeerComparisonProps) {
  const peers = SCREENER_STOCKS.filter((s) => symbols.includes(s.symbol));

  if (peers.length === 0) {
    return <p className="text-sm text-gray-500">No peer data available</p>;
  }

  const metrics: { label: string; key: string; format: (v: number | null) => string }[] = [
    { label: 'Price', key: 'price', format: (v) => v !== null ? formatCurrency(v) : 'N/A' },
    { label: 'P/E Ratio', key: 'pe', format: (v) => v !== null ? v.toFixed(1) : 'N/A' },
    { label: 'EPS', key: 'eps', format: (v) => v !== null ? `$${v.toFixed(2)}` : 'N/A' },
    { label: 'Market Cap', key: 'marketCap', format: (v) => v !== null ? formatCompactNumber(v) : 'N/A' },
    { label: 'Div Yield', key: 'dividendYield', format: (v) => v !== null ? `${v.toFixed(1)}%` : 'N/A' },
    { label: 'Beta', key: 'beta', format: (v) => v !== null ? v.toFixed(2) : 'N/A' },
    { label: '% Change', key: 'change', format: (v) => v !== null ? `${v >= 0 ? '+' : ''}${v.toFixed(1)}%` : 'N/A' },
  ];

  return (
    <Card size="sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1a1a2e]">
              <th className="text-left text-[10px] text-gray-500 uppercase pb-2 pr-4">Metric</th>
              {peers.map((p) => (
                <th key={p.symbol} className="text-right text-[10px] text-gray-500 uppercase pb-2 px-2">{p.symbol}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((m) => {
              const values = peers.map((p) => {
                const v = p[m.key as keyof typeof p];
                return typeof v === 'number' ? v : null;
              });
              const numValues = values.filter((v) => v !== null) as number[];
              const best = m.key === 'beta' ? undefined : Math.max(...numValues);

              return (
                <tr key={m.label} className="border-b border-[#1a1a2e]/30">
                  <td className="text-xs text-gray-400 py-2 pr-4">{m.label}</td>
                  {peers.map((p, i) => {
                    const val = values[i];
                    const isBest = val !== null && val === best && numValues.length > 1 && m.key !== 'change';
                    return (
                      <td key={p.symbol} className={cn('text-right text-xs py-2 px-2', isBest ? 'text-cyan-400 font-semibold' : 'text-gray-300')}>
                        {m.format(val)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
