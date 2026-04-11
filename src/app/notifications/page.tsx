'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { useNotificationStore, type NotificationType } from '@/stores/useNotificationStore';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const TYPE_ICONS: Record<NotificationType, string> = {
  trade: '\u2191',
  social: '\u263A',
  achievement: '\u2605',
  alert: '\u26A0',
  education: '\u2709',
  system: '\u2699',
};

const TYPE_COLORS: Record<NotificationType, string> = {
  trade: 'text-cyan-400 bg-cyan-500/20',
  social: 'text-purple-400 bg-purple-500/20',
  achievement: 'text-amber-400 bg-amber-500/20',
  alert: 'text-rose-400 bg-rose-500/20',
  education: 'text-emerald-400 bg-emerald-500/20',
  system: 'text-gray-400 bg-gray-500/20',
};

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function NotificationsPage() {
  const { notifications, markRead, markAllRead, clearAll, removeNotification, unreadCount } = useNotificationStore();

  const grouped = notifications.reduce<Record<NotificationType, typeof notifications>>((acc, n) => {
    if (!acc[n.type]) acc[n.type] = [];
    acc[n.type].push(n);
    return acc;
  }, {} as Record<NotificationType, typeof notifications>);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">Notifications</h1>
              {unreadCount() > 0 && (
                <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full">{unreadCount()} new</span>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={markAllRead}>Mark all read</Button>
              <Button variant="ghost" size="sm" onClick={clearAll}>Clear all</Button>
            </div>
          </div>
        </motion.div>

        {notifications.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-500 text-sm">No notifications yet</p>
            <p className="text-gray-600 text-xs mt-1">Trade, complete challenges, and interact to receive notifications</p>
          </Card>
        ) : (
          Object.entries(grouped).map(([type, items]) => (
            <motion.div key={type} variants={fadeUp} initial="hidden" animate="show">
              <h2 className="text-xs font-semibold text-gray-400 uppercase mb-2 flex items-center gap-2">
                <span className={cn('w-5 h-5 rounded flex items-center justify-center text-[10px]', TYPE_COLORS[type as NotificationType])}>
                  {TYPE_ICONS[type as NotificationType]}
                </span>
                {type}
              </h2>
              <div className="space-y-1">
                {items.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded-lg transition-colors cursor-pointer',
                      n.read ? 'bg-transparent' : 'bg-[#14142380]',
                    )}
                  >
                    <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', n.read ? 'bg-transparent' : 'bg-cyan-400')} />
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm', n.read ? 'text-gray-400' : 'text-white font-medium')}>{n.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-gray-600 mt-1">{timeAgo(n.timestamp)}</p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }} className="text-gray-600 hover:text-gray-400 text-xs shrink-0">&times;</button>
                  </div>
                ))}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
