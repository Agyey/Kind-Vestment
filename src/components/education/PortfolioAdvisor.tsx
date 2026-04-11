'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { Portfolio, Position } from '@/types';

// ── Types ──

interface AdvisorSuggestion {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: 'concentration' | 'sector' | 'cash' | 'hedging' | 'beta' | 'diversification';
  vestorSays: string;
}

interface HealthAnalysis {
  score: number;
  suggestions: AdvisorSuggestion[];
}

// ── Sector mapping (simplified) ──

const SYMBOL_SECTORS: Record<string, string> = {
  AAPL: 'Technology', MSFT: 'Technology', AMZN: 'Consumer Cyclical', TSLA: 'Consumer Cyclical',
  NFLX: 'Communication', ZM: 'Technology', GOOGL: 'Communication', META: 'Communication',
  NVDA: 'Technology', AMD: 'Technology', INTC: 'Technology', CRM: 'Technology',
  BA: 'Industrials', CAT: 'Industrials', GE: 'Industrials', HON: 'Industrials',
  JPM: 'Financial', BAC: 'Financial', C: 'Financial', GS: 'Financial', XLF: 'Financial',
  JNJ: 'Healthcare', PFE: 'Healthcare', UNH: 'Healthcare', ABBV: 'Healthcare',
  XOM: 'Energy', CVX: 'Energy', COP: 'Energy', SLB: 'Energy', USO: 'Energy',
  SPY: 'Index', QQQ: 'Index', DIA: 'Index', IWM: 'Index', EEM: 'Index', FXI: 'Index',
  GLD: 'Commodity', SLV: 'Commodity', TLT: 'Bond', BND: 'Bond', AGG: 'Bond',
  'BTC-USD': 'Crypto', 'ETH-USD': 'Crypto',
};

const SAFE_HAVEN_SYMBOLS = new Set(['GLD', 'SLV', 'TLT', 'BND', 'AGG']);
const HIGH_BETA_THRESHOLD = 1.4;

// ── Analysis engine ──

