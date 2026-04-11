import type { OHLCVBar } from '@/types';
import type { Indicator, IndicatorResult } from './index';

export interface BollingerResult extends IndicatorResult {
  upper: { time: string; value: number }[];
  middle: { time: string; value: number }[];
  lower: { time: string; value: number }[];
}

export const bollinger: Indicator = {
  name: 'Bollinger Bands',
  shortName: 'BB',
  calculate(data: OHLCVBar[], params: Record<string, number> = {}): BollingerResult {
    const period = params.period ?? 20;
    const stdDevMult = params.stdDev ?? 2;

    const upper: { time: string; value: number }[] = [];
    const middle: { time: string; value: number }[] = [];
    const lower: { time: string; value: number }[] = [];

    for (let i = period - 1; i < data.length; i++) {
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) {
        sum += data[j].close;
      }
      const sma = sum / period;

      let variance = 0;
      for (let j = i - period + 1; j <= i; j++) {
        variance += (data[j].close - sma) ** 2;
      }
      const stdDev = Math.sqrt(variance / period);

      const time = data[i].date;
      middle.push({ time, value: sma });
      upper.push({ time, value: sma + stdDevMult * stdDev });
      lower.push({ time, value: sma - stdDevMult * stdDev });
    }

    return {
      values: middle,
      overlayOnPrice: true,
      color: '#a855f7',
      upper,
      middle,
      lower,
    };
  },
};
