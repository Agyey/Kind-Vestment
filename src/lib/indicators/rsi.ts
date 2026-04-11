import type { OHLCVBar } from '@/types';
import type { Indicator, IndicatorResult } from './index';

export const rsi: Indicator = {
  name: 'Relative Strength Index',
  shortName: 'RSI',
  calculate(data: OHLCVBar[], params: Record<string, number> = {}): IndicatorResult {
    const period = params.period ?? 14;
    const values: { time: string; value: number }[] = [];

    if (data.length < period + 1) return { values, overlayOnPrice: false, color: '#06b6d4' };

    // Calculate price changes
    const changes: number[] = [];
    for (let i = 1; i < data.length; i++) {
      changes.push(data[i].close - data[i - 1].close);
    }

    // First average gain/loss using simple average
    let avgGain = 0;
    let avgLoss = 0;
    for (let i = 0; i < period; i++) {
      if (changes[i] > 0) avgGain += changes[i];
      else avgLoss += Math.abs(changes[i]);
    }
    avgGain /= period;
    avgLoss /= period;

    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    const rsiValue = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);
    // changes[period-1] corresponds to data[period], so RSI aligns with data[period]
    values.push({ time: data[period].date, value: rsiValue });

    // Subsequent values use smoothed averages
    for (let i = period; i < changes.length; i++) {
      const gain = changes[i] > 0 ? changes[i] : 0;
      const loss = changes[i] < 0 ? Math.abs(changes[i]) : 0;

      avgGain = (avgGain * (period - 1) + gain) / period;
      avgLoss = (avgLoss * (period - 1) + loss) / period;

      const smoothRs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      const smoothRsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + smoothRs);
      values.push({ time: data[i + 1].date, value: smoothRsi });
    }

    return { values, overlayOnPrice: false, color: '#06b6d4' };
  },
};