function analyzePortfolio(portfolio: Portfolio): HealthAnalysis {
  const { positions, cash, totalValue } = portfolio;
  const suggestions: AdvisorSuggestion[] = [];
  let deductions = 0;

  if (positions.length === 0) {
    return {
      score: cash > 0 ? 30 : 0,
      suggestions: [{
        id: 'no-positions',
        title: 'No Investments Yet',
        description: 'Your entire portfolio is in cash. Start investing to grow your wealth.',
        priority: 'high',
        category: 'cash',
        vestorSays: 'Hey there! Money sitting in cash loses value to inflation every year. Let\'s put it to work!',
      }],
    };
  }

  // 1. Concentration risk: >40% in one stock
  for (const pos of positions) {
    const weight = pos.marketValue / totalValue;
    if (weight > 0.4) {
      deductions += 20;
      suggestions.push({
        id: `concentration-${pos.symbol}`,
        title: `High Concentration in ${pos.symbol}`,
        description: `${pos.symbol} makes up ${(weight * 100).toFixed(1)}% of your portfolio. Consider trimming to below 40%.`,
        priority: 'high',
        category: 'concentration',
        vestorSays: `Whoa! ${(weight * 100).toFixed(0)}% in ${pos.symbol}? That\'s like betting almost half your chips on one hand. Spread the love!`,
      });
    } else if (weight > 0.25) {
      deductions += 8;
      suggestions.push({
        id: `mild-concentration-${pos.symbol}`,
        title: `Significant Allocation in ${pos.symbol}`,
        description: `${pos.symbol} is ${(weight * 100).toFixed(1)}% of your portfolio. Watch for over-exposure.`,
        priority: 'medium',
        category: 'concentration',
        vestorSays: `${pos.symbol} is a big slice of your pie. Not a dealbreaker, but keep an eye on it!`,
      });
    }
  }

  // 2. Sector imbalance
  const sectorWeights: Record<string, number> = {};
  for (const pos of positions) {
    const sector = SYMBOL_SECTORS[pos.symbol] ?? 'Other';
    sectorWeights[sector] = (sectorWeights[sector] ?? 0) + pos.marketValue / totalValue;
  }
  const sectors = Object.entries(sectorWeights);
  const dominantSector = sectors.sort((a, b) => b[1] - a[1])[0];
  if (dominantSector && dominantSector[1] > 0.6 && sectors.length > 1) {
    deductions += 15;
    suggestions.push({
      id: 'sector-imbalance',
      title: `Sector Imbalance: ${dominantSector[0]}`,
      description: `${(dominantSector[1] * 100).toFixed(0)}% of your portfolio is in ${dominantSector[0]}. Diversify across sectors.`,
      priority: 'high',
      category: 'sector',
      vestorSays: `You\'re heavily concentrated in ${dominantSector[0]}. If that sector hits a rough patch, your whole portfolio feels it. Mix it up!`,
    });
  } else if (sectors.length <= 2 && positions.length >= 3) {
    deductions += 8;
    suggestions.push({
      id: 'few-sectors',
      title: 'Limited Sector Exposure',
      description: `You\'re only in ${sectors.length} sector(s). Consider adding positions in different industries.`,
      priority: 'medium',
      category: 'sector',
      vestorSays: 'Diversification is your best friend! Try looking beyond your comfort zone.',
    });
  }

  // 3. Cash drag: >50% cash
  const cashPct = cash / totalValue;
  if (cashPct > 0.5) {
    deductions += 15;
    suggestions.push({
      id: 'cash-drag',
      title: 'High Cash Position',
      description: `${(cashPct * 100).toFixed(0)}% of your portfolio is cash. This drags down returns over time.`,
      priority: 'high',
      category: 'cash',
      vestorSays: `Over half your fund is just sitting there! Cash is safe but it doesn\'t grow. Time to deploy some capital!`,
    });
  } else if (cashPct > 0.3) {
    deductions += 5;
    suggestions.push({
      id: 'moderate-cash',
      title: 'Moderate Cash Holdings',
      description: `${(cashPct * 100).toFixed(0)}% cash. Having some dry powder is smart, but you might be missing opportunities.`,
      priority: 'low',
      category: 'cash',
      vestorSays: 'A little cash reserve is wise, but don\'t leave too much on the sidelines!',
    });
  }

  // 4. No bonds/hedging
  const hasSafeHaven = positions.some((p) => SAFE_HAVEN_SYMBOLS.has(p.symbol));
  if (!hasSafeHaven && positions.length >= 3) {
    deductions += 12;
    suggestions.push({
      id: 'no-hedging',
      title: 'No Defensive Positions',
      description: 'Your portfolio has no bonds, gold, or other safe-haven assets. Consider adding hedges for downturns.',
      priority: 'medium',
      category: 'hedging',
      vestorSays: 'Markets don\'t always go up! A little gold (GLD) or bonds (TLT) can cushion the blow when things get rough.',
    });
  }

  // 5. High beta portfolio (simplified — treat all non-safe-haven stocks as beta ~1.2)
  const avgBetaEstimate = positions.reduce((sum, p) => {
    if (SAFE_HAVEN_SYMBOLS.has(p.symbol)) return sum + 0.2;
    if (p.symbol.includes('-USD')) return sum + 2.0;
    if (['SPY', 'QQQ', 'DIA', 'IWM'].includes(p.symbol)) return sum + 1.0;
    return sum + 1.3;
  }, 0) / positions.length;

  if (avgBetaEstimate > HIGH_BETA_THRESHOLD) {
    deductions += 10;
    suggestions.push({
      id: 'high-beta',
      title: 'High-Volatility Portfolio',
      description: `Estimated portfolio beta is ${avgBetaEstimate.toFixed(1)}. This means bigger swings in both directions.`,
      priority: 'medium',
      category: 'beta',
      vestorSays: 'Your portfolio rides like a rollercoaster! That\'s exciting but risky. Consider adding some stable, lower-beta assets.',
    });
  }

  // 6. Low diversification
  if (positions.length < 3 && totalValue - cash > 1000) {
    deductions += 12;
    suggestions.push({
      id: 'low-diversification',
      title: 'Low Diversification',
      description: `Only ${positions.length} position(s). Aim for at least 5 different holdings to reduce risk.`,
      priority: 'high',
      category: 'diversification',
      vestorSays: 'Don\'t put all your eggs in one basket! Even 3-5 positions can make a big difference.',
    });
  } else if (positions.length < 5 && totalValue - cash > 5000) {
    deductions += 5;
    suggestions.push({
      id: 'moderate-diversification',
      title: 'Room for More Diversification',
      description: `${positions.length} positions is a start. Consider adding more to spread risk.`,
      priority: 'low',
      category: 'diversification',
      vestorSays: 'You\'re getting there! A few more positions across different sectors would make your portfolio more resilient.',
    });
  }

  // If no issues found, add a positive message
  if (suggestions.length === 0) {
    suggestions.push({
      id: 'all-good',
      title: 'Looking Great!',
      description: 'Your portfolio is well-diversified with reasonable allocations. Keep monitoring it as markets change.',
      priority: 'low',
      category: 'diversification',
      vestorSays: 'Gold star! Your portfolio is in great shape. Keep doing what you\'re doing!',
    });
  }

  const score = Math.max(0, Math.min(100, 100 - deductions));
  return { score, suggestions };
}

