import { describe, it, expect } from 'vitest';
import { formatCurrency, formatPercent, formatShares, formatNumber, formatCompactNumber, formatSharesCompact } from '../format';

describe('formatCurrency', () => {
  it('formats positive values with two decimal places', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('formats negative values', () => {
    expect(formatCurrency(-500)).toBe('-$500.00');
  });

  it('formats large values without compact notation by default', () => {
    expect(formatCurrency(1_500_000)).toBe('$1,500,000.00');
  });

  it('formats large values with compact notation when requested', () => {
    const result = formatCurrency(1_500_000, true);
    // Compact format: $1.5M
    expect(result).toMatch(/\$1\.5M/);
  });

  it('does not use compact notation for small values even when requested', () => {
    expect(formatCurrency(999, true)).toBe('$999.00');
  });
});

describe('formatPercent', () => {
  it('formats positive percent with plus sign', () => {
    expect(formatPercent(5.5)).toBe('+5.50%');
  });

  it('formats negative percent with minus sign', () => {
    expect(formatPercent(-3.2)).toBe('-3.20%');
  });

  it('formats zero percent with plus sign', () => {
    expect(formatPercent(0)).toBe('+0.00%');
  });

  it('formats large percentages', () => {
    expect(formatPercent(150.75)).toBe('+150.75%');
  });
});

describe('formatShares', () => {
  it('formats whole shares as integers', () => {
    expect(formatShares(10)).toBe('10');
  });

  it('formats fractional shares with decimals', () => {
    expect(formatShares(0.25)).toBe('0.25');
  });

  it('strips trailing zeros', () => {
    expect(formatShares(10.5)).toBe('10.5');
  });

  it('handles very small fractional shares', () => {
    expect(formatShares(0.000001)).toBe('0.000001');
  });

  it('formats zero', () => {
    expect(formatShares(0)).toBe('0');
  });
});

describe('formatNumber', () => {
  it('formats numbers with thousand separators', () => {
    expect(formatNumber(1234567)).toBe('1,234,567');
  });
});

describe('formatCompactNumber', () => {
  it('formats millions compactly', () => {
    expect(formatCompactNumber(1_500_000)).toMatch(/1\.5M/);
  });

  it('formats thousands compactly', () => {
    expect(formatCompactNumber(12_300)).toMatch(/12\.3K/);
  });
});

describe('formatSharesCompact', () => {
  it('formats whole shares as integers', () => {
    expect(formatSharesCompact(10)).toBe('10');
  });

  it('limits to 2 decimal places', () => {
    expect(formatSharesCompact(10.123456)).toBe('10.12');
  });
});
