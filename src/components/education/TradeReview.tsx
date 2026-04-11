'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { StockFundamentals, Position, Portfolio } from '@/types';

interface TradeReviewProps {
  symbol: string;
  action: 'buy' | 'sell';
  price: number;
  quantity: number;
  fundamentals?: StockFundamentals | null;
  portfolio?: Portfolio | null;
  className?: string;
}

interface ReviewItem {
  icon: string;
  label: string;
  message: string;
  type: 'positive' | 'warning' | 'neutral' | 'tip';
}

function analyzeTradeRules(
  symbol: string,
  action: 'buy' | 'sell',
  price: number,
  quantity: number,
  fundamentals?: StockFundamentals | null,
  portfolio?: Portfolio | null,
): ReviewItem[] {
  const items: ReviewItem[] = [];

  // ── Fundamentals-based checks (buy only) ──
  if (action === 'buy' && fundamentals) {
    // 52-week high check
    if (fundamentals.fiftyTwoWeekHigh && price > fundamentals.fiftyTwoWeekHigh * 0.95) {
      items.push({
        icon: '⚠️',
        label: 'Near 52-Week High',
        message: `Buying near the 52-week high ($${fundamentals.fiftyTwoWeekHigh?.toFixed(2)}). Consider whether this is a breakout or an overextension.`,
        type: 'warning',
      });
    }

    // 52-week low check
    if (fundamentals.fiftyTwoWeekLow && price < fundamentals.fiftyTwoWeekLow * 1.1) {
      items.push({
        icon: '🔍',
        label: 'Near 52-Week Low',
        message: `Buying near the 52-week low ($${fundamentals.fiftyTwoWeekLow?.toFixed(2)}). This could be a bargain or a value trap. Research why it dropped.`,
        type: 'neutral',
      });
    }

    // P/E check
    if (fundamentals.peRatio !== null && fundamentals.peRatio !== undefined) {
      if (fundamentals.peRatio > 50) {
        items.push({
          icon: '📊',
          label: 'High P/E Ratio',
          message: `P/E ratio of ${fundamentals.peRatio.toFixed(1)} is very high. Investors expect rapid growth. Make sure you believe in the growth story.`,
          type: 'warning',
        });
      } else if (fundamentals.peRatio < 10 && fundamentals.peRatio > 0) {
        items.push({
          icon: '💰',
          label: 'Low P/E Ratio',
          message: `P/E ratio of ${fundamentals.peRatio.toFixed(1)} is low. Could be undervalued, but check if there are fundamental problems causing the discount.`,
          type: 'neutral',
        });
      }
    }

    // Beta check
    if (fundamentals.beta !== null && fundamentals.beta !== undefined) {
      if (fundamentals.beta > 1.5) {
        items.push({
          icon: '⚡',
          label: 'High Volatility',
          message: `Beta of ${fundamentals.beta.toFixed(2)} means this stock moves ${((fundamentals.beta - 1) * 100).toFixed(0)}% more than the market. Expect bigger swings.`,
          type: 'warning',
        });
      } else if (fundamentals.beta < 0.5) {
        items.push({
          icon: '🛡️',
          label: 'Low Volatility',
          message: `Beta of ${fundamentals.beta.toFixed(2)} is very low. This is a defensive pick that won't move much in either direction.`,
          type: 'positive',
        });
      }
    }

    // Dividend check
    if (fundamentals.dividendYield !== null && fundamentals.dividendYield !== undefined) {
      if (fundamentals.dividendYield > 0.06) {
        items.push({
          icon: '🚩',
          label: 'Very High Dividend Yield',
          message: `${(fundamentals.dividendYield * 100).toFixed(1)}% yield is unusually high. This could be a red flag — the stock may have dropped while the dividend hasn't been cut yet.`,
          type: 'warning',
        });
      } else if (fundamentals.dividendYield > 0.02) {
        items.push({
          icon: '💵',
          label: 'Pays Dividends',
          message: `${(fundamentals.dividendYield * 100).toFixed(1)}% dividend yield provides income while you hold. Reinvesting dividends compounds returns over time.`,
          type: 'positive',
        });
      }
    }
  }

  // ── Portfolio-based checks ──
  if (portfolio) {
    const tradeValue = price * quantity;
    const concentration = tradeValue / (portfolio.totalValue || 1);

    // Concentration check
    if (concentration > 0.25) {
      items.push({
        icon: '⚠️',
        label: 'High Concentration',
        message: `This trade puts ${(concentration * 100).toFixed(0)}% of your portfolio in one stock. Diversification reduces risk — consider keeping any single position below 15%.`,
        type: 'warning',
      });
    } else if (concentration > 0.15) {
      items.push({
        icon: '📋',
        label: 'Moderate Concentration',
        message: `This position will be ${(concentration * 100).toFixed(0)}% of your portfolio. That's acceptable but monitor it closely.`,
        type: 'neutral',
      });
    }

    // Check existing position in same stock
    const existingPosition = portfolio.positions.find((p: Position) => p.symbol === symbol);
    if (action === 'buy' && existingPosition) {
      const totalExposure = ((existingPosition.marketValue + tradeValue) / portfolio.totalValue) * 100;
      items.push({
        icon: '📈',
        label: 'Adding to Position',
        message: `You already own ${symbol}. This buy increases your total exposure to ${totalExposure.toFixed(0)}% of your portfolio. Averaging up can work if the trend is strong.`,
        type: 'neutral',
      });
    }

    // Sector check (if first in sector)
    if (action === 'buy' && fundamentals?.sector) {
      const sectorPositions = portfolio.positions.filter((p: Position) => {
        // We'd need fundamentals for each position to check this properly
        // For now, just note the sector
        return false; // Placeholder
      });
      if (sectorPositions.length === 0) {
        items.push({
          icon: '🌍',
          label: `${fundamentals.sector} Sector`,
          message: `Adding exposure to the ${fundamentals.sector} sector. Diversifying across sectors reduces risk from industry-specific downturns.`,
          type: 'tip',
        });
      }
    }

    // Cash check
    if (action === 'buy') {
      const cashAfter = portfolio.cash - tradeValue;
      const cashPercent = (cashAfter / portfolio.totalValue) * 100;
      if (cashPercent < 5) {
        items.push({
          icon: '💰',
          label: 'Low Cash Reserve',
          message: `After this trade you'll have only ${cashPercent.toFixed(0)}% cash. Consider keeping some cash for opportunities or to cushion against drops.`,
          type: 'warning',
        });
      }
    }
  }

  // ── Always-show tips ──
  if (action === 'buy') {
    items.push({
      icon: '💡',
      label: 'Pro Tip',
      message: 'Consider setting a stop-loss order at 5-10% below your entry price to limit potential losses on this position.',
      type: 'tip',
    });
  }

  if (action === 'sell') {
    items.push({
      icon: '💡',
      label: 'Tax Reminder',
      message: 'Holding for over a year before selling qualifies for lower long-term capital gains tax rates. Consider timing your sells strategically.',
      type: 'tip',
    });
  }

  return items;
}