// ── Health score color ──

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-yellow-400';
  if (score >= 40) return 'text-orange-400';
  return 'text-rose-400';
}

function getScoreGlow(score: number): string {
  if (score >= 80) return 'shadow-[0_0_20px_rgba(52,211,153,0.3)]';
  if (score >= 60) return 'shadow-[0_0_20px_rgba(250,204,21,0.3)]';
  if (score >= 40) return 'shadow-[0_0_20px_rgba(251,146,60,0.3)]';
  return 'shadow-[0_0_20px_rgba(251,113,133,0.3)]';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Healthy';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Needs Work';
  return 'At Risk';
}

const PRIORITY_COLORS = {
  high: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  medium: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  low: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
} as const;

// ── Component ──

interface PortfolioAdvisorProps {
  portfolio: Portfolio;
  className?: string;
}

export function PortfolioAdvisor({ portfolio, className }: PortfolioAdvisorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const analysis = useMemo(() => analyzePortfolio(portfolio), [portfolio]);

  return (
    <Card variant="glow" glow="purple" size="lg" className={className}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧠</span>
          <div>
            <h2 className="text-lg font-bold text-white">Portfolio Advisor</h2>
            <p className="text-sm text-gray-400">AI-powered analysis of your portfolio health</p>
          </div>
        </div>

        {/* Health Score */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="flex flex-col items-center py-6"
        >
          <div className={cn(
            'relative w-28 h-28 rounded-full flex items-center justify-center border-2',
            getScoreGlow(analysis.score),
            analysis.score >= 80 ? 'border-emerald-400/50' :
            analysis.score >= 60 ? 'border-yellow-400/50' :
            analysis.score >= 40 ? 'border-orange-400/50' :
            'border-rose-400/50',
          )}>
            <div className="text-center">
              <span className={cn('text-3xl font-bold', getScoreColor(analysis.score))}>
                {analysis.score}
              </span>
              <div className="text-xs text-gray-400">/ 100</div>
            </div>
          </div>
          <p className={cn('mt-3 text-sm font-semibold', getScoreColor(analysis.score))}>
            {getScoreLabel(analysis.score)}
          </p>
        </motion.div>

        {/* Suggestions */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
            Suggestions ({analysis.suggestions.length})
          </h3>

          <AnimatePresence mode="wait">
            {analysis.suggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, ease: 'easeOut' as const }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(expandedId === suggestion.id ? null : suggestion.id)}
                  className="w-full text-left"
                >
                  <div className={cn(
                    'p-4 rounded-lg border border-[#252542] bg-[#1a1a2e]/60',
                    'hover:bg-[#1a1a2e] transition-colors duration-200',
                  )}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn(
                            'px-2 py-0.5 text-xs font-medium rounded-full border',
                            PRIORITY_COLORS[suggestion.priority],
                          )}>
                            {suggestion.priority}
                          </span>
                          <h4 className="text-sm font-medium text-white truncate">
                            {suggestion.title}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-400">{suggestion.description}</p>
                      </div>
                      <motion.span
                        animate={{ rotate: expandedId === suggestion.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-gray-500 mt-1 flex-shrink-0"
                      >
                        ▼
                      </motion.span>
                    </div>

                    <AnimatePresence>
                      {expandedId === suggestion.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: 'easeOut' as const }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pt-3 border-t border-[#252542]">
                            <div className="flex gap-2">
                              <span className="text-lg flex-shrink-0">🤖</span>
                              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                                <p className="text-xs font-semibold text-purple-300 mb-1">Vestor says:</p>
                                <p className="text-sm text-gray-300 italic">
                                  &quot;{suggestion.vestorSays}&quot;
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
}
