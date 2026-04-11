'use client';

import { type Transition } from 'framer-motion';

/* ── Duration presets ─────────────────────────────────── */
export const duration = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  slower: 0.5,
} as const;

/* ── Shared transition defaults ───────────────────────── */
const defaultTransition: Transition = {
  duration: duration.normal,
  ease: 'easeOut' as const,
};

/* ── Variant presets ──────────────────────────────────── */
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { ...defaultTransition },
};

export const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { ...defaultTransition },
};

export const slideRight = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { ...defaultTransition },
};

export const scaleIn = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { ...defaultTransition },
};

export const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      ease: 'easeOut' as const,
    },
  },
};

export const listItem = {
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
  transition: { ...defaultTransition },
};

/* ── Page transition wrapper ──────────────────────────── */
export { PageTransition } from '@/components/ui/PageTransition';
