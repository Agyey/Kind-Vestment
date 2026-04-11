'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
import { useSocialStore, MOCK_USERS } from '@/stores/useSocialStore';

interface Duel {
  id: string;
  opponentId: string;
  stakeXP: number;
  duration: '1d' | '1w';
  startingCash: number;
  startedAt: number;
  endsAt: number;
  myPnL: number;
  opponentPnL: number;
  status: 'active' | 'won' | 'lost';
}

function generateDuels(following: string[]): Duel[] {
  const now = Date.now();
  return [
    { id: 'd1', opponentId: following[0] ?? 'user-0', stakeXP: 100, duration: '1d', startingCash: 50000, startedAt: now - 3600000 * 8, endsAt: now + 3600000 * 16, myPnL: 325.5, opponentPnL: -180.2, status: 'active' },
    { id: 'd2', opponentId: following[1] ?? 'user-3', stakeXP: 250, duration: '1w', startingCash: 100000, startedAt: now - 86400000 * 3, endsAt: now + 86400000 * 4, myPnL: -520.0, opponentPnL: 890.3, status: 'active' },
    { id: 'd3', opponentId: 'user-5', stakeXP: 150, duration: '1d', startingCash: 50000, startedAt: now - 86400000 * 2, endsAt: now - 86400000, myPnL: 1200.0, opponentPnL: 450.0, status: 'won' },
  ];
}

export default function DuelsPage() {
  const { following } = useSocialStore();
  const [duels, setDuels] = useState<Duel[]>(() => generateDuels(following));
  const [showCreate, setShowCreate] = useState(false);
  const [selectedOpponent, setSelectedOpponent] = useState('');
  const [stake, setStake] = useState(100);
  const [duration, setDuration] = useState<'1d' | '1w'>('1d');
  const [cash, setCash] = useState(50000);

  const followingUsers = MOCK_USERS.filter((u) => following.includes(u.id));
  const activeDuels = duels.filter((d) => d.status === 'active');
  const completedDuels = duels.filter((d) => d.status !== 'active');

  const createDuel = () => {
    if (!selectedOpponent) return;
    const now = Date.now();
    const duelDuration = duration === '1d' ? 86400000 : 7 * 86400000;
    setDuels((prev) => [...prev, {
      id: `d-${Date.now()}`,
      opponentId: selectedOpponent,
      stakeXP: stake,
      duration,
      startingCash: cash,
      startedAt: now,
      endsAt: now + duelDuration,
      myPnL: 0,
      opponentPnL: 0,
      status: 'active',
    }]);
    setShowCreate(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">1v1 Duels</h1>
              <p className="text-sm text-gray-400 mt-1">Challenge friends to trading competitions</p>
            </div>
            <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>Challenge</Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showCreate && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <Card>
                <h3 className="text-sm font-semibold text-white mb-3">New Challenge</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Opponent</label>
                    <select value={selectedOpponent} onChange={(e) => setSelectedOpponent(e.target.value)} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300">
                      <option value="">Select opponent...</option>
                      {followingUsers.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase">Stake (XP)</label>
                      <input type="number" value={stake} onChange={(e) => setStake(Number(e.target.value))} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300" />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase">Duration</label>
                      <select value={duration} onChange={(e) => setDuration(e.target.value as '1d' | '1w')} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300">
                        <option value="1d">1 Day</option>
                        <option value="1w">1 Week</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase">Starting Cash</label>
                      <select value={cash} onChange={(e) => setCash(Number(e.target.value))} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300">
                        <option value={25000}>$25K</option>
                        <option value={50000}>$50K</option>
                        <option value={100000}>$100K</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
                    <Button variant="success" size="sm" onClick={createDuel} disabled={!selectedOpponent}>Send Challenge</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {activeDuels.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-300 mb-3">Active Duels</h2>
            <div className="space-y-3">
              {activeDuels.map((duel) => {
                const opponent = MOCK_USERS.find((u) => u.id === duel.opponentId);
                const winning = duel.myPnL > duel.opponentPnL;
                const timeLeft = Math.max(0, duel.endsAt - Date.now());
                const hoursLeft = Math.floor(timeLeft / 3600000);
                return (
                  <Card key={duel.id} glow={winning ? 'green' : 'red'}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">{duel.stakeXP} XP</span>
                        <span className="text-xs text-gray-500">{duel.duration === '1d' ? '1 Day' : '1 Week'}</span>
                      </div>
                      <span className="text-xs text-gray-400">{hoursLeft}h left</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 items-center">
                      <div className="text-center">
                        <p className="text-xs text-gray-400">You</p>
                        <p className={cn('text-lg font-bold', duel.myPnL >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                          {formatCurrency(duel.myPnL)}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">VS</p>
                      </div>
                      <div className="text-center">
                        <Link href={`/social/profile/${duel.opponentId}`} className="text-xs text-gray-400 hover:text-cyan-400">{opponent?.name ?? 'Unknown'}</Link>
                        <p className={cn('text-lg font-bold', duel.opponentPnL >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                          {formatCurrency(duel.opponentPnL)}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {completedDuels.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-300 mb-3">Completed</h2>
            <div className="space-y-2">
              {completedDuels.map((duel) => {
                const opponent = MOCK_USERS.find((u) => u.id === duel.opponentId);
                return (
                  <Card key={duel.id} size="sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-gray-300">vs {opponent?.name}</span>
                        <span className="text-xs text-gray-500 ml-2">{duel.stakeXP} XP</span>
                      </div>
                      <span className={cn('text-sm font-bold', duel.status === 'won' ? 'text-emerald-400' : 'text-rose-400')}>
                        {duel.status === 'won' ? `+${duel.stakeXP} XP` : `-${duel.stakeXP} XP`}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
