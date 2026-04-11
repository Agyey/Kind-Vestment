'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { cn } from '@/lib/cn';
import {
  MOCK_PLAYERS,
  LEADERBOARD_BY_XP,
  LEADERBOARD_BY_WEEKLY,
  LEADERBOARD_BY_SCENARIOS,
  LEADERBOARD_BY_DUELS,
  type MockLeaderboardPlayer,
} from '@/data/mock-leaderboard';

// ── Tabs ──

type TabKey = 'xp' | 'weekly' | 'scenarios' | 'duels';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'xp', label: 'Overall XP' },
  { key: 'weekly', label: 'Weekly Returns' },
  { key: 'scenarios', label: 'Scenarios' },
  { key: 'duels', label: 'Duels' },
];

const TAB_DATA: Record<TabKey, MockLeaderboardPlayer[]> = {
  xp: LEADERBOARD_BY_XP,
  weekly: LEADERBOARD_BY_WEEKLY,
  scenarios: LEADERBOARD_BY_SCENARIOS,
  duels: LEADERBOARD_BY_DUELS,
};

// ── Rank medal styling ──

const MEDAL_STYLES: Record<number, { bg: string; border: string; text: string; glow: string }> = {
  1: {
    bg: 'bg-gradient-to-br from-yellow-400/20 to-amber-600/10',
    border: 'border-yellow-500/50',
    text: 'text-yellow-400',
    glow: 'shadow-[0_0_20px_rgba(250,204,21,0.2)]',
  },
  2: {
    bg: 'bg-gradient-to-br from-gray-300/15 to-gray-500/10',
    border: 'border-gray-400/40',
    text: 'text-gray-300',
    glow: 'shadow-[0_0_15px_rgba(156,163,175,0.15)]',
  },
  3: {
    bg: 'bg-gradient-to-br from-amber-700/20 to-orange-800/10',
    border: 'border-amber-600/40',
    text: 'text-amber-500',
    glow: 'shadow-[0_0_15px_rgba(217,119,6,0.15)]',
  },
};

const MEDAL_EMOJI: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

// ── Helpers ──

function getScoreValue(player: MockLeaderboardPlayer, tab: TabKey): string {
  switch (tab) {
    case 'xp':
      return player.xp.toLocaleString() + ' XP';
    case 'weekly':
      return (player.weeklyReturn >= 0 ? '+' : '') + player.weeklyReturn.toFixed(2) + '%';
    case 'scenarios':
      return player.scenariosCompleted.toString();
    case 'duels':
      return player.duelsWon.toString();
  }
}

// ── Mini sparkline ──

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const h = 24;
  const w = 60;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ');

  return (
    <svg width={w} height={h} className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={positive ? '#00ffaa' : '#ff3366'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── Animation variants ──

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const rowVariant = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
};

const podiumVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

// ── Page ──

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('xp');
  const profile = usePlayerStore((s) => s.profile);

  const entries = useMemo(() => TAB_DATA[activeTab], [activeTab]);
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  // Build a "current user" entry to show sticky at bottom
  const currentUser: MockLeaderboardPlayer = useMemo(() => ({
    id: 'current-user',
    name: profile.displayName,
    avatar: '🦉',
    level: profile.level,
    title: profile.title,
    xp: profile.xp,
    weeklyReturn: 0,
    scenariosCompleted: profile.scenariosCompleted,
    duelsWon: 0,
    streak: 0,
    badges: [],
    trendData: [50, 52, 48, 55, 60, 58, 62],
  }), [profile]);

  // Find if current user is already in list
  const currentUserRank = useMemo(() => {
    const allSorted = [...entries, currentUser].sort((a, b) => {
      switch (activeTab) {
        case 'xp': return b.xp - a.xp;
        case 'weekly': return b.weeklyReturn - a.weeklyReturn;
        case 'scenarios': return b.scenariosCompleted - a.scenariosCompleted;
        case 'duels': return b.duelsWon - a.duelsWon;
      }
    });
    return allSorted.findIndex((p) => p.id === 'current-user') + 1;
  }, [entries, currentUser, activeTab]);

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Leaderboard
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            Compete with traders worldwide across every category
          </p>
        </motion.div>

        {/* Tab bar */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 whitespace-nowrap',
                activeTab === tab.key
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                  : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300 hover:border-gray-500',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Top 3 podium cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          key={activeTab + '-podium'}
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {top3.map((player, idx) => {
            const rank = idx + 1;
            const style = MEDAL_STYLES[rank];
            return (
              <motion.div key={player.id + activeTab} variants={podiumVariant}>
                <Card
                  variant="glow"
                  glow={rank === 1 ? 'gold' : rank === 2 ? 'none' : 'amber'}
                  className={cn('text-center relative overflow-hidden', style.glow)}
                >
                  <div className="text-3xl mb-2">{MEDAL_EMOJI[rank]}</div>
                  <div className="text-3xl mb-1">{player.avatar}</div>
                  <h3 className={cn('text-lg font-bold', style.text)}>{player.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">Lv.{player.level} {player.title}</p>
                  <div className="text-xl font-bold text-white font-mono">
                    {getScoreValue(player, activeTab)}
                  </div>
                  <div className="mt-2 flex justify-center">
                    <Sparkline data={player.trendData} positive={player.weeklyReturn >= 0} />
                  </div>
                  {player.badges.length > 0 && (
                    <div className="mt-2 flex justify-center gap-1">
                      {player.badges.slice(0, 3).map((b, i) => (
                        <span key={i} className="text-sm">{b}</span>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Table for ranks 4+ */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          key={activeTab + '-table'}
          className="mt-6"
        >
          <Card glow="none" className="p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-white/5">
                  <th className="text-left py-3 px-4 w-16">#</th>
                  <th className="text-left py-3 px-4">Player</th>
                  <th className="text-right py-3 px-4 hidden sm:table-cell">Trend</th>
                  <th className="text-right py-3 px-4">Score</th>
                  <th className="text-center py-3 px-4 hidden sm:table-cell">Badge</th>
                </tr>
              </thead>
              <tbody>
                {rest.map((player, idx) => {
                  const rank = idx + 4;
                  return (
                    <motion.tr
                      key={player.id + activeTab}
                      variants={rowVariant}
                      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold text-gray-500 border border-gray-700">
                          {rank}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{player.avatar}</span>
                          <div>
                            <p className="font-medium text-white text-sm">{player.name}</p>
                            <p className="text-[10px] text-gray-500">Lv.{player.level} {player.title}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right hidden sm:table-cell">
                        <Sparkline data={player.trendData} positive={player.weeklyReturn >= 0} />
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-medium text-white tabular-nums">
                        {getScoreValue(player, activeTab)}
                      </td>
                      <td className="py-3 px-4 text-center hidden sm:table-cell">
                        {player.badges[0] ?? ''}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </motion.div>

        {/* Sticky current user row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4, ease: 'easeOut' as const }}
          className="sticky bottom-16 lg:bottom-4 mt-4 z-20"
        >
          <Card
            variant="glow"
            glow="cyan"
            className="flex items-center justify-between p-3"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold text-cyan-400 border border-cyan-500/40 bg-cyan-500/10">
                {currentUserRank}
              </span>
              <span className="text-xl">{currentUser.avatar}</span>
              <div>
                <p className="font-medium text-cyan-400 text-sm">{currentUser.name} (You)</p>
                <p className="text-[10px] text-gray-500">Lv.{currentUser.level} {currentUser.title}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono font-bold text-white">
                {getScoreValue(currentUser, activeTab)}
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </AppShell>
  );
}
