'use client';

import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EDUCATION_CONTENT } from '@/data/education';
import { cn } from '@/lib/cn';

interface EducationTooltipProps {
  metricKey: string;
}

export function EducationTooltip({ metricKey }: EducationTooltipProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const entry = EDUCATION_CONTENT[metricKey];
  if (!entry) return null;

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="text-gray-400 hover:text-gray-200 transition-colors focus:outline-none"
        aria-label={`Learn about ${entry.title}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
          <text
            x="8"
            y="11.5"
            textAnchor="middle"
            fill="currentColor"
            fontSize="9"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            i
          </text>
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            className={cn(
              'absolute z-50 top-full mt-2 right-0 w-72',
              'rounded-lg border border-gray-700/80 bg-[#0d0d1a]/95 backdrop-blur-lg',
              'p-4 shadow-xl shadow-black/40',
            )}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Close"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1L13 13M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Title */}
            <h4 className="text-sm font-bold text-white pr-5 mb-2">
              {entry.title}
            </h4>

            {/* Short explanation */}
            <p className="text-xs leading-relaxed text-gray-300 mb-3">
              {entry.shortExplain}
            </p>

            {/* Pro Tip */}
            <div className="rounded-md border border-purple-500/30 bg-purple-500/5 p-2.5 mb-2">
              <div className="flex items-start gap-2">
                <span className="text-sm leading-none mt-0.5" aria-hidden="true">
                  💡
                </span>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-yellow-400">
                    Pro Tip
                  </span>
                  <p className="text-xs leading-relaxed text-gray-300 mt-0.5">
                    {entry.proTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Healthy range */}
            {entry.healthyRange && (
              <p className="text-[11px] text-emerald-400 mt-2">
                <span className="font-semibold">Healthy range:</span>{' '}
                {entry.healthyRange}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
