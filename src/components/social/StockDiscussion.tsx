'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

interface Comment {
  id: string;
  author: string;
  text: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  timestamp: number;
  likes: number;
}

const STORAGE_PREFIX = 'kindvest-discussion-';

function loadComments(symbol: string): Comment[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PREFIX + symbol) || '[]');
  } catch {
    return [];
  }
}

function saveComments(symbol: string, comments: Comment[]) {
  localStorage.setItem(STORAGE_PREFIX + symbol, JSON.stringify(comments));
}

const MOCK_COMMENTS: Comment[] = [
  { id: 'm1', author: 'AlphaTrader', text: 'Strong support at this level, loading up', sentiment: 'bullish', timestamp: Date.now() - 3600000, likes: 5 },
  { id: 'm2', author: 'BearishBen', text: 'Overvalued at current P/E, waiting for pullback', sentiment: 'bearish', timestamp: Date.now() - 7200000, likes: 3 },
  { id: 'm3', author: 'DividendDiva', text: 'Great dividend history, holding long term', sentiment: 'bullish', timestamp: Date.now() - 14400000, likes: 8 },
];

interface StockDiscussionProps {
  symbol: string;
}

export function StockDiscussion({ symbol }: StockDiscussionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState('');
  const [sentiment, setSentiment] = useState<'bullish' | 'bearish' | 'neutral'>('neutral');

  useEffect(() => {
    const stored = loadComments(symbol);
    setComments(stored.length > 0 ? stored : MOCK_COMMENTS);
  }, [symbol]);

  const addComment = () => {
    if (!text.trim()) return;
    const newComment: Comment = {
      id: crypto.randomUUID(),
      author: 'You',
      text: text.trim(),
      sentiment,
      timestamp: Date.now(),
      likes: 0,
    };
    const updated = [newComment, ...comments];
    setComments(updated);
    saveComments(symbol, updated);
    setText('');
  };

  const toggleLike = (id: string) => {
    const updated = comments.map((c) => c.id === id ? { ...c, likes: c.likes + 1 } : c);
    setComments(updated);
    saveComments(symbol, updated);
  };

  const timeAgo = (ts: number) => {
    const mins = Math.floor((Date.now() - ts) / 60000);
    if (mins < 60) return `${mins}m`;
    if (mins < 1440) return `${Math.floor(mins / 60)}h`;
    return `${Math.floor(mins / 1440)}d`;
  };

  const bullish = comments.filter((c) => c.sentiment === 'bullish').length;
  const bearish = comments.filter((c) => c.sentiment === 'bearish').length;
  const total = bullish + bearish || 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-3 bg-[#0a0a0f] rounded-full overflow-hidden flex">
          <div className="h-full bg-emerald-500/60 rounded-l-full" style={{ width: `${(bullish / total) * 100}%` }} />
          <div className="h-full bg-rose-500/60 rounded-r-full" style={{ width: `${(bearish / total) * 100}%` }} />
        </div>
        <div className="flex gap-2 text-[10px]">
          <span className="text-emerald-400">{bullish} bullish</span>
          <span className="text-rose-400">{bearish} bearish</span>
        </div>
      </div>

      <Card size="sm">
        <div className="space-y-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`What do you think about ${symbol}?`}
            className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300 resize-none h-16"
          />
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {(['bullish', 'bearish', 'neutral'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSentiment(s)}
                  className={cn(
                    'px-2 py-1 text-[10px] rounded-md transition-colors',
                    sentiment === s
                      ? s === 'bullish' ? 'bg-emerald-500/20 text-emerald-400' : s === 'bearish' ? 'bg-rose-500/20 text-rose-400' : 'bg-gray-500/20 text-gray-400'
                      : 'text-gray-500 hover:text-gray-300',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <Button variant="primary" size="sm" onClick={addComment} disabled={!text.trim()}>Post</Button>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        {comments.map((c) => (
          <Card key={c.id} size="sm">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">{c.author}</span>
                  <span className={cn(
                    'text-[10px] px-1.5 py-0.5 rounded',
                    c.sentiment === 'bullish' ? 'bg-emerald-500/20 text-emerald-400' :
                    c.sentiment === 'bearish' ? 'bg-rose-500/20 text-rose-400' :
                    'bg-gray-500/20 text-gray-400',
                  )}>{c.sentiment}</span>
                  <span className="text-[10px] text-gray-600">{timeAgo(c.timestamp)}</span>
                </div>
                <p className="text-xs text-gray-300 mt-1">{c.text}</p>
              </div>
              <button onClick={() => toggleLike(c.id)} className="text-[10px] text-gray-500 hover:text-rose-400 transition-colors shrink-0">
                {'\u2665'} {c.likes}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
