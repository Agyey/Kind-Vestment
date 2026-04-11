'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useLearnModeStore } from '@/stores/useLearnModeStore';

export function LearnModeToggle() {
  const { learnModeEnabled, toggleLearnMode } = useLearnModeStore();

  return (
    <motion.button
      type="button"
      onClick={toggleLearnMode}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200',
        learnModeEnabled
          ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
          : 'border-gray-700 bg-transparent text-gray-500 hover:text-gray-300 hover:border-gray-600',
      )}
      aria-label={learnModeEnabled ? 'Disable learn mode' : 'Enable learn mode'}
    >
      <motion.svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={
          learnModeEnabled
            ? { filter: 'drop-shadow(0 0 4px rgba(0,240,255,0.6))' }
            : { filter: 'drop-shadow(0 0 0px transparent)' }
        }
        transition={{ duration: 0.3, ease: 'easeOut' as const }}
      >
        {/* Graduation cap icon */}
        <path
          d="M8 2L1 6L8 10L15 6L8 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
          fill={learnModeEnabled ? 'currentColor' : 'none'}
          fillOpacity={learnModeEnabled ? 0.2 : 0}
        />
        <path
          d="M3.5 7.5V11.5C3.5 11.5 5.5 13 8 13C10.5 13 12.5 11.5 12.5 11.5V7.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 6V11"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>
      <span>Learn</span>
    </motion.button>
  );
}
