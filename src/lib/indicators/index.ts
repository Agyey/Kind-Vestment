import type { OHLCVBar } from '@/types';
import { sma } from './sma';
import { ema } from './ema';
import { rsi } from './rsi';
import { macd } from './macd';
import { bollinger } from './bollinger';

export interface IndicatorResult {
  values: { time: string; value: number }[];
  overlayOnPrice: boolean;
  color: string;
}

export interface Indicator {
  name: string;
  shortName: string;
  calculate(data: OHLCVBar[], params: Record<string, number>): IndicatorResult;
}

export const AVAILABLE_INDICATORS: Record<string, Indicator> = {
  SMA: sma,
  EMA: ema,
  RSI: rsi,
  MACD: macd,
  'Bollinger Bands': bollinger,
};

export type { MACDResult } from './macd';
export type { BollingerResult } from './bollinger';
