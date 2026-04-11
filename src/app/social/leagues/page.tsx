'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useLeagueStore, LEAGUE_TIERS } from '@/stores/useLeagueStore';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function LeaguesPage() {
  const { currentLeague, leagueXP, weeklyRank, weeklyXP, weekResetAt, weeklyLeaderboard } = useLeagueStore();

  const tierInfo = LEAGUE_TIERS.find((t) => t.tier === currentLeague)!;
  const nextTier = LEAGUE_TIERS[LEAGUE_TIERS.indexOf(tierInfo) + 1];
  const progress = nextTier ? ((leagueXP - tierInfo.minXP) / (nextTier.minXP - tierInfo.minXP)) * 100 : 100;

  const timeToReset = useMemo(() => {
    const diff = weekResetAt - Date.now();
    if (diff <= 0) return 'Resetting...';
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    return `${days}d ${hours}h`;
  }, [weekResetAt]);

  const promotionZone = 2;
  const demotionZone = weeklyLeaderboard.length - 2;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show" className="text-center">
          <div
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-3xl font-bold border-4"
            style={{ borderColor: tierInfo.color, color: tierInfo.color, backgroundColor: `${tierInfo.color}20` }}
          >
            {currentLeague[0]}
          </div>
          <h1 className="text-2xl font-bold text-white mt-3">{currentLeague} League</h1>
          <p className="text-sm text-gray-400 mt-1">{leagueXP.toLocaleString()} XP total</p>

          {nextTier && (
            <div className="mt-4 max-w-xs mx-auto">
              <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                <span>{currentLeague}</span>
                <span>{nextTier.tier}</span>
              </div>
              <div className="h-3 bg-[#0a0a0f] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' as const }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: tierInfo.color }}
                />
              </div>
              <p className="text-[10px] text-gray-500 mt-1">{nextTier.minXP - leagueXP} XP to {nextTier.tier}</p>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-3 gap-3">
          <Card size="sm" className="text-center">
            <p className="text-[10px] text-gray-500 uppercase">Weekly Rank</p>
            <p className="text-xl font-bold text-white">#{weeklyRank}</p>
          </Card>
          <Card size="sm" className="text-center">
            <p className="text-[10px] text-gray-500 uppercase">Weekly XP</p>
            <p className="text-xl font-bold text-cyan-400">{weeklyXP}</p>
          </Card>
          <Card size="sm" className="text-center">
            <p className="text-[10px] text-gray-500 uppercase">Reset In</p>
            <p className="text-xl font-bold text-amber-400">{timeToReset}</p>
          </Card>
        </div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Weekly Leaderboard</h2>
          <Card size="sm">
            <div className="space-y-1">
              {weeklyLeaderboard.map((entry, i) => {
                const isPromotion = i < promotionZone;
                const isDemotion = i >= demotionZone;
                return (
                  <Link key={entry.userId} href={`/social/profile/${entry.userId}`}>
                    <div className={cn(
                      'flex items-center gap-3 py-2 px-2 rounded-lg transition-colors hover:bg-white/[0.02]',
                      isPromotion && 'bg-emerald-500/5 border-l-2 border-emerald-500',
                      isDemotion && 'bg-rose-500/5 border-l-2 border-rose-500',
                    )}>
                      <span className={cn('text-sm font-bold w-8', i < 3 ? 'text-amber-400' : 'text-gray-500')}>
                        #{entry.rank}
                      </span>
                      <span className="text-sm text-gray-200 flex-1">{entry.name}</span>
                      <span className="text-sm font-semibold text-cyan-400">{entry.xp} XP</span>
                      {isPromotion && <span className="text-[10px] text-emerald-400">PROMO</span>}
                      {isDemotion && <span className="text-[10px] text-rose-400">DEMO</span>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>
        </motion.div>

        <Card size="sm">
          <h3 className="text-xs font-semibold text-gray-400 mb-2">League Tiers</h3>
          <div className="flex gap-2 flex-wrap">
            {LEAGUE_TIERS.map((t) => (
              <div
                key={t.tier}
                className={cn('px-3 py-1.5 rounded-lg text-xs font-semibold border', t.tier === currentLeague ? 'border-2' : 'border border-[#1a1a2e] opacity-60')}
                style={{ borderColor: t.tier === currentLeague ? t.color : undefined, color: t.color }}
              >
                {t.tier} ({t.minXP}+)
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
