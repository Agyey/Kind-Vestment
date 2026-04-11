export interface ForexPair {
  symbol: string;
  displayName: string;
  base: string;
  quote: string;
  pipValue: number;
  typicalSpread: number;
}

export const FOREX_PAIRS: ForexPair[] = [
  { symbol: 'EURUSD=X', displayName: 'EUR/USD', base: 'EUR', quote: 'USD', pipValue: 0.0001, typicalSpread: 0.00012 },
  { symbol: 'GBPUSD=X', displayName: 'GBP/USD', base: 'GBP', quote: 'USD', pipValue: 0.0001, typicalSpread: 0.00015 },
  { symbol: 'USDJPY=X', displayName: 'USD/JPY', base: 'USD', quote: 'JPY', pipValue: 0.01, typicalSpread: 0.015 },
  { symbol: 'USDCHF=X', displayName: 'USD/CHF', base: 'USD', quote: 'CHF', pipValue: 0.0001, typicalSpread: 0.00018 },
  { symbol: 'AUDUSD=X', displayName: 'AUD/USD', base: 'AUD', quote: 'USD', pipValue: 0.0001, typicalSpread: 0.00014 },
  { symbol: 'USDCAD=X', displayName: 'USD/CAD', base: 'USD', quote: 'CAD', pipValue: 0.0001, typicalSpread: 0.00018 },
  { symbol: 'NZDUSD=X', displayName: 'NZD/USD', base: 'NZD', quote: 'USD', pipValue: 0.0001, typicalSpread: 0.00020 },
  { symbol: 'EURGBP=X', displayName: 'EUR/GBP', base: 'EUR', quote: 'GBP', pipValue: 0.0001, typicalSpread: 0.00015 },
  { symbol: 'EURJPY=X', displayName: 'EUR/JPY', base: 'EUR', quote: 'JPY', pipValue: 0.01, typicalSpread: 0.020 },
  { symbol: 'GBPJPY=X', displayName: 'GBP/JPY', base: 'GBP', quote: 'JPY', pipValue: 0.01, typicalSpread: 0.025 },
];

const FOREX_SYMBOLS = new Set(FOREX_PAIRS.map((p) => p.symbol));

export function isForexPair(symbol: string): boolean {
  return FOREX_SYMBOLS.has(symbol);
}
