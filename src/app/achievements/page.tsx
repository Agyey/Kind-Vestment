'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { ACHIEVEMENTS } from '@/data/achievements';
import { cn } from '@/lib/cn';
import type { AchievementCategory } from '@/types';

const CATEGORY_FILTERS: Array<{
  label: string;
  value: AchievementCategory | 'all';
}> = [
  { label: 'All', value: 'all' },
  { label: 'Trading', value: 'trading' },
  { label: 'Scenario', value: 'scenario' },
  { label: 'Portfolio', value: 'portfolio' },
  { label: 'Milestone', value: 'milestone' },
  { label: 'Hidden', value: 'hidden' },
];

const RARITY_GLOW: Record<string, 'none' | 'green' | 'cyan' | 'purple' | 'gold'> = {
  common: 'none',
  uncommon: 'green',
  rare: 'cyan',
  epic: 'purple',
  legendary: 'gold',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function AchievementsPage() {
  const [filter, setFilter] = useState<AchievementCategory | 'all'>('all');
  const playerAchievements = usePlayerStore((s) => s.profile.achievements);

  const unlockedIds = useMemo(
    () => new Set(playerAchievements.map((a) => a.achievementId)),
    [playerAchievements],
  );

  const unlockedDateMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of playerAchievements) {
      map[a.achievementId] = a.unlockedAt;
    }
    return map;
  }, [playerAchievements]);

  const filtered = useMemo(() => {
    return filter === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);
  }, [filter]);

  const totalUnlocked = ACHIEVEMENTS.filter((a) => unlockedIds.has(a.id)).length;

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Achievements
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            <span className="text-cyan-400 font-semibold">{totalUnlocked}</span>
            {' / '}
            <span>{ACHIEVEMENTS.length}</span> Unlocked
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {CATEGORY_FILTERS.map((cf) => (
            <button
              key={cf.value}
              onClick={() => setFilter(cf.value)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 whitespace-nowrap',
                filter === cf.value
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                  : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300 hover:border-gray-500',
              )}
            >
              {cf.label}
            </button>
          ))}
        </div>

        {/* Achievement grid */}
        <motion.div
          key={filter}
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((ach) => {
            const isUnlocked = unlockedIds.has(ach.id);
            const unlockedAt = unlockedDateMap[ach.id];
            const isHiddenLocked = ach.category === 'hidden' && !isUnlocked;

            return (
              <motion.div key={ach.id} variants={item}>
                <GlowCard
                  glow={isUnlocked ? RARITY_GLOW[ach.rarity] ?? 'none' : 'none'}
                  className={cn(
                    'p-4 flex flex-col items-center text-center gap-2 h-full transition-all',
                    !isUnlocked && 'opacity-50 grayscale',
                  )}
                >
                  {/* Icon */}
                  <span
                    className={cn(
                      'text-4xl',
                      !isUnlocked && 'blur-[2px]',
                    )}
                  >
                    {ach.icon}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm font-semibold text-white">
                    {isHiddenLocked ? '???' : ach.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-400 leading-relaxed flex-1">
                    {isHiddenLocked
                      ? 'Complete a secret challenge to unlock this achievement.'
                      : ach.description}
                  </p>

                  {/* Rarity badge */}
                  <CyberpunkBadge
                    label={ach.rarity}
                    variant={ach.rarity}
                    size="sm"
                  />

                  {/* XP reward */}
                  <span className="text-[10px] font-semibold text-purple-400">
                    +{ach.xpReward} XP
                  </span>

                  {/* Unlock date */}
                  {isUnlocked && unlockedAt && (
                    <span className="text-[10px] text-gray-600">
                      Unlocked {new Date(unlockedAt).toLocaleDateString()}
                    </span>
                  )}
                </GlowCard>
              </motion.div>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center text-gray-500">
            <p className="text-lg">No achievements in this category.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
