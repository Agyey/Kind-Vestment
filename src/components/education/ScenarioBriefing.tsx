'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatCompactNumber } from '@/lib/format';
import { GlowCard } from '@/components/ui/GlowCard';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import type { ScenarioBriefing as ScenarioBriefingType, StockFundamentals } from '@/types';

interface ScenarioBriefingProps {
  briefing: ScenarioBriefingType;
  fundamentals?: Record<string, StockFundamentals>;
  symbols: string[];
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeSlideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const marketCapVariant: Record<string, 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'> = {
  Micro: 'common',
  Small: 'uncommon',
  Mid: 'rare',
  Large: 'epic',
  Mega: 'legendary',
};

export function ScenarioBriefing({
  briefing,
  fundamentals,
  symbols,
}: ScenarioBriefingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-4"
    >
      {/* Market Context */}
      <motion.div
        variants={fadeSlideUp}
        transition={{ duration: 0.4, ease: 'easeOut' as const }}
      >
        <GlowCard>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-700/40">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-300"
              >
                <rect x="2" y="2" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2" y1="6" x2="16" y2="6" stroke="currentColor" strokeWidth="1.2" />
                <line x1="6" y1="6" x2="6" y2="16" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1.5">
                Market Context
              </h4>
              <p className="text-xs leading-relaxed text-gray-300">
                {briefing.marketContext}
              </p>
            </div>
          </div>
        </GlowCard>
      </motion.div>

      {/* Available Assets Table */}
      {fundamentals && symbols.length > 0 && (
        <motion.div
          variants={fadeSlideUp}
          transition={{ duration: 0.4, ease: 'easeOut' as const }}
        >
          <GlowCard glow="cyan">
            <h4 className="text-sm font-bold text-white mb-3">
              Available Assets
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-700/50 text-gray-400">
                    <th className="pb-2 pr-3 text-left font-medium">Symbol</th>
                    <th className="pb-2 pr-3 text-left font-medium">Sector</th>
                    <th className="pb-2 pr-3 text-right font-medium">P/E</th>
                    <th className="pb-2 pr-3 text-right font-medium">Mkt Cap</th>
                    <th className="pb-2 text-right font-medium">Beta</th>
                  </tr>
                </thead>
                <tbody>
                  {symbols.map((symbol) => {
                    const f = fundamentals[symbol];
                    return (
                      <tr
                        key={symbol}
                        className="border-b border-gray-800/30 last:border-0"
                      >
                        <td className="py-2 pr-3 font-medium text-cyan-400">
                          {symbol}
                        </td>
                        <td className="py-2 pr-3 text-gray-300">
                          {f?.sector ?? '-'}
                        </td>
                        <td className="py-2 pr-3 text-right tabular-nums text-gray-300">
                          {f?.peRatio !== null && f?.peRatio !== undefined
                            ? f.peRatio.toFixed(1)
                            : '-'}
                        </td>
                        <td className="py-2 pr-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <span className="tabular-nums text-gray-300">
                              {f?.marketCap !== null && f?.marketCap !== undefined
                                ? formatCompactNumber(f.marketCap)
                                : '-'}
                            </span>
                            {f?.marketCapCategory && (
                              <CyberpunkBadge
                                label={f.marketCapCategory}
                                variant={
                                  marketCapVariant[f.marketCapCategory] ?? 'common'
                                }
                                size="sm"
                              />
                            )}
                          </div>
                        </td>
                        <td className="py-2 text-right tabular-nums text-gray-300">
                          {f?.beta !== null && f?.beta !== undefined
                            ? f.beta.toFixed(2)
                            : '-'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Strategy Hints */}
      {briefing.strategyHints.length > 0 && (
        <motion.div
          variants={fadeSlideUp}
          transition={{ duration: 0.4, ease: 'easeOut' as const }}
        >
          <GlowCard glow="purple">
            <h4 className="text-sm font-bold text-white mb-3">
              Strategy Hints
            </h4>
            <ul className="space-y-2">
              {briefing.strategyHints.map((hint, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sm leading-none mt-0.5 shrink-0" aria-hidden="true">
                    💡
                  </span>
                  <span className="text-xs leading-relaxed text-gray-300">
                    {hint}
                  </span>
                </li>
              ))}
            </ul>
          </GlowCard>
        </motion.div>
      )}

      {/* Watch Indicators */}
      {briefing.watchIndicators.length > 0 && (
        <motion.div
          variants={fadeSlideUp}
          transition={{ duration: 0.4, ease: 'easeOut' as const }}
        >
          <GlowCard glow="cyan">
            <h4 className="text-sm font-bold text-white mb-3">
              Watch Indicators
            </h4>
            <ul className="space-y-2">
              {briefing.watchIndicators.map((indicator, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-cyan-400 shrink-0 mt-0.5"
                  >
                    <path
                      d="M8 3C4.5 3 1.5 6 0.5 8C1.5 10 4.5 13 8 13C11.5 13 14.5 10 15.5 8C14.5 6 11.5 3 8 3Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                    <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span className="text-xs leading-relaxed text-gray-300">
                    {indicator}
                  </span>
                </li>
              ))}
            </ul>
          </GlowCard>
        </motion.div>
      )}
    </motion.div>
  );
}
