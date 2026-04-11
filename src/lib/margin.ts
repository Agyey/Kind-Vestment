export const MARGIN_TIERS = {
  'conservative': { leverage: 2, maintenancePercent: 0.5, interestRate: 0.05 },
  'moderate': { leverage: 4, maintenancePercent: 0.35, interestRate: 0.06 },
  'aggressive': { leverage: 10, maintenancePercent: 0.25, interestRate: 0.08 },
} as const;

export type MarginTier = keyof typeof MARGIN_TIERS;

export function calculateBuyingPower(cash: number, tier: MarginTier): number {
  return cash * MARGIN_TIERS[tier].leverage;
}

export function calculateMarginCall(
  portfolioValue: number,
  marginBalance: number,
  tier: MarginTier,
): boolean {
  // Margin call if equity drops below maintenance requirement
  const equity = portfolioValue - marginBalance;
  return equity < portfolioValue * MARGIN_TIERS[tier].maintenancePercent;
}

export function calculateDailyInterest(
  marginBalance: number,
  tier: MarginTier,
): number {
  return marginBalance * (MARGIN_TIERS[tier].interestRate / 365);
}
