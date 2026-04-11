'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatCurrency } from '@/lib/format';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LearnModeToggle } from '@/components/education/LearnModeToggle';

export function TopBar() {
  const profile = usePlayerStore((s) => s.profile);
  const session = usePortfolioStore((s) => s.session);

  const xpProgress =
    profile.xpToNextLevel > 0
      ? (profile.xp % profile.xpToNextLevel) / profile.xpToNextLevel
      : 0;

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-40 h-14',
        'left-0 lg:left-[72px]',
        'flex items-center justify-between px-6',
        'bg-[#0a0a0f]/70 backdrop-blur-xl',
        'border-b border-[#1a1a2e]',
      )}
    >
      {/* Left -- Brand text */}
      <div className="flex items-baseline gap-3">
        <h1 className="text-sm font-bold tracking-[0.25em] text-white">
          KIND VEST
        </h1>
        <span className="hidden text-xs text-gray-600 sm:inline">
          Investment Simulator
        </span>
      </div>

      {/* Right -- Player info */}
      <div className="flex items-center gap-5">
        {/* Cash balance (only during active session) */}
        {session && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-wider text-gray-500">
              Cash
            </span>
            <span className="text-sm font-mono font-semibold text-emerald-400">
              {formatCurrency(session.portfolio.cash, true)}
            </span>
          </motion.div>
        )}

        {/* Learn mode toggle */}
        <LearnModeToggle />

        {/* XP mini bar */}
        <div className="flex items-center gap-2">
          <ProgressBar
            value={xpProgress}
            color="gold"
            className="w-20"
          />
          <span className="text-[10px] font-mono text-yellow-400/70">
            {profile.xp} XP
          </span>
        </div>

        {/* Level badge */}
        <div
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-full',
            'border border-cyan-500/40 bg-cyan-500/10',
            'text-xs font-bold text-cyan-400',
            'shadow-[0_0_10px_rgba(0,240,255,0.2)]',
          )}
          title={`Level ${profile.level} - ${profile.title}`}
        >
          {profile.level}
        </div>
      </div>
    </header>
  );
}
