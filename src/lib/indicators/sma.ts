import type { OHLCVBar } from '@/types';
import type { Indicator, IndicatorResult } from './index';

export const sma: Indicator = {
  name: 'Simple Moving Average',
  shortName: 'SMA',
  calculate(data: OHLCVBar[], params: Record<string, number> = {}): IndicatorResult {
    const period = params.period ?? 20;
    const values: { time: string; value: number }[] = [];

    for (let i = period - 1; i < data.length; i++) {
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) {
        sum += data[j].close;
      }
      values.push({ time: data[i].date, value: sum / period });
    }

    return { values, overlayOnPrice: true, color: '#f59e0b' };
  },
};
