'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useToastStore, type Toast as ToastItem, type ToastType } from '@/stores/useToastStore';

/* ─── Colour / icon maps ───────────────────────────────── */
const typeStyles: Record<ToastType, { border: string; icon: string; bg: string }> = {
  success: {
    border: 'border-l-emerald-500',
    icon: 'text-emerald-400',
    bg: 'bg-emerald-500/5',
  },
  error: {
    border: 'border-l-red-500',
    icon: 'text-red-400',
    bg: 'bg-red-500/5',
  },
  warning: {
    border: 'border-l-amber-500',
    icon: 'text-amber-400',
    bg: 'bg-amber-500/5',
  },
  info: {
    border: 'border-l-cyan-500',
    icon: 'text-cyan-400',
    bg: 'bg-cyan-500/5',
  },
};

const progressColors: Record<ToastType, string> = {
  success: 'bg-emerald-500',
  error: 'bg-red-500',
  warning: 'bg-amber-500',
  info: 'bg-cyan-500',
};

/* ─── Toast Container ──────────────────────────────────── */
export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <>
      {/* Desktop: bottom-right */}
      <div className="fixed bottom-4 right-4 z-[100] hidden sm:flex flex-col-reverse gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastCard key={toast.id} toast={toast} position="desktop" />
          ))}
        </AnimatePresence>
      </div>

      {/* Mobile: top-center */}
      <div className="fixed top-4 left-4 right-4 z-[100] flex sm:hidden flex-col gap-2 pointer-events-none">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastCard key={toast.id} toast={toast} position="mobile" />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ─── Single Toast ─────────────────────────────────────── */
interface ToastCardProps {
  toast: ToastItem;
  position: 'desktop' | 'mobile';
}

function ToastCard({ toast, position }: ToastCardProps) {
  const remove = useToastStore((s) => s.remove);
  const pause = useToastStore((s) => s.pause);
  const resume = useToastStore((s) => s.resume);

  const style = typeStyles[toast.type];

  const desktopVariants = {
    initial: { opacity: 0, x: 60, scale: 0.95 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 60, scale: 0.95 },
  };

  const mobileVariants = {
    initial: { opacity: 0, y: -30, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -30, scale: 0.95 },
  };

  const variants = position === 'desktop' ? desktopVariants : mobileVariants;

  return (
    <motion.div
      layout
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.2, ease: 'easeOut' as const }}
      onMouseEnter={() => pause(toast.id)}
      onMouseLeave={() => resume(toast.id)}
      className={cn(
        'pointer-events-auto relative overflow-hidden rounded-lg border border-gray-700/60 border-l-4 shadow-xl',
        style.border,
        style.bg,
        'bg-[#0e0e1c]',
      )}
    >
      <div className="flex items-start gap-3 px-4 py-3">
        {/* Icon */}
        <span className={cn('flex-shrink-0 mt-0.5', style.icon)}>
          <ToastIcon type={toast.type} />
        </span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white">{toast.title}</p>
          {toast.description && (
            <p className="text-xs text-gray-400 mt-0.5">{toast.description}</p>
          )}
        </div>

        {/* Dismiss */}
        <button
          type="button"
          onClick={() => remove(toast.id)}
          className="flex-shrink-0 text-gray-500 hover:text-gray-300 transition-colors p-0.5"
          aria-label="Dismiss"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      {toast.duration > 0 && (
        <ProgressBar
          duration={toast.duration}
          paused={toast.paused}
          type={toast.type}
          onComplete={() => remove(toast.id)}
        />
      )}
    </motion.div>
  );
}

/* ─── Progress bar ─────────────────────────────────────── */
interface ProgressBarProps {
  duration: number;
  paused: boolean;
  type: ToastType;
  onComplete: () => void;
}

function ProgressBar({ duration, paused, type, onComplete }: ProgressBarProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (paused) return;

    const interval = 50; // update every 50ms
    const step = (interval / duration) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev - step;
        if (next <= 0) {
          clearInterval(timer);
          onComplete();
          return 0;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [duration, paused, onComplete]);

  return (
    <div className="h-0.5 w-full bg-gray-800">
      <div
        className={cn('h-full transition-none', progressColors[type])}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ─── Icons ────────────────────────────────────────────── */
function ToastIcon({ type }: { type: ToastType }) {
  const size = 18;
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (type) {
    case 'success':
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case 'error':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...props}>
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case 'info':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
  }
}
