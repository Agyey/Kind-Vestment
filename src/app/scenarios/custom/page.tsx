'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { Input } from '@/components/ui/Input';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { ScenarioDefinition, PlaybackSpeed } from '@/types';

// ---- Types ----
interface SavedCustomScenario {
  id: string;
  title: string;
  symbols: string[];
  startDate: string;
  endDate: string;
  startingCash: number;
  speed: PlaybackSpeed;
  createdAt: number;
}

// ---- Symbol search data ----
const POPULAR_SYMBOLS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.' },
  { symbol: 'META', name: 'Meta Platforms' },
  { symbol: 'SPY', name: 'S&P 500 ETF' },
  { symbol: 'QQQ', name: 'Nasdaq 100 ETF' },
  { symbol: 'DIA', name: 'Dow Jones ETF' },
  { symbol: 'GLD', name: 'Gold ETF' },
  { symbol: 'TLT', name: 'Treasury Bond ETF' },
  { symbol: 'JPM', name: 'JPMorgan Chase' },
  { symbol: 'BAC', name: 'Bank of America' },
  { symbol: 'XLF', name: 'Financial Select ETF' },
  { symbol: 'V', name: 'Visa Inc.' },
  { symbol: 'JNJ', name: 'Johnson & Johnson' },
  { symbol: 'WMT', name: 'Walmart Inc.' },
  { symbol: 'DIS', name: 'Walt Disney Co.' },
  { symbol: 'NFLX', name: 'Netflix Inc.' },
];

const SPEED_OPTIONS: PlaybackSpeed[] = [1, 2, 5, 10];

const STORAGE_KEY = 'kindvest-custom-scenarios';

