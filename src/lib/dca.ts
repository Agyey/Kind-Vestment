import type { OHLCVBar } from '@/types';

export type DCAFrequency = 'daily' | 'weekly' | 'monthly';

export interface DCAConfig {
  symbol: string;
  dollarAmount: number;
  frequency: DCAFrequency;
  startDate: string;
  enabled: boolean;
}

export interface DCAResult {
  date: string;
  price: number;
  shares: number;
  totalShares: number;
  totalInvested: number;
  averageCost: number;
  currentValue: number;
}

function shouldExecute(date: string, prevDate: string | null, frequency: DCAFrequency): boolean {
  if (!prevDate) return true; // first bar always executes

  const d = new Date(date);
  const prev = new Date(prevDate);

  switch (frequency) {
    case 'daily':
      return true;
    case 'weekly':
      // Execute on Mondays, or first trading day after Monday
      return d.getDay() === 1 || (prev.getDay() > d.getDay() && d.getDay() <= 1);
    case 'monthly':
      return d.getMonth() !== prev.getMonth();
  }
}

/**
 * Simulate a DCA strategy over historical price data.
 */
export function calculateDCASchedule(
  config: DCAConfig,
  priceHistory: OHLCVBar[],
): DCAResult[] {
  const results: DCAResult[] = [];
  let totalShares = 0;
  let totalInvested = 0;
  let prevDate: string | null = null;

  const startIdx = priceHistory.findIndex((bar) => bar.date >= config.startDate);
  if (startIdx === -1) return results;

  for (let i = startIdx; i < priceHistory.length; i++) {
    const bar = priceHistory[i];

    if (shouldExecute(bar.date, prevDate, config.frequency)) {
      const price = bar.close;
      const shares = config.dollarAmount / price;
      totalShares += shares;
      totalInvested += config.dollarAmount;
      const averageCost = totalInvested / totalShares;
      const currentValue = totalShares * price;

      results.push({
        date: bar.date,
        price,
        shares,
        totalShares,
        totalInvested,
        averageCost,
        currentValue,
      });
    }

    prevDate = bar.date;
  }

  return results;
}

/**
 * Get the next DCA execution date from a given date.
 */
export function getNextExecutionDate(from: Date, frequency: DCAFrequency): Date {
  const next = new Date(from);

  switch (frequency) {
    case 'daily':
      next.setDate(next.getDate() + 1);
      break;
    case 'weekly':
      next.setDate(next.getDate() + (7 - next.getDay() + 1) % 7 || 7);
      break;
    case 'monthly':
      next.setMonth(next.getMonth() + 1);
      next.setDate(1);
      break;
  }

  return next;
}
