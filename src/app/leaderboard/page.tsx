'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { SCENARIOS } from '@/data/scenarios';
import { cn } from '@/lib/cn';

const RANK_STYLES: Record<number, { bg: string; text: string; border: string }> = {
  1: {
    bg: 'bg-yellow-500/10',
    text: 'text-yellow-400',
    border: 'border-yellow-500/30',
  },
  2: {
    bg: 'bg-gray-400/10',
    text: 'text-gray-300',
    border: 'border-gray-400/30',
  },
  3: {
    bg: 'bg-amber-700/10',
    text: 'text-amber-600',
    border: 'border-amber-700/30',
  },
};

const GRADE_COLORS: Record<string, string> = {
  S: 'text-yellow-400',
  A: 'text-cyan-400',
  B: 'text-emerald-400',
  C: 'text-yellow-500',
  D: 'text-orange-400',
  F: 'text-rose-400',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const row = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function LeaderboardPage() {
  const leaderboard = usePlayerStore((s) => s.leaderboard);
  const [scenarioFilter, setScenarioFilter] = useState<string>('all');

  const filters = useMemo(
    () => [
      { label: 'All', value: 'all' },
      ...SCENARIOS.map((s) => ({ label: s.title, value: s.id })),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const entries =
      scenarioFilter === 'all'
        ? leaderboard
        : leaderboard.filter((e) => e.scenarioId === scenarioFilter);
    return entries
      .slice()
      .sort((a, b) => b.score - a.score);
  }, [leaderboard, scenarioFilter]);

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Leaderboard
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            Top performers across all market scenarios
          </p>
        </motion.div>

        {/* Scenario filter tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setScenarioFilter(f.value)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 whitespace-nowrap',
                scenarioFilter === f.value
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                  : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300 hover:border-gray-500',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Table */}
        {filtered.length > 0 ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-8"
          >
            <GlowCard glow="none" className="p-0 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-white/5">
                    <th className="text-left py-3 px-4">Rank</th>
                    <th className="text-left py-3 px-4">Player</th>
                    <th className="text-left py-3 px-4">Scenario</th>
                    <th className="text-right py-3 px-4">Score</th>
                    <th className="text-center py-3 px-4">Grade</th>
                    <th className="text-right py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((entry, idx) => {
                    const rank = idx + 1;
                    const rankStyle = RANK_STYLES[rank];
                    const scenarioName =
                      SCENARIOS.find((s) => s.id === entry.scenarioId)?.title ??
                      entry.scenarioId;

                    return (
                      <motion.tr
                        key={`${entry.playerName}-${entry.scenarioId}-${entry.completedAt}`}
                        variants={row}
                        className={cn(
                          'border-b border-white/5 hover:bg-white/[0.02] transition-colors',
                          rankStyle && rankStyle.bg,
                        )}
                      >
                        <td className="py-3 px-4">
                          <span
                            className={cn(
                              'inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold border',
                              rankStyle
                                ? cn(rankStyle.text, rankStyle.border, rankStyle.bg)
                                : 'text-gray-500 border-gray-700 bg-transparent',
                            )}
                          >
                            {rank}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium text-white">
                          {entry.playerName}
                        </td>
                        <td className="py-3 px-4 text-gray-400">
                          {scenarioName}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-medium text-white tabular-nums">
                          {entry.score.toFixed(1)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={cn(
                              'font-bold text-lg',
                              GRADE_COLORS[entry.grade] ?? 'text-gray-400',
                            )}
                          >
                            {entry.grade}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-gray-500 text-xs tabular-nums">
                          {new Date(entry.completedAt).toLocaleDateString()}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </GlowCard>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-16 text-center"
          >
            <GlowCard glow="cyan" className="max-w-md mx-auto p-8">
              <div className="text-5xl mb-4">
                {'<'}{'>'}{' '}
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                No Entries Yet
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Complete scenarios to claim your spot on the leaderboard. Every
                finished scenario earns you a ranking based on your performance
                score.
              </p>
            </GlowCard>
          </motion.div>
        )}
      </div>
    </AppShell>
  );
}
