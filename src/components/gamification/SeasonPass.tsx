'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import {
  CURRENT_SEASON,
  getSeasonProgress,
  getSeasonDaysRemaining,
  getRewardTypeIcon,
} from '@/lib/season';

interface SeasonPassProps {
  seasonXP: number;
  className?: string;
}

export function SeasonPass({ seasonXP, className }: SeasonPassProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const progress = getSeasonProgress(seasonXP);
  const daysRemaining = getSeasonDaysRemaining();

  return (
    <Card variant="default" glow="purple" className={cn('overflow-hidden', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white">{CURRENT_SEASON.name}</h3>
          <p className="text-xs text-gray-500">
            Level {progress.level}/30 &middot; {daysRemaining} days remaining
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-purple-400">{seasonXP.toLocaleString()} XP</p>
          <p className="text-[10px] text-gray-500">Season XP</p>
        </div>
      </div>

      {/* Level progress bar */}
      <div className="mb-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a2e]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress.percentToNext}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-500">
            {progress.currentLevelXP}/{progress.nextLevelXP} to next level
          </span>
          <span className="text-[10px] text-gray-500">
            {Math.round(progress.percentToNext)}%
          </span>
        </div>
      </div>

      {/* Horizontal scrollable reward track */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
      >
        {CURRENT_SEASON.rewards.map((reward) => {
          const unlocked = progress.level >= reward.level;
          const isCurrent = reward.level === progress.level;

          return (
            <motion.div
              key={reward.level}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reward.level * 0.02, duration: 0.3, ease: 'easeOut' as const }}
              className={cn(
                'flex-shrink-0 w-20 rounded-lg border p-2 text-center transition-all duration-200 relative',
                unlocked
                  ? 'bg-purple-500/10 border-purple-500/40'
                  : 'bg-[#0a0a14] border-gray-800',
                isCurrent && 'ring-2 ring-cyan-500/50 shadow-[0_0_15px_rgba(0,240,255,0.15)]',
              )}
            >
              {/* Level number */}
              <div className={cn(
                'text-[10px] font-bold mb-1',
                unlocked ? 'text-purple-400' : 'text-gray-600',
              )}>
                Lv.{reward.level}
              </div>

              {/* Reward icon */}
              <div className={cn(
                'text-xl mb-1',
                !unlocked && 'opacity-40 grayscale',
              )}>
                {reward.type === 'badge' ? reward.value : getRewardTypeIcon(reward.type)}
              </div>

              {/* Reward name */}
              <p className={cn(
                'text-[9px] font-medium leading-tight',
                unlocked ? 'text-gray-300' : 'text-gray-600',
              )}>
                {reward.name}
              </p>

              {/* Current position indicator */}
              {isCurrent && (
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-500"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}

              {/* Checkmark for unlocked */}
              {unlocked && !isCurrent && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
