'use client';

import { use, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { useSocialStore, MOCK_USERS } from '@/stores/useSocialStore';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const MOCK_ACHIEVEMENTS = [
  { id: 'first-trade', name: 'First Trade', icon: 'T' },
  { id: 'profit-100', name: '$100 Profit', icon: '$' },
  { id: 'streak-7', name: '7-Day Streak', icon: 'S' },
  { id: 'diversified', name: 'Diversified', icon: 'D' },
  { id: 'scenario-a', name: 'Scenario Ace', icon: 'A' },
];

export default function UserProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const { following, follow, unfollow } = useSocialStore();
  const user = MOCK_USERS.find((u) => u.id === userId);
  const isFollowed = following.includes(userId);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-gray-500">User not found</p>
      </div>
    );
  }

  const performanceData = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const base = 100;
      return base + user.returnPercent * (i / 30) + (Math.random() - 0.5) * 5;
    });
  }, [user.returnPercent]);

  const grades = ['A+', 'A', 'B+', 'B', 'A-'];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show" className="text-center">
          <div className="w-20 h-20 rounded-full bg-cyan-500/20 border-2 border-cyan-500/40 flex items-center justify-center mx-auto text-2xl font-bold text-cyan-400">
            {user.avatar}
          </div>
          <h1 className="text-2xl font-bold text-white mt-3">{user.name}</h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">Lv.{user.level}</span>
            <span className="text-xs text-gray-400">{user.title}</span>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs text-gray-400">
            <span><strong className="text-white">{user.followers}</strong> followers</span>
            <span><strong className="text-white">{user.tradeCount}</strong> trades</span>
          </div>
          <div className="mt-4">
            <Button
              variant={isFollowed ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => isFollowed ? unfollow(userId) : follow(userId)}
            >
              {isFollowed ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Performance (% return)</h2>
          <Card size="sm">
            <div className="flex items-center gap-3 mb-3">
              <span className={cn('text-2xl font-bold', user.returnPercent >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                {user.returnPercent >= 0 ? '+' : ''}{user.returnPercent}%
              </span>
              <span className="text-xs text-gray-500">Win rate: {user.winRate}%</span>
            </div>
            <svg viewBox="0 0 300 80" className="w-full h-20" preserveAspectRatio="none">
              {(() => {
                const min = Math.min(...performanceData);
                const max = Math.max(...performanceData);
                const range = max - min || 1;
                const points = performanceData.map((v, i) => `${(i / (performanceData.length - 1)) * 300},${80 - ((v - min) / range) * 80}`).join(' ');
                return <polyline points={points} fill="none" stroke={user.returnPercent >= 0 ? '#00ff88' : '#ff3366'} strokeWidth="2" />;
              })()}
            </svg>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Achievement Showcase</h2>
          <div className="grid grid-cols-5 gap-2">
            {MOCK_ACHIEVEMENTS.map((a) => (
              <Card key={a.id} size="sm" className="text-center">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mx-auto text-lg font-bold text-amber-400">
                  {a.icon}
                </div>
                <p className="text-[10px] text-gray-400 mt-1">{a.name}</p>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Scenario Grades</h2>
          <div className="flex gap-2 flex-wrap">
            {grades.map((g, i) => (
              <Card key={i} size="sm" className="text-center min-w-[80px]">
                <p className="text-lg font-bold text-cyan-400">{g}</p>
                <p className="text-[10px] text-gray-500">Scenario {i + 1}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
