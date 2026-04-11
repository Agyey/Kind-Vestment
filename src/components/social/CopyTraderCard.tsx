'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { MOCK_USERS, type MockUser } from '@/stores/useSocialStore';

interface CopyTraderCardProps {
  user: MockUser;
  onCopy?: (userId: string) => void;
  copied?: boolean;
}

export function CopyTraderCard({ user, onCopy, copied }: CopyTraderCardProps) {
  return (
    <Card variant="interactive" size="sm">
      <div className="flex items-center gap-3">
        <Link href={`/social/profile/${user.id}`}>
          <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-lg font-bold text-cyan-400 shrink-0">
            {user.avatar}
          </div>
        </Link>
        <div className="flex-1 min-w-0">
          <Link href={`/social/profile/${user.id}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
            {user.name}
          </Link>
          <div className="flex gap-3 mt-1 text-[10px]">
            <span className={cn(user.returnPercent >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
              {user.returnPercent >= 0 ? '+' : ''}{user.returnPercent}% return
            </span>
            <span className="text-gray-500">{user.winRate}% win</span>
            <span className="text-gray-500">{user.followers} followers</span>
          </div>
        </div>
        <Button
          variant={copied ? 'secondary' : 'success'}
          size="sm"
          onClick={() => onCopy?.(user.id)}
          disabled={copied}
        >
          {copied ? 'Copying' : 'Copy'}
        </Button>
      </div>
    </Card>
  );
}

export function TopTraders() {
  const topTraders = [...MOCK_USERS].sort((a, b) => b.returnPercent - a.returnPercent).slice(0, 10);
  const [copiedIds, setCopiedIds] = useState<Set<string>>(new Set());

  const handleCopy = (userId: string) => {
    setCopiedIds((prev) => new Set([...prev, userId]));
  };

  return (
    <div className="space-y-2">
      {topTraders.map((u) => (
        <CopyTraderCard key={u.id} user={u} onCopy={handleCopy} copied={copiedIds.has(u.id)} />
      ))}
    </div>
  );
}
