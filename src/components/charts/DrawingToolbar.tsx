'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { DrawingType } from '@/lib/chart-drawings';

interface DrawingToolbarProps {
  activeTool: DrawingType | null;
  onSelectTool: (tool: DrawingType | null) => void;
  className?: string;
}

const TOOLS: { type: DrawingType; label: string; icon: ReactNode }[] = [
  {
    type: 'trendline',
    label: 'Trend Line',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="2" y1="14" x2="14" y2="2" />
      </svg>
    ),
  },
  {
    type: 'hline',
    label: 'Horizontal Line',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="1" y1="8" x2="15" y2="8" />
        <circle cx="1" cy="8" r="1.5" fill="currentColor" />
        <circle cx="15" cy="8" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    type: 'fib',
    label: 'Fibonacci',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1">
        <line x1="1" y1="2" x2="15" y2="2" />
        <line x1="1" y1="6" x2="15" y2="6" strokeDasharray="2 2" />
        <line x1="1" y1="8" x2="15" y2="8" strokeDasharray="2 2" />
        <line x1="1" y1="10.5" x2="15" y2="10.5" strokeDasharray="2 2" />
        <line x1="1" y1="14" x2="15" y2="14" />
      </svg>
    ),
  },
  {
    type: 'rect',
    label: 'Rectangle',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="12" height="8" rx="1" />
      </svg>
    ),
  },
  {
    type: 'text',
    label: 'Text Note',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3h10M8 3v10M5 13h6" />
      </svg>
    ),
  },
];

export function DrawingToolbar({ activeTool, onSelectTool, className }: DrawingToolbarProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1 rounded-xl border border-[#1a1a2e] bg-[#0a0a0f] p-1.5',
        className,
      )}
    >
      {TOOLS.map(({ type, label, icon }) => (
        <button
          key={type}
          onClick={() => onSelectTool(activeTool === type ? null : type)}
          title={label}
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
            activeTool === type
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-500 hover:bg-[#1a1a2e] hover:text-gray-300',
          )}
        >
          {icon}
        </button>
      ))}

      {/* Divider */}
      <div className="mx-1 border-t border-[#1a1a2e]" />

      {/* Clear tool */}
      <button
        onClick={() => onSelectTool(null)}
        title="Deselect"
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-[#1a1a2e] hover:text-gray-300',
          !activeTool && 'bg-[#1a1a2e]/50 text-gray-400',
        )}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 8a6 6 0 1112 0A6 6 0 012 8z" />
          <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
