import type { OHLCVBar } from '@/types';
import type { Indicator, IndicatorResult } from './index';
import { calculateEMA } from './ema';

export interface MACDResult extends IndicatorResult {
  macdLine: { time: string; value: number }[];
  signalLine: { time: string; value: number }[];
  histogram: { time: string; value: number }[];
}

export const macd: Indicator = {
  name: 'MACD',
  shortName: 'MACD',
  calculate(data: OHLCVBar[], params: Record<string, number> = {}): MACDResult {
    const fastPeriod = params.fast ?? 12;
    const slowPeriod = params.slow ?? 26;
    const signalPeriod = params.signal ?? 9;

    const closes = data.map((d) => d.close);
    const fastEMA = calculateEMA(closes, fastPeriod);
    const slowEMA = calculateEMA(closes, slowPeriod);

    // Align: fastEMA starts at index (fastPeriod-1), slowEMA at (slowPeriod-1)
    // MACD line starts when both are available = slowPeriod-1
    const macdValues: number[] = [];
    const macdLine: { time: string; value: number }[] = [];
    const offset = slowPeriod - fastPeriod; // how many more entries fast has vs slow

    for (let i = 0; i < slowEMA.length; i++) {
      const macdVal = fastEMA[i + offset] - slowEMA[i];
      macdValues.push(macdVal);
      macdLine.push({ time: data[i + slowPeriod - 1].date, value: macdVal });
    }

    // Signal line = EMA(signalPeriod) of MACD values
    const signalEMA = calculateEMA(macdValues, signalPeriod);
    const signalLine: { time: string; value: number }[] = [];
    const histogram: { time: string; value: number }[] = [];

    for (let i = 0; i < signalEMA.length; i++) {
      const dataIdx = i + slowPeriod - 1 + signalPeriod - 1;
      if (dataIdx >= data.length) break;
      const macdIdx = i + signalPeriod - 1;
      signalLine.push({ time: data[dataIdx].date, value: signalEMA[i] });
      histogram.push({ time: data[dataIdx].date, value: macdValues[macdIdx] - signalEMA[i] });
    }

    return {
      values: macdLine,
      overlayOnPrice: false,
      color: '#3b82f6',
      macdLine,
      signalLine,
      histogram,
    };
  },
};
