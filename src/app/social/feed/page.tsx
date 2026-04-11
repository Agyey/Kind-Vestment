'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { MOCK_USERS } from '@/stores/useSocialStore';

interface TradePost {
  id: string;
  userId: string;
  action: string;
  symbol: string;
  quantity: number;
  price: number;
  note?: string;
  timestamp: number;
  likes: number;
  liked: boolean;
}

const SYMBOLS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'TSLA', 'META', 'JPM', 'V', 'JNJ'];
const ACTIONS = ['bought', 'sold'];
const NOTES = [
  'Bullish on this one long term',
  'Taking profits here',
  'Earnings play',
  'Dollar cost averaging',
  'Technical breakout setup',
  '',
  '',
  '',
];

function generateFeed(): TradePost[] {
  const now = Date.now();
  return Array.from({ length: 30 }, (_, i) => {
    const user = MOCK_USERS[i % MOCK_USERS.length];
    const action = ACTIONS[Math.floor(Math.random() * 2)];
    const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    return {
      id: `post-${i}`,
      userId: user.id,
      action,
      symbol,
      quantity: Math.floor(Math.random() * 50) + 1,
      price: Math.round((50 + Math.random() * 800) * 100) / 100,
      note: NOTES[Math.floor(Math.random() * NOTES.length)] || undefined,
      timestamp: now - i * 3600000 * (1 + Math.random() * 3),
      likes: Math.floor(Math.random() * 50),
      liked: false,
    };
  });
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function TradeFeedPage() {
  const [posts, setPosts] = useState<TradePost[]>(() => generateFeed());

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <h1 className="text-2xl font-bold text-white">Trade Feed</h1>
          <p className="text-sm text-gray-400 mt-1">See what other traders are doing</p>
        </motion.div>

        {posts.map((post, i) => {
          const user = MOCK_USERS.find((u) => u.id === post.userId)!;
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.5), ease: 'easeOut' as const }}
            >
              <Card size="sm">
                <div className="flex items-start gap-3">
                  <Link href={`/social/profile/${user.id}`}>
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-sm font-bold text-cyan-400 shrink-0">
                      {user.avatar}
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Link href={`/social/profile/${user.id}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                        {user.name}
                      </Link>
                      <span className="text-[10px] text-gray-500">{timeAgo(post.timestamp)}</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">
                      <span className={post.action === 'bought' ? 'text-emerald-400' : 'text-rose-400'}>{post.action}</span>
                      {' '}{post.quantity}{' '}
                      <Link href={`/stocks/${post.symbol}`} className="text-cyan-400 hover:underline">{post.symbol}</Link>
                      {' '}@ ${post.price.toFixed(2)}
                    </p>
                    {post.note && <p className="text-xs text-gray-500 mt-1 italic">&quot;{post.note}&quot;</p>}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={cn('text-xs flex items-center gap-1 transition-colors', post.liked ? 'text-rose-400' : 'text-gray-500 hover:text-gray-300')}
                      >
                        {post.liked ? '\u2665' : '\u2661'} {post.likes}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
