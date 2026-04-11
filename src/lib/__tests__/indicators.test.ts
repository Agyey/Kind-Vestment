import { describe, it, expect } from 'vitest';
import { sma } from '../indicators/sma';
import { ema, calculateEMA } from '../indicators/ema';
import { rsi } from '../indicators/rsi';
import type { OHLCVBar } from '@/types';

function makeBar(close: number, date: string): OHLCVBar {
  return { date, open: close, high: close + 1, low: close - 1, close, volume: 1000 };
}

// Known data: prices 1 through 10
const PRICES_1_TO_10 = Array.from({ length: 10 }, (_, i) => makeBar(i + 1, `2024-01-${String(i + 1).padStart(2, '0')}`));

// More realistic data for RSI
const RSI_DATA = [
  44, 44.34, 44.09, 43.61, 44.33, 44.83, 45.10, 45.42, 45.84,
  46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.00, 46.03, 46.41,
  46.22, 45.64,
].map((close, i) => makeBar(close, `2024-01-${String(i + 1).padStart(2, '0')}`));

describe('SMA (Simple Moving Average)', () => {
  it('calculates correct SMA with period 3', () => {
    const result = sma.calculate(PRICES_1_TO_10, { period: 3 });
    // SMA(3) at index 2 = (1+2+3)/3 = 2
    expect(result.values[0].value).toBeCloseTo(2, 5);
    // SMA(3) at index 3 = (2+3+4)/3 = 3
    expect(result.values[1].value).toBeCloseTo(3, 5);
  });

  it('returns correct number of values', () => {
    const result = sma.calculate(PRICES_1_TO_10, { period: 3 });
    // With 10 data points and period 3: 10 - 3 + 1 = 8 values
    expect(result.values.length).toBe(8);
  });

  it('uses default period 20 when not specified', () => {
    // With only 10 points and default period 20, no values produced
    const result = sma.calculate(PRICES_1_TO_10, {});
    expect(result.values.length).toBe(0);
  });

  it('overlays on price', () => {
    const result = sma.calculate(PRICES_1_TO_10, { period: 3 });
    expect(result.overlayOnPrice).toBe(true);
  });

  it('last SMA(5) on 1..10 = (6+7+8+9+10)/5 = 8', () => {
    const result = sma.calculate(PRICES_1_TO_10, { period: 5 });
    const last = result.values[result.values.length - 1];
    expect(last.value).toBeCloseTo(8, 5);
  });
});

describe('EMA (Exponential Moving Average)', () => {
  it('first EMA value equals SMA seed', () => {
    const result = ema.calculate(PRICES_1_TO_10, { period: 3 });
    // Seed SMA(3) = (1+2+3)/3 = 2
    expect(result.values[0].value).toBeCloseTo(2, 5);
  });

  it('returns correct number of values', () => {
    const result = ema.calculate(PRICES_1_TO_10, { period: 3 });
    // period-1 + rest = 10 - 3 + 1 = 8
    expect(result.values.length).toBe(8);
  });

  it('returns empty for insufficient data', () => {
    const result = ema.calculate(PRICES_1_TO_10.slice(0, 2), { period: 5 });
    expect(result.values.length).toBe(0);
  });
});

describe('calculateEMA (raw)', () => {
  it('calculates EMA on raw number array', () => {
    const closes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const result = calculateEMA(closes, 3);
    // First value = SMA(3) = 2
    expect(result[0]).toBeCloseTo(2, 5);
    expect(result.length).toBe(8);
  });

  it('returns empty for insufficient data', () => {
    expect(calculateEMA([1, 2], 5)).toEqual([]);
  });
});

describe('RSI (Relative Strength Index)', () => {
  it('returns values between 0 and 100', () => {
    const result = rsi.calculate(RSI_DATA, { period: 14 });
    for (const { value } of result.values) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  });

  it('returns values for sufficient data', () => {
    const result = rsi.calculate(RSI_DATA, { period: 14 });
    // 20 data points, period 14: need period+1 = 15 prices for first RSI value
    // Then smoothed from there: 20 - 14 = 6 values expected (index 14..19)
    expect(result.values.length).toBeGreaterThan(0);
  });

  it('returns empty for insufficient data', () => {
    const short = RSI_DATA.slice(0, 5);
    const result = rsi.calculate(short, { period: 14 });
    expect(result.values.length).toBe(0);
  });

  it('does not overlay on price', () => {
    const result = rsi.calculate(RSI_DATA, { period: 14 });
    expect(result.overlayOnPrice).toBe(false);
  });

  it('returns 100 for purely ascending data', () => {
    const ascending = Array.from({ length: 20 }, (_, i) => makeBar(100 + i, `2024-01-${String(i + 1).padStart(2, '0')}`));
    const result = rsi.calculate(ascending, { period: 14 });
    // All gains, no losses => RSI = 100
    expect(result.values[0].value).toBe(100);
  });
});
