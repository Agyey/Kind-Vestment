import type { OHLCVBar } from '@/types';
import type { Indicator, IndicatorResult } from './index';

export const ema: Indicator = {
  name: 'Exponential Moving Average',
  shortName: 'EMA',
  calculate(data: OHLCVBar[], params: Record<string, number> = {}): IndicatorResult {
    const period = params.period ?? 20;
    const values: { time: string; value: number }[] = [];
    const multiplier = 2 / (period + 1);

    if (data.length < period) return { values, overlayOnPrice: true, color: '#8b5cf6' };

    // Seed with SMA of first `period` bars
    let emaValue = 0;
    for (let i = 0; i < period; i++) {
      emaValue += data[i].close;
    }
    emaValue /= period;
    values.push({ time: data[period - 1].date, value: emaValue });

    for (let i = period; i < data.length; i++) {
      emaValue = (data[i].close - emaValue) * multiplier + emaValue;
      values.push({ time: data[i].date, value: emaValue });
    }

    return { values, overlayOnPrice: true, color: '#8b5cf6' };
  },
};

/**
 * Raw EMA calculation on an array of numbers.
 * Used internally by MACD and other compound indicators.
 */
export function calculateEMA(closes: number[], period: number): number[] {
  const result: number[] = [];
  if (closes.length < period) return result;

  const multiplier = 2 / (period + 1);

  let emaValue = 0;
  for (let i = 0; i < period; i++) {
    emaValue += closes[i];
  }
  emaValue /= period;
  result.push(emaValue);

  for (let i = period; i < closes.length; i++) {
    emaValue = (closes[i] - emaValue) * multiplier + emaValue;
    result.push(emaValue);
  }

  return result;
}
