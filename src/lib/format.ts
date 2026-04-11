export function formatCurrency(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1_000_000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Format share quantities: whole shares as integers, fractional with decimals.
 * e.g. 10 -> "10", 0.25 -> "0.25", 10.5 -> "10.5"
 */
export function formatShares(quantity: number): string {
  if (Number.isInteger(quantity)) return quantity.toString();
  // Up to 6 decimal places, strip trailing zeros
  return parseFloat(quantity.toFixed(6)).toString();
}

/**
 * Compact share format for tight spaces.
 * e.g. 10 -> "10", 0.25 -> "0.25", 10.123456 -> "10.12"
 */
export function formatSharesCompact(quantity: number): string {
  if (Number.isInteger(quantity)) return quantity.toString();
  return parseFloat(quantity.toFixed(2)).toString();
}
