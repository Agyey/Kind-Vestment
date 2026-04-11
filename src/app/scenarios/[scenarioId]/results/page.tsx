'use client';

import { useMemo, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useScenarioStore } from '@/stores/useScenarioStore';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { SCENARIOS } from '@/data/scenarios';
import { ACHIEVEMENTS } from '@/data/achievements';
import { getXPProgress, getLevelForXP } from '@/data/levels';
import { formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { ScenarioResult } from '@/types';

const GRADE_STYLES: Record<
  string,
  { color: string; glow: string; shadow: string }
> = {
  S: {
    color: 'text-yellow-400',
    glow: 'shadow-[0_0_40px_rgba(250,204,21,0.4)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]',
  },
  A: {
    color: 'text-cyan-400',
    glow: 'shadow-[0_0_40px_rgba(0,240,255,0.3)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(0,240,255,0.4)]',
  },
  B: {
    color: 'text-emerald-400',
    glow: 'shadow-[0_0_40px_rgba(0,255,136,0.3)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(0,255,136,0.4)]',
  },
  C: {
    color: 'text-yellow-500',
    glow: 'shadow-[0_0_40px_rgba(234,179,8,0.25)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(234,179,8,0.35)]',
  },
  D: {
    color: 'text-orange-400',
    glow: 'shadow-[0_0_40px_rgba(251,146,60,0.25)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(251,146,60,0.35)]',
  },
  F: {
    color: 'text-rose-400',
    glow: 'shadow-[0_0_40px_rgba(255,51,102,0.25)]',
    shadow: 'drop-shadow-[0_0_20px_rgba(255,51,102,0.35)]',
  },
};

const MOCK_RESULT: ScenarioResult = {
  scenarioId: '',
  sessionId: 'demo',
  completedAt: Date.now(),
  finalPortfolioValue: 127_450,
  returnPercent: 27.45,
  sharpeRatio: 1.42,
  maxDrawdown: 0.12,
  diversificationScore: 0.68,
  overallScore: 78,
  grade: 'B',
  xpEarned: 350,
  achievementsUnlocked: ['first-scenario'],
};

export default function ScenarioResultsPage({
  params,
}: {
  params: Promise<{ scenarioId: string }>;
}) {
  const { scenarioId } = use(params);
  const router = useRouter();
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  const storeResult = useScenarioStore((s) => s.result);
  const playerProfile = usePlayerStore((s) => s.profile);

  const result = useMemo(() => {
    if (storeResult && storeResult.scenarioId === scenarioId) return storeResult;
    return { ...MOCK_RESULT, scenarioId };
  }, [storeResult, scenarioId]);

  const gradeStyle = GRADE_STYLES[result.grade] ?? GRADE_STYLES.F;
  const xpProgress = getXPProgress(playerProfile.xp);
  const currentLevel = getLevelForXP(playerProfile.xp);

  const unlockedAchievements = useMemo(() => {
    return result.achievementsUnlocked
      .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
      .filter(Boolean);
  }, [result.achievementsUnlocked]);

  const metrics = [
    {
      label: 'Final Portfolio Value',
      value: formatCurrency(result.finalPortfolioValue),
      weight: scenario ? `${(scenario.scoringWeights.finalValue * 100).toFixed(0)}% weight` : '',
    },
    {
      label: 'Return',
      value: formatPercent(result.returnPercent),
      weight: '',
    },
    {
      label: 'Sharpe Ratio',
      value: result.sharpeRatio.toFixed(2),
      weight: scenario ? `${(scenario.scoringWeights.sharpeRatio * 100).toFixed(0)}% weight` : '',
    },
    {
      label: 'Max Drawdown',
      value: `${(result.maxDrawdown * 100).toFixed(1)}%`,
      weight: scenario ? `${(scenario.scoringWeights.maxDrawdown * 100).toFixed(0)}% weight` : '',
    },
    {
      label: 'Diversification',
      value: `${(result.diversificationScore * 100).toFixed(0)}/100`,
      weight: scenario ? `${(scenario.scoringWeights.diversification * 100).toFixed(0)}% weight` : '',
    },
  ];

  return (
    <AppShell>
      <div className="p-6 lg:p-10 max-w-4xl mx-auto">
        {/* Grade display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-center mb-8"
        >
          <h1 className="text-xl font-medium text-gray-400 mb-4">
            {scenario?.title ?? 'Scenario'} - Results
          </h1>

          <div
            className={cn(
              'inline-flex items-center justify-center w-32 h-32 rounded-2xl border-2 border-white/10',
              gradeStyle.glow,
            )}
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className={cn(
                'text-7xl font-black',
                gradeStyle.color,
                gradeStyle.shadow,
              )}
            >
              {result.grade}
            </motion.span>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4"
          >
            <span className="text-gray-400 text-sm">Overall Score</span>
            <div className="text-4xl font-bold text-white mt-1">
              <AnimatedNumber
                value={result.overallScore}
                suffix="/100"
                duration={1.2}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Score breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {metrics.map((m) => (
            <GlowCard key={m.label} glow="none" className="p-4">
              <span className="text-[10px] uppercase tracking-wider text-gray-500">
                {m.label}
              </span>
              <p className="text-xl font-bold text-white mt-1 tabular-nums">
                {m.value}
              </p>
              {m.weight && (
                <span className="text-[10px] text-gray-600 mt-1 block">
                  {m.weight}
                </span>
              )}
            </GlowCard>
          ))}
        </motion.div>

        {/* XP earned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <GlowCard glow="purple" className="p-5 mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white">XP Earned</h3>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring' }}
                className="text-lg font-bold text-purple-400"
              >
                +{result.xpEarned} XP
              </motion.span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 whitespace-nowrap">
                Lv. {currentLevel.level} {currentLevel.title}
              </span>
              <ProgressBar value={xpProgress} color="purple" className="flex-1" />
            </div>
          </GlowCard>
        </motion.div>

        {/* Achievements unlocked */}
        {unlockedAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-sm font-medium text-white mb-4">
              Achievements Unlocked
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {unlockedAchievements.map((ach) =>
                ach ? (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, type: 'spring' }}
                  >
                    <GlowCard glow="gold" className="p-4 flex items-center gap-3">
                      <span className="text-3xl">{ach.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">
                          {ach.title}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {ach.description}
                        </p>
                      </div>
                      <CyberpunkBadge
                        label={ach.rarity}
                        variant={ach.rarity}
                        size="sm"
                      />
                    </GlowCard>
                  </motion.div>
                ) : null,
              )}
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-4 justify-center"
        >
          <NeonButton
            variant="primary"
            onClick={() => router.push(`/scenarios/${scenarioId}`)}
          >
            Play Again
          </NeonButton>
          <NeonButton variant="ghost" onClick={() => router.push('/scenarios')}>
            Back to Scenarios
          </NeonButton>
        </motion.div>
      </div>
    </AppShell>
  );
}
