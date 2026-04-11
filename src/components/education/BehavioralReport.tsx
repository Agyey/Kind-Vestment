'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { analyzeBehavior, type BehavioralReport as BehavioralReportType, type BiasSeverity } from '@/lib/behavioral-analysis';
import type { Order } from '@/types';

// ── Severity styling ──

const SEVERITY_CONFIG: Record<BiasSeverity, { color: string; bg: string; icon: string; label: string }> = {
  high: { color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30', icon: '🔴', label: 'High' },
  medium: { color: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/30', icon: '🟡', label: 'Medium' },
  low: { color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30', icon: '🟢', label: 'Low' },
};

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-yellow-400';
  if (score >= 40) return 'text-orange-400';
  return 'text-rose-400';
}

function getScoreGradient(score: number): string {
  if (score >= 80) return 'from-emerald-500/20 to-emerald-500/5';
  if (score >= 60) return 'from-yellow-500/20 to-yellow-500/5';
  if (score >= 40) return 'from-orange-500/20 to-orange-500/5';
  return 'from-rose-500/20 to-rose-500/5';
}

// ── Component ──

interface BehavioralReportProps {
  orders: Order[];
  previousScores?: number[]; // historical scores for trend
  className?: string;
}

export function BehavioralReport({ orders, previousScores = [], className }: BehavioralReportProps) {
  const [expandedBias, setExpandedBias] = useState<string | null>(null);
  const report = useMemo(() => analyzeBehavior(orders), [orders]);

  const trendScores = [...previousScores, report.overallScore];
  const trend =
    trendScores.length >= 2
      ? trendScores[trendScores.length - 1] - trendScores[trendScores.length - 2]
      : 0;

  return (
    <Card variant="glow" glow="cyan" size="lg" className={className}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧠</span>
          <div>
            <h2 className="text-lg font-bold text-white">Behavioral Report Card</h2>
            <p className="text-sm text-gray-400">Analysis of your trading psychology</p>
          </div>
        </div>

        {/* Overall Score */}
        <div className={cn(
          'rounded-xl p-6 border bg-gradient-to-b',
          getScoreGradient(report.overallScore),
          report.overallScore >= 80 ? 'border-emerald-500/20' :
          report.overallScore >= 60 ? 'border-yellow-500/20' :
          report.overallScore >= 40 ? 'border-orange-500/20' :
          'border-rose-500/20',
        )}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Behavioral Score</p>
              <div className="flex items-baseline gap-2">
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className={cn('text-4xl font-bold', getScoreColor(report.overallScore))}
                >
                  {report.overallScore}
                </motion.span>
                <span className="text-gray-500 text-sm">/ 100</span>
              </div>
            </div>

            {/* Trend indicator */}
            {trendScores.length >= 2 && (
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-1">Trend</p>
                <span className={cn(
                  'text-sm font-medium',
                  trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-gray-400',
                )}>
                  {trend > 0 ? '▲' : trend < 0 ? '▼' : '—'} {Math.abs(trend)} pts
                </span>
              </div>
            )}
          </div>

          {/* Score bar */}
          <div className="mt-4 h-2 rounded-full bg-[#1a1a2e] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${report.overallScore}%` }}
              transition={{ duration: 1, ease: 'easeOut' as const }}
              className={cn(
                'h-full rounded-full',
                report.overallScore >= 80 ? 'bg-emerald-500' :
                report.overallScore >= 60 ? 'bg-yellow-500' :
                report.overallScore >= 40 ? 'bg-orange-500' :
                'bg-rose-500',
              )}
            />
          </div>

          {/* Mini trend chart */}
          {trendScores.length > 2 && (
            <div className="mt-3 flex items-end gap-1 h-8">
              {trendScores.slice(-10).map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(10, s)}%` }}
                  transition={{ delay: i * 0.05, ease: 'easeOut' as const }}
                  className={cn(
                    'flex-1 rounded-t-sm min-h-[2px]',
                    s >= 80 ? 'bg-emerald-500/60' :
                    s >= 60 ? 'bg-yellow-500/60' :
                    s >= 40 ? 'bg-orange-500/60' :
                    'bg-rose-500/60',
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* Biases detected */}
        {report.biases.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
              Biases Detected ({report.biases.length})
            </h3>

            {report.biases.map((bias, index) => {
              const config = SEVERITY_CONFIG[bias.severity];
              const isExpanded = expandedBias === bias.name;

              return (
                <motion.div
                  key={bias.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, ease: 'easeOut' as const }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedBias(isExpanded ? null : bias.name)}
                    className="w-full text-left"
                  >
                    <div className={cn(
                      'p-4 rounded-lg border transition-colors duration-200',
                      config.bg,
                    )}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span>{config.icon}</span>
                            <h4 className="text-sm font-semibold text-white">{bias.name}</h4>
                            <span className={cn('text-xs px-1.5 py-0.5 rounded', config.color, 'bg-black/20')}>
                              {config.label}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">{bias.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {bias.instances.length} instance{bias.instances.length !== 1 ? 's' : ''} detected
                          </p>
                        </div>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-gray-500 mt-1"
                        >
                          ▼
                        </motion.span>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' as const }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-white/10 space-y-3">
                              {/* Tip */}
                              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                                <p className="text-xs font-semibold text-cyan-300 mb-1">How to improve:</p>
                                <p className="text-sm text-gray-300">{bias.tip}</p>
                              </div>

                              {/* Instances (max 5) */}
                              <div className="space-y-1.5">
                                <p className="text-xs text-gray-500 font-medium">Recent examples:</p>
                                {bias.instances.slice(0, 5).map((inst, j) => (
                                  <div key={j} className="text-xs text-gray-400 bg-black/20 rounded px-2 py-1.5">
                                    {inst.description}
                                  </div>
                                ))}
                                {bias.instances.length > 5 && (
                                  <p className="text-xs text-gray-500">
                                    ...and {bias.instances.length - 5} more
                                  </p>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6">
            <span className="text-4xl">🎯</span>
            <p className="text-emerald-400 font-semibold mt-2">No biases detected!</p>
            <p className="text-sm text-gray-400 mt-1">You&apos;re trading with great discipline.</p>
          </div>
        )}

        {/* General Tips */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Tips</h3>
          {report.tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1, ease: 'easeOut' as const }}
              className="flex gap-2 text-sm text-gray-400"
            >
              <span className="text-cyan-400 flex-shrink-0">*</span>
              <span>{tip}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}
