'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { Quest } from '@/lib/quests';
import { getQuestProgress, isQuestComplete } from '@/lib/quests';

interface QuestCardProps {
  quest: Quest;
  playerLevel: number;
  className?: string;
}

export function QuestCard({ quest, playerLevel, className }: QuestCardProps) {
  const [expanded, setExpanded] = useState(false);
  const locked = playerLevel < quest.unlockLevel;
  const complete = isQuestComplete(quest);
  const { completed, total } = getQuestProgress(quest);
  const progressPercent = total > 0 ? (completed / total) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' as const }}
      className={className}
    >
      <Card
        variant={locked ? 'outline' : complete ? 'glow' : 'default'}
        glow={complete ? 'green' : 'none'}
        className={cn(
          'cursor-pointer transition-all duration-200',
          locked && 'opacity-50',
        )}
        onClick={() => !locked && setExpanded((v) => !v)}
      >
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl flex-shrink-0">
              {locked ? '🔒' : quest.badgeReward ?? '📋'}
            </span>
            <div className="min-w-0">
              <h3 className={cn(
                'text-sm font-bold truncate',
                complete ? 'text-emerald-400' : locked ? 'text-gray-600' : 'text-white',
              )}>
                {quest.title}
              </h3>
              <p className="text-xs text-gray-500 truncate">{quest.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0 ml-3">
            <span className="text-xs font-medium text-amber-400">+{quest.xpReward} XP</span>
            <span className="text-xs text-gray-500">{completed}/{total}</span>
            <motion.svg
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' as const }}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-gray-500"
            >
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1a1a2e]">
          <motion.div
            className={cn(
              'h-full rounded-full',
              complete ? 'bg-emerald-500' : 'bg-cyan-500',
            )}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          />
        </div>

        {locked && (
          <p className="mt-2 text-xs text-gray-600">
            Unlocks at Level {quest.unlockLevel}
          </p>
        )}

        {/* Expanded steps */}
        <AnimatePresence>
          {expanded && !locked && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' as const }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-2">
                {quest.steps.map((step, idx) => (
                  <div
                    key={step.id}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2',
                      step.completed ? 'bg-emerald-500/10' : 'bg-[#0a0a14]',
                    )}
                  >
                    <div className={cn(
                      'flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center',
                      step.completed
                        ? 'border-emerald-500 bg-emerald-500'
                        : 'border-gray-600',
                    )}>
                      {step.completed && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        'text-xs font-medium',
                        step.completed ? 'text-emerald-400 line-through' : 'text-gray-300',
                      )}>
                        {idx + 1}. {step.description}
                      </p>
                    </div>
                    <span className="text-[10px] text-gray-500 tabular-nums flex-shrink-0">
                      {step.progress}/{step.target}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