function loadSavedScenarios(): SavedCustomScenario[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveScenario(scenario: SavedCustomScenario) {
  const existing = loadSavedScenarios();
  const updated = [scenario, ...existing.filter((s) => s.id !== scenario.id)].slice(0, 20);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// Validate that the date range has at least some trading days
function validateDateRange(start: string, end: string): string | null {
  if (!start || !end) return 'Please select both start and end dates.';
  const s = new Date(start);
  const e = new Date(end);
  if (isNaN(s.getTime()) || isNaN(e.getTime())) return 'Invalid date format.';
  if (s >= e) return 'Start date must be before end date.';
  const diffDays = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
  if (diffDays < 5) return 'Date range must be at least 5 days.';
  if (diffDays > 1825) return 'Date range cannot exceed 5 years.';
  // Check the range falls within data availability (2000-present)
  if (s.getFullYear() < 2000) return 'Historical data is available from year 2000 onwards.';
  const today = new Date();
  if (e > today) return 'End date cannot be in the future.';
  return null;
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function CustomScenarioPage() {
  const router = useRouter();

  // Form state
  const [symbolSearch, setSymbolSearch] = useState('');
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startingCash, setStartingCash] = useState(100_000);
  const [speed, setSpeed] = useState<PlaybackSpeed>(2);
  const [error, setError] = useState<string | null>(null);

  // Saved scenarios
  const [savedScenarios, setSavedScenarios] = useState<SavedCustomScenario[]>(() =>
    loadSavedScenarios(),
  );
  const [showSaved, setShowSaved] = useState(false);

  const filteredSymbols = symbolSearch.trim()
    ? POPULAR_SYMBOLS.filter(
        (s) =>
          (s.symbol.toLowerCase().includes(symbolSearch.toLowerCase()) ||
            s.name.toLowerCase().includes(symbolSearch.toLowerCase())) &&
          !selectedSymbols.includes(s.symbol),
      )
    : [];

  const addSymbol = useCallback(
    (symbol: string) => {
      if (selectedSymbols.length >= 8) return;
      if (!selectedSymbols.includes(symbol)) {
        setSelectedSymbols((prev) => [...prev, symbol]);
      }
      setSymbolSearch('');
    },
    [selectedSymbols],
  );

  const removeSymbol = useCallback((symbol: string) => {
    setSelectedSymbols((prev) => prev.filter((s) => s !== symbol));
  }, []);

  const launchScenario = useCallback(() => {
    setError(null);

    if (selectedSymbols.length === 0) {
      setError('Please select at least one symbol.');
      return;
    }

    const dateError = validateDateRange(startDate, endDate);
    if (dateError) {
      setError(dateError);
      return;
    }

    if (startingCash < 1000 || startingCash > 10_000_000) {
      setError('Starting cash must be between $1,000 and $10,000,000.');
      return;
    }

    const id = `custom-${Date.now()}`;
    const saved: SavedCustomScenario = {
      id,
      title: `Custom: ${selectedSymbols.join(', ')} (${startDate} to ${endDate})`,
      symbols: selectedSymbols,
      startDate,
      endDate,
      startingCash,
      speed,
      createdAt: Date.now(),
    };

    saveScenario(saved);
    setSavedScenarios(loadSavedScenarios());

    // Build scenario definition and store in sessionStorage for the scenario player to read
    const scenarioDef: ScenarioDefinition = {
      id,
      title: saved.title,
      description: 'Your custom scenario with hand-picked symbols and date range.',
      difficulty: 'medium',
      thumbnail: '',
      historicalPeriod: {
        label: `${startDate} to ${endDate}`,
        startDate,
        endDate,
      },
      availableSymbols: selectedSymbols,
      startingCash,
      timeStepSeconds: speed,
      events: [],
      scoringWeights: {
        finalValue: 0.4,
        sharpeRatio: 0.25,
        maxDrawdown: 0.2,
        diversification: 0.15,
      },
      xpReward: 150,
      achievementIds: [],
    };

    sessionStorage.setItem(`scenario-${id}`, JSON.stringify(scenarioDef));
    router.push(`/scenarios/${id}`);
  }, [selectedSymbols, startDate, endDate, startingCash, speed, router]);

  const loadSaved = useCallback(
    (saved: SavedCustomScenario) => {
      setSelectedSymbols(saved.symbols);
      setStartDate(saved.startDate);
      setEndDate(saved.endDate);
      setStartingCash(saved.startingCash);
      setSpeed(saved.speed);
      setShowSaved(false);
    },
    [],
  );

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Custom Scenario Builder
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            Design your own scenario with your choice of symbols, dates, and parameters.
          </p>
        </motion.div>

        {/* Saved scenarios toggle */}
        {savedScenarios.length > 0 && (
          <div className="mt-4">
            <button
              onClick={() => setShowSaved(!showSaved)}
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              {showSaved ? 'Hide' : 'Show'} saved scenarios ({savedScenarios.length})
            </button>
            {showSaved && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
                className="mt-3 space-y-2"
              >
                {savedScenarios.map((s) => (
                  <GlowCard
                    key={s.id}
                    glow="cyan"
                    onClick={() => loadSaved(s)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">{s.title}</p>
                        <p className="text-xs text-gray-500">
                          {formatCurrency(s.startingCash)} | Speed: {s.speed}x
                        </p>
                      </div>
                      <p className="text-[10px] text-gray-600">
                        {new Date(s.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </GlowCard>
                ))}
              </motion.div>
            )}
          </div>
        )}

        {/* Form */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-8 space-y-6"
        >
          {/* Symbol Search */}
          <GlowCard glow="cyan">
            <h2 className="text-sm font-semibold text-white mb-3">
              Symbols <span className="text-gray-500">({selectedSymbols.length}/8)</span>
            </h2>

            {/* Selected */}
            {selectedSymbols.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedSymbols.map((sym) => (
                  <span
                    key={sym}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-sm text-cyan-400"
                  >
                    {sym}
                    <button
                      onClick={() => removeSymbol(sym)}
                      className="text-gray-500 hover:text-red-400 transition-colors text-lg leading-none"
                    >
                      x
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Search input */}
            <div className="relative">
              <Input
                placeholder="Search symbols (e.g. AAPL, Tesla)..."
                value={symbolSearch}
                onChange={(e) => setSymbolSearch(e.target.value)}
              />
              {filteredSymbols.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 z-20 bg-[#0f0f1a] border border-[#1a1a2e] rounded-lg shadow-xl max-h-48 overflow-y-auto">
                  {filteredSymbols.slice(0, 8).map((s) => (
                    <button
                      key={s.symbol}
                      onClick={() => addSymbol(s.symbol)}
                      className="w-full text-left px-4 py-2 hover:bg-cyan-500/10 transition-colors flex items-center justify-between"
                    >
                      <span className="text-sm font-medium text-white">{s.symbol}</span>
                      <span className="text-xs text-gray-500">{s.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick picks */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {POPULAR_SYMBOLS.slice(0, 10).map((s) => (
                <button
                  key={s.symbol}
                  onClick={() => addSymbol(s.symbol)}
                  disabled={selectedSymbols.includes(s.symbol) || selectedSymbols.length >= 8}
                  className={cn(
                    'px-2 py-0.5 text-[11px] rounded border transition-colors',
                    selectedSymbols.includes(s.symbol)
                      ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400 opacity-50'
                      : 'bg-transparent border-gray-700 text-gray-500 hover:text-gray-300 hover:border-gray-500',
                  )}
                >
                  {s.symbol}
                </button>
              ))}
            </div>
          </GlowCard>

          {/* Date Range */}
          <GlowCard glow="cyan">
            <h2 className="text-sm font-semibold text-white mb-3">Date Range</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min="2000-01-01"
                  max={endDate || undefined}
                  className="w-full rounded-lg bg-[#0a0a0f] border border-[#1a1a2e] px-3 py-2 text-sm text-white focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || '2000-01-01'}
                  className="w-full rounded-lg bg-[#0a0a0f] border border-[#1a1a2e] px-3 py-2 text-sm text-white focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
                />
              </div>
            </div>
          </GlowCard>

          {/* Starting Cash + Speed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlowCard glow="cyan">
              <h2 className="text-sm font-semibold text-white mb-3">Starting Cash</h2>
              <Input
                type="number"
                value={startingCash}
                onChange={(e) => setStartingCash(Number(e.target.value))}
                min={1000}
                max={10_000_000}
                step={1000}
              />
              <p className="mt-1 text-xs text-gray-500">{formatCurrency(startingCash)}</p>
            </GlowCard>

            <GlowCard glow="cyan">
              <h2 className="text-sm font-semibold text-white mb-3">Playback Speed</h2>
              <div className="flex gap-2">
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={cn(
                      'flex-1 py-2 rounded-lg text-sm font-medium border transition-all',
                      speed === s
                        ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40'
                        : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300',
                    )}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </GlowCard>
          </div>

          {/* Error */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2"
            >
              {error}
            </motion.p>
          )}

          {/* Launch */}
          <NeonButton onClick={launchScenario} className="w-full">
            Launch Custom Scenario
          </NeonButton>
        </motion.div>
      </div>
    </AppShell>
  );
}
