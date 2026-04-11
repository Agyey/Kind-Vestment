'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { MARGIN_TIERS, type MarginTier, calculateMarginCall } from '@/lib/margin';
import { formatCurrency } from '@/lib/format';

const TIER_DESCRIPTIONS: Record<MarginTier, { label: string; risk: string; color: string }> = {
  conservative: {
    label: 'Conservative',
    risk: '2x leverage, 50% maintenance. Lower risk, lower reward.',
    color: 'text-green-400',
  },
  moderate: {
    label: 'Moderate',
    risk: '4x leverage, 35% maintenance. Balanced risk/reward.',
    color: 'text-yellow-400',
  },
  aggressive: {
    label: 'Aggressive',
    risk: '10x leverage, 25% maintenance. High risk, high reward.',
    color: 'text-red-400',
  },
};

export default function MarginPanel() {
  const session = usePortfolioStore((s) => s.session);
  const enableMargin = usePortfolioStore((s) => s.enableMargin);
  const disableMargin = usePortfolioStore((s) => s.disableMargin);

  const [selectedTier, setSelectedTier] = useState<MarginTier>('conservative');

  if (!session) return null;

  const {
    marginEnabled,
    marginBalance,
    buyingPower,
    marginUsed,
    maintenanceMargin,
    leverageRatio,
    cash,
    totalValue,
  } = session.portfolio;

  // Determine current tier from leverage ratio
  const currentTier: MarginTier | null = marginEnabled
    ? (Object.entries(MARGIN_TIERS) as [MarginTier, (typeof MARGIN_TIERS)[MarginTier]][]).find(
        ([, t]) => t.leverage === leverageRatio,
      )?.[0] ?? null
    : null;

  const currentTierConfig = currentTier ? MARGIN_TIERS[currentTier] : null;

  // Margin usage percentage (0 to 1)
  const maxMargin = marginEnabled ? cash * leverageRatio - cash : 0;
  const usagePercent = maxMargin > 0 ? Math.min(marginUsed / maxMargin, 1) : 0;

  // Margin call proximity
  const isNearMarginCall =
    marginEnabled &&
    currentTier &&
    marginBalance > 0 &&
    calculateMarginCall(totalValue, marginBalance, currentTier);

  const equityPercent =
    marginBalance > 0 && totalValue > 0
      ? ((totalValue - marginBalance) / totalValue) * 100
      : 100;

  // Color for usage meter
  function getUsageColor(pct: number): string {
    if (pct < 0.5) return 'bg-green-500';
    if (pct < 0.75) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  const interestRate = currentTierConfig
    ? (currentTierConfig.interestRate * 100).toFixed(1)
    : '0.0';

  return (
    <div className="rounded-lg border border-cyan-900/50 bg-gray-900/80 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">
          Margin Trading
        </h3>
        <button
          onClick={() => {
            if (marginEnabled) {
              disableMargin();
            } else {
              enableMargin(selectedTier);
            }
          }}
          className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
            marginEnabled
              ? 'bg-red-600/30 text-red-400 hover:bg-red-600/50 border border-red-600/50'
              : 'bg-cyan-600/30 text-cyan-400 hover:bg-cyan-600/50 border border-cyan-600/50'
          }`}
        >
          {marginEnabled ? 'Disable Margin' : 'Enable Margin'}
        </button>
      </div>

      {/* Tier selector */}
      {!marginEnabled && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400">Select margin tier before enabling:</p>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(MARGIN_TIERS) as MarginTier[]).map((tier) => {
              const desc = TIER_DESCRIPTIONS[tier];
              const isSelected = selectedTier === tier;
              return (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`p-2 rounded text-xs border transition-colors ${
                    isSelected
                      ? 'border-cyan-500 bg-cyan-900/30'
                      : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                  }`}
                >
                  <div className={`font-semibold ${desc.color}`}>{desc.label}</div>
                  <div className="text-gray-500 mt-1">{MARGIN_TIERS[tier].leverage}x</div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-gray-500">{TIER_DESCRIPTIONS[selectedTier].risk}</p>
        </div>
      )}

      {/* Active margin details */}
      {marginEnabled && (
        <>
          {/* Margin call warning */}
          {isNearMarginCall && (
            <div className="bg-red-900/40 border border-red-600/60 rounded p-3 text-xs text-red-300 font-medium animate-pulse">
              MARGIN CALL WARNING -- Equity below maintenance level. Positions may be
              force-liquidated.
            </div>
          )}

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-gray-500">Tier</span>
              <div className={`font-medium ${currentTier ? TIER_DESCRIPTIONS[currentTier].color : 'text-gray-400'}`}>
                {currentTier ? TIER_DESCRIPTIONS[currentTier].label : '--'}
              </div>
            </div>
            <div>
              <span className="text-gray-500">Leverage</span>
              <div className="font-medium text-white">{leverageRatio}x</div>
            </div>
            <div>
              <span className="text-gray-500">Buying Power</span>
              <div className="font-medium text-cyan-400">{formatCurrency(buyingPower)}</div>
            </div>
            <div>
              <span className="text-gray-500">Margin Used</span>
              <div className="font-medium text-orange-400">{formatCurrency(marginUsed)}</div>
            </div>
            <div>
              <span className="text-gray-500">Margin Available</span>
              <div className="font-medium text-green-400">
                {formatCurrency(Math.max(0, maxMargin - marginUsed))}
              </div>
            </div>
            <div>
              <span className="text-gray-500">Interest Rate</span>
              <div className="font-medium text-gray-300">{interestRate}% / yr</div>
            </div>
            <div>
              <span className="text-gray-500">Equity %</span>
              <div
                className={`font-medium ${
                  equityPercent < 35 ? 'text-red-400' : equityPercent < 50 ? 'text-yellow-400' : 'text-green-400'
                }`}
              >
                {equityPercent.toFixed(1)}%
              </div>
            </div>
            <div>
              <span className="text-gray-500">Maintenance Req</span>
              <div className="font-medium text-gray-300">{formatCurrency(maintenanceMargin)}</div>
            </div>
          </div>

          {/* Usage meter */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>Margin Usage</span>
              <span>{(usagePercent * 100).toFixed(0)}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getUsageColor(usagePercent)}`}
                style={{ width: `${usagePercent * 100}%` }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
