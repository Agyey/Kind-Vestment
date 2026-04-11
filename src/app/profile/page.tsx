'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { getLevelForXP, getXPProgress, getXPToNextLevel } from '@/data/levels';
import { SCENARIOS } from '@/data/scenarios';
import { QUEST_CHAINS } from '@/lib/quests';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
import { DailyChallengeCard } from '@/components/gamification/DailyChallengeCard';
import { StreakDisplay } from '@/components/gamification/StreakDisplay';
import { SeasonPass } from '@/components/gamification/SeasonPass';
import { QuestCard } from '@/components/gamification/QuestCard';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ProfilePage() {
  const profile = usePlayerStore((s) => s.profile);
  const initProfile = usePlayerStore((s) => s.initProfile);
  const allSessions = usePortfolioStore((s) => s.allSessions);

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.displayName);
  const [profileTab, setProfileTab] = useState<'overview' | 'quests' | 'season'>('overview');

  const isNewUser =
    profile.displayName === 'New Investor' &&
    profile.xp === 0 &&
    profile.totalTradesExecuted === 0;

  const currentLevel = getLevelForXP(profile.xp);
  const xpProgress = getXPProgress(profile.xp);
  const xpToNext = getXPToNextLevel(profile.xp);

  const bestGrades = useMemo(() => {
    const grades: Record<string, number> = profile.bestScenarioScores;
    const entries = Object.entries(grades);
    if (entries.length === 0) return null;

    return entries.map(([scenarioId, score]) => {
      const scenario = SCENARIOS.find((s) => s.id === scenarioId);
      return {
        scenarioId,
        scenarioName: scenario?.title ?? scenarioId,
        score,
      };
    });
  }, [profile.bestScenarioScores]);

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (trimmed) {
      initProfile(trimmed);
    }
    setIsEditing(false);
  };

  // Prompt to enter name if new user
  if (isNewUser && !isEditing) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <GlowCard glow="cyan" className="max-w-md p-8 text-center">
              <div className="text-5xl mb-4">{'{ }'}</div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome, Investor
              </h2>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Set up your profile to start tracking your progress, earning XP,
                and climbing the leaderboard.
              </p>

              <div className="mb-4">
                <label className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 block text-left">
                  Your Display Name
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  placeholder="Enter your name..."
                  className="w-full bg-[#0a0a14] border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white focus:border-cyan-500/50 focus:outline-none placeholder:text-gray-600"
                  autoFocus
                />
              </div>

              <NeonButton size="lg" className="w-full" onClick={handleSaveName}>
                Create Profile
              </NeonButton>
            </GlowCard>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-5xl mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          {/* Profile header */}
          <motion.div variants={item}>
            <GlowCard glow="cyan" className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-cyan-400">
                    {profile.displayName.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Name (editable) */}
                  {isEditing ? (
                    <div className="flex items-center gap-2 mb-1">
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                        className="bg-[#0a0a14] border border-gray-700 rounded-lg px-3 py-1.5 text-lg text-white font-bold focus:border-cyan-500/50 focus:outline-none"
                        autoFocus
                      />
                      <NeonButton size="sm" onClick={handleSaveName}>
                        Save
                      </NeonButton>
                      <NeonButton
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setNameInput(profile.displayName);
                          setIsEditing(false);
                        }}
                      >
                        Cancel
                      </NeonButton>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-2xl font-bold text-white truncate">
                        {profile.displayName}
                      </h1>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="text-gray-500 hover:text-cyan-400 transition-colors text-xs"
                        title="Edit name"
                      >
                        [edit]
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <CyberpunkBadge
                      label={`Lv. ${currentLevel.level}`}
                      variant="rare"
                      size="sm"
                    />
                    <span className="text-sm text-gray-400">
                      {currentLevel.title}
                    </span>
                  </div>
                </div>
              </div>

              {/* XP bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>
                    <span className="text-cyan-400 font-semibold tabular-nums">
                      {profile.xp.toLocaleString()}
                    </span>{' '}
                    XP
                  </span>
                  {xpToNext > 0 && (
                    <span>
                      <span className="tabular-nums">{xpToNext.toLocaleString()}</span>{' '}
                      XP to Level {currentLevel.level + 1}
                    </span>
                  )}
                </div>
                <ProgressBar value={xpProgress} color="cyan" />
              </div>
            </GlowCard>
          </motion.div>

          {/* Daily Challenge + Streak */}
          <motion.div variants={item}>
            <div className="grid gap-4 md:grid-cols-2">
              <DailyChallengeCard />
              <StreakDisplay showCalendar />
            </div>
          </motion.div>

          {/* Profile sub-tabs: Overview | Quests | Season */}
          <motion.div variants={item}>
            <div className="flex gap-1 border-b border-[#1a1a2e] pb-2">
              {(['overview', 'quests', 'season'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setProfileTab(tab)}
                  className={cn(
                    'rounded-md px-4 py-1.5 text-xs font-semibold capitalize transition-all',
                    profileTab === tab
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'text-gray-500 hover:text-gray-300',
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ---- Tab: Quests ---- */}
          {profileTab === 'quests' && (
            <motion.div variants={item} className="space-y-3">
              <h2 className="text-sm font-medium text-white">Active Quests</h2>
              {QUEST_CHAINS.map((quest) => (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  playerLevel={currentLevel.level}
                />
              ))}
            </motion.div>
          )}

          {/* ---- Tab: Season ---- */}
          {profileTab === 'season' && (
            <motion.div variants={item}>
              <SeasonPass seasonXP={profile.xp} />
            </motion.div>
          )}

          {/* ---- Tab: Overview (stats + scores + sessions) ---- */}
          {profileTab === 'overview' && (
          <>
          {/* Stats grid */}
          <motion.div variants={item}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <GlowCard glow="none" className="p-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-gray-500">
                  Total Trades
                </span>
                <div className="mt-1 text-2xl font-bold text-white">
                  <AnimatedNumber value={profile.totalTradesExecuted} />
                </div>
              </GlowCard>

              <GlowCard glow="none" className="p-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-gray-500">
                  Scenarios Done
                </span>
                <div className="mt-1 text-2xl font-bold text-white">
                  <AnimatedNumber value={profile.scenariosCompleted} />
                </div>
              </GlowCard>

              <GlowCard glow="none" className="p-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-gray-500">
                  Achievements
                </span>
                <div className="mt-1 text-2xl font-bold text-white">
                  <AnimatedNumber value={profile.achievements.length} />
                </div>
              </GlowCard>

              <GlowCard glow="none" className="p-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-gray-500">
                  Player Level
                </span>
                <div className="mt-1 text-2xl font-bold text-cyan-400">
                  <AnimatedNumber value={profile.level} />
                </div>
              </GlowCard>
            </div>
          </motion.div>

          {/* Best scenario scores */}
          {bestGrades && bestGrades.length > 0 && (
            <motion.div variants={item}>
              <GlowCard glow="none" className="p-5">
                <h2 className="text-sm font-medium text-white mb-4">
                  Best Scenario Scores
                </h2>
                <div className="space-y-3">
                  {bestGrades.map((bg) => (
                    <div
                      key={bg.scenarioId}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5"
                    >
                      <span className="text-sm text-gray-300">
                        {bg.scenarioName}
                      </span>
                      <span className="text-sm font-bold text-cyan-400 tabular-nums">
                        {bg.score.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {/* Recent sessions */}
          <motion.div variants={item}>
            <GlowCard glow="none" className="p-5">
              <h2 className="text-sm font-medium text-white mb-4">
                Recent Sessions
              </h2>

              {allSessions.length > 0 ? (
                <div className="space-y-2">
                  {[...allSessions]
                    .sort((a, b) => b.createdAt - a.createdAt)
                    .slice(0, 10)
                    .map((session) => (
                      <div
                        key={session.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {session.fundName}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {session.mode === 'scenario' ? 'Scenario' : 'Freeplay'}{' '}
                            &middot;{' '}
                            {new Date(session.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            className={cn(
                              'text-sm font-bold tabular-nums',
                              session.finalValue >= 100_000
                                ? 'text-emerald-400'
                                : 'text-rose-400',
                            )}
                          >
                            {formatCurrency(session.finalValue)}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic text-center py-4">
                  No sessions yet. Start a scenario or freeplay session to build
                  your track record.
                </p>
              )}
            </GlowCard>
          </motion.div>
          </>
          )}
        </motion.div>
      </div>
    </AppShell>
  );
}
