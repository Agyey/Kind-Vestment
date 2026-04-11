'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { SCENARIOS } from '@/data/scenarios';
import { TUTORIAL_SCENARIO } from '@/data/tutorial';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { ScenarioDifficulty, ScenarioDefinition } from '@/types';

const TUTORIAL_AS_SCENARIO: ScenarioDefinition = {
  ...TUTORIAL_SCENARIO,
  fundamentalsSnapshots: undefined,
};

const allScenarios: ScenarioDefinition[] = [TUTORIAL_AS_SCENARIO, ...SCENARIOS];

const DIFFICULTY_FILTERS: Array<{ label: string; value: ScenarioDifficulty | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

const difficultyGlow: Record<ScenarioDifficulty, 'green' | 'cyan' | 'red'> = {
  easy: 'green',
  medium: 'cyan',
  hard: 'red',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function ScenariosPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<ScenarioDifficulty | 'all'>('all');
  const profile = usePlayerStore((s) => s.profile);
  const isNewPlayer = profile.scenariosCompleted === 0;

  // Tutorial always appears first, then filtered scenarios
  const filtered =
    filter === 'all'
      ? allScenarios
      : allScenarios.filter((s) => s.difficulty === filter || s.isTutorial);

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
            Market Scenarios
          </h1>
          <p className="mt-2 text-gray-400 text-sm">
            Test your skills against real historical events
          </p>
        </motion.div>

        {/* New player tutorial banner */}
        {isNewPlayer && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <GlowCard
              glow="gold"
              onClick={() => router.push('/scenarios/tutorial')}
              className="mt-6 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-white">
                    New to investing? Start with our guided tutorial!
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Your coach will walk you through the basics step by step.
                  </p>
                </div>
                <NeonButton size="sm" onClick={() => router.push('/scenarios/tutorial')}>
                  Start Tutorial
                </NeonButton>
              </div>
            </GlowCard>
          </motion.div>
        )}

        {/* Difficulty filter tabs */}
        <div className="mt-6 flex gap-2">
          {DIFFICULTY_FILTERS.map((df) => (
            <button
              key={df.value}
              onClick={() => setFilter(df.value)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200',
                filter === df.value
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                  : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300 hover:border-gray-500',
              )}
            >
              {df.label}
            </button>
          ))}
        </div>

        {/* Scenario grid */}
        <motion.div
          key={filter}
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filtered.map((scenario) => (
            <motion.div key={scenario.id} variants={item}>
              <GlowCard
                glow={scenario.isTutorial ? 'gold' : difficultyGlow[scenario.difficulty]}
                onClick={() => router.push(`/scenarios/${scenario.id}`)}
                className="flex flex-col gap-3 h-full"
              >
                {/* Top row: difficulty + XP */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CyberpunkBadge
                      label={scenario.difficulty}
                      variant={scenario.difficulty}
                      size="sm"
                    />
                    {scenario.isTutorial && (
                      <span className="text-[11px] font-bold tracking-wider uppercase text-yellow-300 bg-yellow-500/15 border border-yellow-500/30 rounded px-2 py-0.5 animate-pulse">
                        START HERE
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-purple-400 bg-purple-500/10 border border-purple-500/25 rounded px-2 py-0.5">
                    +{scenario.xpReward} XP
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white leading-snug">
                  {scenario.title}
                </h3>

                {/* Period label */}
                <p className="text-xs text-cyan-400/70 font-mono">
                  {scenario.historicalPeriod.label}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 flex-1">
                  {scenario.description}
                </p>

                {/* Bottom row: cash + play button */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-500">
                      Starting Cash
                    </span>
                    <p className="text-sm font-semibold text-emerald-400 tabular-nums">
                      {formatCurrency(scenario.startingCash)}
                    </p>
                  </div>
                  <NeonButton
                    size="sm"
                    onClick={() => router.push(`/scenarios/${scenario.id}`)}
                  >
                    Play
                  </NeonButton>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center text-gray-500">
            <p className="text-lg">No scenarios found for this difficulty.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
