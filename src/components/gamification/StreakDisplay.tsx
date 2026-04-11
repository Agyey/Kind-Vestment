'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { usePlayerStore } from '@/stores/usePlayerStore';

// ---- Streak color thresholds ----
function getStreakColor(streak: number): string {
  if (streak >= 180) return 'text-amber-300'; // gold
  if (streak >= 90) return 'text-purple-400'; // purple
  if (streak >= 30) return 'text-red-400'; // red
  return 'text-orange-400'; // orange (default)
}

function getStreakGlowColor(streak: number): string {
  if (streak >= 180) return 'drop-shadow-[0_0_8px_rgba(252,211,77,0.6)]';
  if (streak >= 90) return 'drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]';
  if (streak >= 30) return 'drop-shadow-[0_0_6px_rgba(248,113,113,0.4)]';
  return 'drop-shadow-[0_0_4px_rgba(251,146,60,0.3)]';
}

// ---- Milestone badges ----
const STREAK_MILESTONES = [7, 14, 30, 60, 90, 180, 365];

function getMilestoneIcon(milestone: number): string {
  switch (milestone) {
    case 7: return '\uD83D\uDD25';
    case 14: return '\u2B50';
    case 30: return '\uD83D\uDC8E';
    case 60: return '\uD83C\uDFC6';
    case 90: return '\uD83D\uDC51';
    case 180: return '\uD83C\uDF1F';
    case 365: return '\uD83C\uDF0D';
    default: return '\uD83D\uDD25';
  }
}

// ---- Calendar view (GitHub-like) ----
function StreakCalendar({ streak, longestStreak }: { streak: number; longestStreak: number }) {
  // Generate last 12 weeks of data (84 days)
  const days = useMemo(() => {
    const result: { date: string; active: boolean }[] = [];
    const today = new Date();

    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      // Mark last `streak` days as active (simplified)
      const active = i < streak;
      result.push({ date: dateStr, active });
    }
    return result;
  }, [streak]);

  // Group into weeks (columns of 7)
  const weeks: { date: string; active: boolean }[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="mt-3">
      <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
        <span>Activity (12 weeks)</span>
        <span>Longest: {longestStreak}d</span>
      </div>
      <div className="flex gap-[2px]">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[2px]">
            {week.map((day, di) => (
              <div
                key={di}
                className={cn(
                  'h-[10px] w-[10px] rounded-[2px]',
                  day.active ? 'bg-emerald-500/80' : 'bg-[#1a1a2e]',
                )}
                title={`${day.date}${day.active ? ' - Active' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface StreakDisplayProps {
  compact?: boolean;
  showCalendar?: boolean;
  className?: string;
}

export function StreakDisplay({
  compact = false,
  showCalendar = false,
  className,
}: StreakDisplayProps) {
  const currentStreak = usePlayerStore((s) => s.currentStreak);
  const longestStreak = usePlayerStore((s) => s.longestStreak);
  const streakFreezes = usePlayerStore((s) => s.streakFreezes);

  const colorClass = getStreakColor(currentStreak);
  const glowClass = getStreakGlowColor(currentStreak);

  // Determine earned milestones
  const earnedMilestones = STREAK_MILESTONES.filter((m) => longestStreak >= m);

  if (compact) {
    return (
      <div className={cn('flex items-center gap-1.5', className)}>
        <span className={cn('text-lg', colorClass, glowClass)}>
          {'\uD83D\uDD25'}
        </span>
        <span className={cn('text-sm font-bold', colorClass)}>
          {currentStreak}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        'rounded-xl border border-[#1a1a2e] bg-[#0a0a14] p-4',
        className,
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' as const }}
    >
      {/* Header: flame + count */}
      <div className="flex items-center gap-3">
        <motion.span
          className={cn('text-3xl', glowClass)}
          animate={currentStreak > 0 ? { scale: [1, 1.15, 1] } : undefined}
          transition={
            currentStreak > 0
              ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const }
              : undefined
          }
        >
          {'\uD83D\uDD25'}
        </motion.span>
        <div>
          <p className={cn('text-2xl font-bold', colorClass)}>
            {currentStreak} day{currentStreak !== 1 ? 's' : ''}
          </p>
          <p className="text-xs text-gray-500">Current streak</p>
        </div>
      </div>

      {/* Milestone badges */}
      {earnedMilestones.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {STREAK_MILESTONES.map((m) => {
            const earned = longestStreak >= m;
            return (
              <div
                key={m}
                className={cn(
                  'flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs',
                  earned
                    ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                    : 'border-[#1a1a2e] text-gray-600',
                )}
                title={`${m}-day streak milestone`}
              >
                <span>{getMilestoneIcon(m)}</span>
                <span>{m}d</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Streak freeze indicator */}
      <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
        <span>{'\u2744\uFE0F'}</span>
        <span>
          {streakFreezes} streak freeze{streakFreezes !== 1 ? 's' : ''} available
        </span>
      </div>

      {/* Calendar view */}
      {showCalendar && (
        <StreakCalendar streak={currentStreak} longestStreak={longestStreak} />
      )}
    </motion.div>
  );
}
