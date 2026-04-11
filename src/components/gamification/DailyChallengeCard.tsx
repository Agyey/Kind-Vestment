'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { generateDailyChallenge, getTimeUntilReset, type DailyChallenge } from '@/lib/daily-challenges';

function formatTimeRemaining(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

interface DailyChallengeCardProps {
  /** Override progress externally (0-target). */
  progress?: number;
  /** Whether the challenge has been completed. */
  completed?: boolean;
  className?: string;
}

export function DailyChallengeCard({
  progress: externalProgress,
  completed: externalCompleted,
  className,
}: DailyChallengeCardProps) {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    const today = new Date();
    const daily = generateDailyChallenge(today);
    setChallenge(daily);
  }, []);

  // Countdown timer
  useEffect(() => {
    const tick = () => {
      setTimeRemaining(formatTimeRemaining(getTimeUntilReset()));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!challenge) return null;

  const progress = externalProgress ?? challenge.progress;
  const isCompleted = externalCompleted ?? challenge.completed;
  const progressPercent = Math.min(100, (progress / challenge.target) * 100);

  return (
    <motion.div
      className={cn(
        'rounded-xl border p-4',
        isCompleted
          ? 'border-emerald-500/40 bg-emerald-500/5'
          : 'border-[#1a1a2e] bg-[#0a0a14]',
        className,
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' as const }}
    >
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-200">
          Daily Challenge
        </h3>
        <span className="text-xs text-gray-500">{timeRemaining}</span>
      </div>

      {/* Challenge info */}
      <div className="mb-3">
        <p className="text-sm font-medium text-white">{challenge.title}</p>
        <p className="text-xs text-gray-400">{challenge.description}</p>
      </div>

      {/* Progress bar */}
      <div className="mb-2">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a2e]">
          <motion.div
            className={cn(
              'h-full rounded-full',
              isCompleted ? 'bg-emerald-500' : 'bg-cyan-500',
            )}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
          <span>
            {progress} / {challenge.target}
          </span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-amber-400">
          +{challenge.xpReward} XP
        </span>
        {isCompleted && (
          <motion.div
            className="flex items-center gap-1 text-xs font-semibold text-emerald-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Complete!
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