function getConfidenceRating(items: ReviewItem[]): { stars: number; label: string } {
  const warnings = items.filter((i) => i.type === 'warning').length;
  const positives = items.filter((i) => i.type === 'positive').length;

  const score = 3 + positives - warnings;
  const stars = Math.max(1, Math.min(5, score));

  const labels: Record<number, string> = {
    1: 'High Risk',
    2: 'Proceed with Caution',
    3: 'Moderate',
    4: 'Solid Setup',
    5: 'Strong Setup',
  };

  return { stars, label: labels[stars] };
}

export function TradeReview({
  symbol,
  action,
  price,
  quantity,
  fundamentals,
  portfolio,
  className,
}: TradeReviewProps) {
  const items = useMemo(
    () => analyzeTradeRules(symbol, action, price, quantity, fundamentals, portfolio),
    [symbol, action, price, quantity, fundamentals, portfolio],
  );

  const { stars, label } = useMemo(() => getConfidenceRating(items), [items]);

  const typeStyles: Record<string, string> = {
    positive: 'border-emerald-500/20 bg-emerald-500/5',
    warning: 'border-amber-500/20 bg-amber-500/5',
    neutral: 'border-gray-500/20 bg-gray-500/5',
    tip: 'border-cyan-500/20 bg-cyan-500/5',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' as const }}
      className={className}
    >
      <Card variant="default" glow="cyan">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-xl">
              🦉
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Trade Review</h3>
              <p className="text-[10px] text-gray-500">
                {action.toUpperCase()} {quantity} {symbol} @ ${price.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Confidence rating */}
          <div className="text-right">
            <div className="flex gap-0.5 justify-end">
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className={cn(
                    'text-sm',
                    s <= stars ? 'text-amber-400' : 'text-gray-700',
                  )}
                >
                  ★
                </span>
              ))}
            </div>
            <p className={cn(
              'text-[10px] font-medium',
              stars >= 4 ? 'text-emerald-400' : stars >= 3 ? 'text-amber-400' : 'text-rose-400',
            )}>
              {label}
            </p>
          </div>
        </div>

        {/* Analysis items */}
        <div className="space-y-2">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.2, ease: 'easeOut' as const }}
              className={cn(
                'rounded-lg border px-3 py-2',
                typeStyles[item.type],
              )}
            >
              <div className="flex items-start gap-2">
                <span className="text-sm flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs font-medium text-gray-300">{item.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-[#1a1a2e]">
          <p className="text-[10px] text-gray-600 text-center">
            This analysis is educational only. Always do your own research before making investment decisions.
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
