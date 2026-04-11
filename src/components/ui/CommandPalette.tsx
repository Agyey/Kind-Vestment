'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShortcut, getRegisteredShortcuts, formatShortcutLabel } from '@/lib/keyboard-shortcuts';
import { cn } from '@/lib/cn';

interface CommandItem {
  id: string;
  label: string;
  category: 'Navigation' | 'Stocks' | 'Actions' | 'Settings';
  shortcut?: string;
  action: () => void;
}

const NAVIGATION_COMMANDS: CommandItem[] = [
  { id: 'nav-home', label: 'Go to Dashboard', category: 'Navigation', action: () => (window.location.href = '/') },
  { id: 'nav-simulator', label: 'Go to Simulator', category: 'Navigation', action: () => (window.location.href = '/simulator') },
  { id: 'nav-market', label: 'Go to Market', category: 'Navigation', action: () => (window.location.href = '/market') },
  { id: 'nav-scenarios', label: 'Go to Scenarios', category: 'Navigation', action: () => (window.location.href = '/scenarios') },
  { id: 'nav-leaderboard', label: 'Go to Leaderboard', category: 'Navigation', action: () => (window.location.href = '/leaderboard') },
  { id: 'nav-achievements', label: 'Go to Achievements', category: 'Navigation', action: () => (window.location.href = '/achievements') },
  { id: 'nav-watchlists', label: 'Go to Watchlists', category: 'Navigation', action: () => (window.location.href = '/watchlists') },
  { id: 'nav-settings', label: 'Go to Settings', category: 'Navigation', action: () => (window.location.href = '/settings') },
  { id: 'nav-profile', label: 'Go to Profile', category: 'Navigation', action: () => (window.location.href = '/profile') },
  { id: 'nav-social', label: 'Go to Social', category: 'Navigation', action: () => (window.location.href = '/social') },
  { id: 'nav-screener', label: 'Go to Screener', category: 'Navigation', action: () => (window.location.href = '/screener') },
  { id: 'nav-tools', label: 'Go to Tools', category: 'Navigation', action: () => (window.location.href = '/tools') },
];

const STOCK_COMMANDS: CommandItem[] = [
  { id: 'stock-aapl', label: 'View AAPL (Apple)', category: 'Stocks', action: () => (window.location.href = '/stocks/AAPL') },
  { id: 'stock-msft', label: 'View MSFT (Microsoft)', category: 'Stocks', action: () => (window.location.href = '/stocks/MSFT') },
  { id: 'stock-googl', label: 'View GOOGL (Alphabet)', category: 'Stocks', action: () => (window.location.href = '/stocks/GOOGL') },
  { id: 'stock-amzn', label: 'View AMZN (Amazon)', category: 'Stocks', action: () => (window.location.href = '/stocks/AMZN') },
  { id: 'stock-tsla', label: 'View TSLA (Tesla)', category: 'Stocks', action: () => (window.location.href = '/stocks/TSLA') },
  { id: 'stock-spy', label: 'View SPY (S&P 500 ETF)', category: 'Stocks', action: () => (window.location.href = '/stocks/SPY') },
];

const ACTION_COMMANDS: CommandItem[] = [
  { id: 'action-buy', label: 'Buy Stock', category: 'Actions' as const, shortcut: 'B', action: () => {} },
  { id: 'action-sell', label: 'Sell Stock', category: 'Actions' as const, shortcut: 'S', action: () => {} },
  { id: 'action-search', label: 'Search Stocks', category: 'Actions' as const, shortcut: '/', action: () => {} },
];

const SETTINGS_COMMANDS: CommandItem[] = [
  { id: 'settings-theme', label: 'Change Theme', category: 'Settings' as const, action: () => (window.location.href = '/settings') },
  { id: 'settings-shortcuts', label: 'View Keyboard Shortcuts', category: 'Settings' as const, shortcut: '?', action: () => {} },
];

const ALL_COMMANDS: CommandItem[] = [
  ...NAVIGATION_COMMANDS,
  ...STOCK_COMMANDS,
  ...ACTION_COMMANDS,
  ...SETTINGS_COMMANDS,
];

const RECENT_KEY = 'kv-cmd-recent';
const MAX_RECENT = 5;

function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function addRecentSearch(id: string): void {
  const recent = getRecentSearches().filter((r) => r !== id);
  recent.unshift(id);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)));
}

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;

  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useShortcut('k', () => setOpen(true), {
    modifiers: ['ctrl'],
    description: 'Open command palette',
  });

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const filtered = useMemo(() => {
    if (!query.trim()) {
      const recent = getRecentSearches();
      const recentItems = recent
        .map((id) => ALL_COMMANDS.find((c) => c.id === id))
        .filter(Boolean) as CommandItem[];
      if (recentItems.length > 0) return recentItems;
      return ALL_COMMANDS.slice(0, 10);
    }
    return ALL_COMMANDS.filter((c) => fuzzyMatch(query, c.label));
  }, [query]);

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    for (const item of filtered) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return groups;
  }, [filtered]);

  const flatItems = useMemo(() => {
    const items: CommandItem[] = [];
    for (const category of Object.keys(grouped)) {
      items.push(...grouped[category]);
    }
    return items;
  }, [grouped]);

  const executeItem = useCallback(
    (item: CommandItem) => {
      addRecentSearch(item.id);
      setOpen(false);
      item.action();
    },
    [],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((i) => Math.min(i + 1, flatItems.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((i) => Math.max(i - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (flatItems[selectedIndex]) executeItem(flatItems[selectedIndex]);
          break;
        case 'Escape':
          e.preventDefault();
          setOpen(false);
          break;
      }
    },
    [flatItems, selectedIndex, executeItem],
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />

          {/* Palette */}
          <motion.div
            className="fixed inset-x-0 top-[15%] z-[101] mx-auto w-full max-w-lg"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' as const }}
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d14] shadow-2xl shadow-cyan-500/5">
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <span className="text-white/40 text-sm">&#x1F50D;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search commands, pages, stocks..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
                />
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/30">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto p-2">
                {flatItems.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-white/40">
                    No results found
                  </p>
                )}

                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category} className="mb-2">
                    <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/30">
                      {query.trim() ? category : items === getRecentSearches().map((id) => ALL_COMMANDS.find((c) => c.id === id)).filter(Boolean) ? 'Recent' : category}
                    </p>
                    {items.map((item) => {
                      flatIndex++;
                      const idx = flatIndex;
                      return (
                        <button
                          key={item.id}
                          onClick={() => executeItem(item)}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={cn(
                            'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors',
                            idx === selectedIndex
                              ? 'bg-cyan-500/10 text-cyan-300'
                              : 'text-white/70 hover:bg-white/5',
                          )}
                        >
                          <span>{item.label}</span>
                          {item.shortcut && (
                            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/30">
                              {item.shortcut}
                            </kbd>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2 text-[10px] text-white/30">
                <span><kbd className="font-mono">&uarr;&darr;</kbd> navigate</span>
                <span><kbd className="font-mono">Enter</kbd> select</span>
                <span><kbd className="font-mono">Esc</kbd> close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
