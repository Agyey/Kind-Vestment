'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

interface Tournament {
  id: string;
  name: string;
  description: string;
  entryDeadline: number;
  startDate: number;
  endDate: number;
  participants: number;
  maxParticipants: number;
  prizePoolXP: number;
  status: 'open' | 'active' | 'completed';
  joined: boolean;
}

const now = Date.now();
const DAY = 86400000;

const TOURNAMENTS: Tournament[] = [
  { id: 't1', name: 'Weekly Sprint', description: 'Best returns in 7 days wins', entryDeadline: now + DAY * 2, startDate: now + DAY * 2, endDate: now + DAY * 9, participants: 48, maxParticipants: 100, prizePoolXP: 5000, status: 'open', joined: false },
  { id: 't2', name: 'Dividend Challenge', description: 'Build the best dividend portfolio', entryDeadline: now + DAY * 5, startDate: now + DAY * 5, endDate: now + DAY * 35, participants: 23, maxParticipants: 50, prizePoolXP: 10000, status: 'open', joined: false },
  { id: 't3', name: 'Tech Titans', description: 'Trade only tech stocks', entryDeadline: now - DAY, startDate: now - DAY, endDate: now + DAY * 6, participants: 75, maxParticipants: 75, prizePoolXP: 7500, status: 'active', joined: true },
  { id: 't4', name: 'Bear Market Survival', description: 'Minimize losses in a bear market', entryDeadline: now - DAY * 14, startDate: now - DAY * 14, endDate: now - DAY * 7, participants: 60, maxParticipants: 60, prizePoolXP: 8000, status: 'completed', joined: true },
];

const SEASON = {
  name: 'Season 3: Neon Markets',
  daysRemaining: 42,
  totalDays: 90,
  rewards: ['Exclusive Badge', '5000 XP', 'Cyberpunk Avatar Frame', 'Title: Season Champion'],
};

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState(TOURNAMENTS);

  const joinTournament = (id: string) => {
    setTournaments((prev) => prev.map((t) => t.id === id ? { ...t, joined: true, participants: t.participants + 1 } : t));
  };

  const formatDate = (ts: number) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <h1 className="text-2xl font-bold text-white">Tournaments</h1>
        </motion.div>

        <Card glow="purple">
          <h2 className="text-lg font-bold text-purple-400">{SEASON.name}</h2>
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{SEASON.totalDays - SEASON.daysRemaining} days elapsed</span>
              <span>{SEASON.daysRemaining} days left</span>
            </div>
            <div className="h-3 bg-[#0a0a0f] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((SEASON.totalDays - SEASON.daysRemaining) / SEASON.totalDays) * 100}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' as const }}
                className="h-full bg-purple-500/60 rounded-full"
              />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[10px] text-gray-500 uppercase mb-1">Season Rewards</p>
            <div className="flex gap-2 flex-wrap">
              {SEASON.rewards.map((r) => (
                <span key={r} className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">{r}</span>
              ))}
            </div>
          </div>
        </Card>

        <div>
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Open Tournaments</h2>
          <div className="space-y-3">
            {tournaments.filter((t) => t.status === 'open').map((t) => (
              <Card key={t.id} size="sm">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
                    <div className="flex gap-3 mt-2 text-[10px] text-gray-400">
                      <span>Entry by {formatDate(t.entryDeadline)}</span>
                      <span>{t.participants}/{t.maxParticipants} joined</span>
                      <span className="text-amber-400">{t.prizePoolXP.toLocaleString()} XP</span>
                    </div>
                  </div>
                  <Button
                    variant={t.joined ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => !t.joined && joinTournament(t.id)}
                    disabled={t.joined}
                  >
                    {t.joined ? 'Joined' : 'Join'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Active Tournaments</h2>
          <div className="space-y-3">
            {tournaments.filter((t) => t.status === 'active').map((t) => {
              const elapsed = now - t.startDate;
              const total = t.endDate - t.startDate;
              const pct = Math.min((elapsed / total) * 100, 100);
              return (
                <Card key={t.id} glow="cyan" size="sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{t.name}</h3>
                      <p className="text-xs text-gray-500">{t.participants} participants</p>
                    </div>
                    <span className="text-xs text-amber-400">{t.prizePoolXP.toLocaleString()} XP</span>
                  </div>
                  <div className="h-2 bg-[#0a0a0f] rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-cyan-500/50 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">Ends {formatDate(t.endDate)}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {tournaments.some((t) => t.status === 'completed') && (
          <div>
            <h2 className="text-sm font-semibold text-gray-300 mb-3">Completed</h2>
            <div className="space-y-2">
              {tournaments.filter((t) => t.status === 'completed').map((t) => (
                <Card key={t.id} size="sm" className="opacity-70">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm text-gray-300">{t.name}</h3>
                      <p className="text-xs text-gray-500">{t.participants} participants</p>
                    </div>
                    <span className="text-xs text-gray-500">Completed</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
