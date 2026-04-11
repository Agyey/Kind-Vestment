import { describe, it, expect } from 'vitest';
import { runMonteCarlo, type MonteCarloParams } from '../monte-carlo';

const BASE_PARAMS: MonteCarloParams = {
  initialValue: 10_000,
  annualReturn: 0.10,
  annualVolatility: 0.20,
  years: 1,
  simulations: 500,
};

describe('runMonteCarlo', () => {
  it('returns correct number of months', () => {
    const result = runMonteCarlo(BASE_PARAMS);
    expect(result.months.length).toBe(13); // 0..12 for 1 year
    expect(result.months[0]).toBe(0);
    expect(result.months[12]).toBe(12);
  });

  it('returns all percentile bands', () => {
    const result = runMonteCarlo(BASE_PARAMS);
    expect(Object.keys(result.percentiles)).toEqual(['5', '25', '50', '75', '95']);
    for (const key of ['5', '25', '50', '75', '95']) {
      expect(result.percentiles[key].length).toBe(13);
    }
  });

  it('starts all percentiles at initial value', () => {
    const result = runMonteCarlo(BASE_PARAMS);
    for (const key of ['5', '25', '50', '75', '95']) {
      expect(result.percentiles[key][0]).toBe(10_000);
    }
  });

  it('returns reasonable median final value', () => {
    const result = runMonteCarlo({
      ...BASE_PARAMS,
      simulations: 1000,
    });
    // With 10% annual return over 1 year, median should be roughly 10,000-12,000
    expect(result.medianFinal).toBeGreaterThan(8_000);
    expect(result.medianFinal).toBeLessThan(15_000);
  });

  it('preserves ordering: 5th < 25th < 50th < 75th < 95th percentile at end', () => {
    const result = runMonteCarlo({ ...BASE_PARAMS, simulations: 1000 });
    const lastIdx = result.months.length - 1;
    expect(result.percentiles['5'][lastIdx]).toBeLessThanOrEqual(result.percentiles['25'][lastIdx]);
    expect(result.percentiles['25'][lastIdx]).toBeLessThanOrEqual(result.percentiles['50'][lastIdx]);
    expect(result.percentiles['50'][lastIdx]).toBeLessThanOrEqual(result.percentiles['75'][lastIdx]);
    expect(result.percentiles['75'][lastIdx]).toBeLessThanOrEqual(result.percentiles['95'][lastIdx]);
  });

  it('returns final values sorted ascending', () => {
    const result = runMonteCarlo(BASE_PARAMS);
    for (let i = 1; i < result.finalValues.length; i++) {
      expect(result.finalValues[i]).toBeGreaterThanOrEqual(result.finalValues[i - 1]);
    }
  });

  it('calculates probability of target', () => {
    const result = runMonteCarlo({
      ...BASE_PARAMS,
      targetValue: 10_000, // Starting value — most sims should reach it
      simulations: 1000,
    });
    expect(result.probabilityOfTarget).not.toBeNull();
    expect(result.probabilityOfTarget!).toBeGreaterThan(0.3);
  });

  it('returns null probability when no target specified', () => {
    const result = runMonteCarlo(BASE_PARAMS);
    expect(result.probabilityOfTarget).toBeNull();
  });

  it('includes valid statistics', () => {
    const result = runMonteCarlo({ ...BASE_PARAMS, simulations: 500 });
    expect(result.stats.mean).toBeGreaterThan(0);
    expect(result.stats.min).toBeGreaterThan(0);
    expect(result.stats.max).toBeGreaterThan(result.stats.min);
    expect(result.stats.stdDev).toBeGreaterThan(0);
  });

  it('handles multi-year simulations', () => {
    const result = runMonteCarlo({
      ...BASE_PARAMS,
      years: 3,
    });
    expect(result.months.length).toBe(37); // 0..36
  });
});
