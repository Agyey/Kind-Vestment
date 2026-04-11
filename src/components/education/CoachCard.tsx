'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { NeonButton } from '@/components/ui/NeonButton';
import type { CoachMessage, CoachTone } from '@/types';

interface CoachCardProps {
  message: CoachMessage | null;
  onDismiss: () => void;
}

const toneStyles: Record<
  CoachTone,
  { border: string; glow: string; bg: string }
> = {
  encouraging: {
    border: 'border-emerald-500/40',
    glow: 'shadow-[0_0_20px_rgba(0,255,136,0.15)]',
    bg: 'bg-emerald-500/5',
  },
  warning: {
    border: 'border-amber-500/40',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',
    bg: 'bg-amber-500/5',
  },
  tip: {
    border: 'border-purple-500/40',
    glow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]',
    bg: 'bg-purple-500/5',
  },
  celebration: {
    border: 'border-yellow-400/40',
    glow: 'shadow-[0_0_20px_rgba(250,204,21,0.2)]',
    bg: 'bg-yellow-400/5',
  },
};

const toneAvatarBorder: Record<CoachTone, string> = {
  encouraging: 'border-emerald-400',
  warning: 'border-amber-400',
  tip: 'border-purple-400',
  celebration: 'border-yellow-400',
};

export function CoachCard({ message, onDismiss }: CoachCardProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 50, x: 50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.35, ease: 'easeOut' as const }}
          className={cn(
            'w-80 rounded-xl border backdrop-blur-lg p-4',
            'bg-[#0d0d1a]/95',
            toneStyles[message.tone].border,
            toneStyles[message.tone].glow,
          )}
        >
          <div className="flex items-start gap-3">
            {/* Coach avatar */}
            <div
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2',
                toneAvatarBorder[message.tone],
                toneStyles[message.tone].bg,
              )}
            >
              <span className="text-lg" aria-hidden="true">
                🎓
              </span>
            </div>

            <div className="flex-1 min-w-0">
              {/* Title */}
              <h4 className="text-sm font-bold text-white mb-1">
                {message.title}
              </h4>

              {/* Message */}
              <p className="text-xs leading-relaxed text-gray-200 mb-3">
                {message.message}
              </p>

              {/* Dismiss button */}
              <NeonButton
                variant="ghost"
                size="sm"
                onClick={onDismiss}
              >
                Got it
              </NeonButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
