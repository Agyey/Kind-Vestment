// Cluster 5: Static fallback quotes for top-50 symbols
// Used when Yahoo Finance is unavailable (circuit breaker open)
// Prices are approximate and serve as last-resort defaults

export const FALLBACK_QUOTES: Record<
  string,
  { price: number; change: number; changePercent: number; name: string }
> = {
  AAPL: { price: 195.0, change: 0, changePercent: 0, name: 'Apple Inc.' },
  MSFT: { price: 420.0, change: 0, changePercent: 0, name: 'Microsoft Corporation' },
  GOOGL: { price: 165.0, change: 0, changePercent: 0, name: 'Alphabet Inc.' },
  AMZN: { price: 185.0, change: 0, changePercent: 0, name: 'Amazon.com Inc.' },
  NVDA: { price: 130.0, change: 0, changePercent: 0, name: 'NVIDIA Corporation' },
  TSLA: { price: 245.0, change: 0, changePercent: 0, name: 'Tesla Inc.' },
  META: { price: 500.0, change: 0, changePercent: 0, name: 'Meta Platforms Inc.' },
  'BRK-B': { price: 415.0, change: 0, changePercent: 0, name: 'Berkshire Hathaway Inc.' },
  JPM: { price: 200.0, change: 0, changePercent: 0, name: 'JPMorgan Chase & Co.' },
  V: { price: 280.0, change: 0, changePercent: 0, name: 'Visa Inc.' },
  JNJ: { price: 155.0, change: 0, changePercent: 0, name: 'Johnson & Johnson' },
  PG: { price: 165.0, change: 0, changePercent: 0, name: 'Procter & Gamble Co.' },
  UNH: { price: 530.0, change: 0, changePercent: 0, name: 'UnitedHealth Group Inc.' },
  HD: { price: 370.0, change: 0, changePercent: 0, name: 'The Home Depot Inc.' },
  MA: { price: 460.0, change: 0, changePercent: 0, name: 'Mastercard Inc.' },
  DIS: { price: 110.0, change: 0, changePercent: 0, name: 'The Walt Disney Company' },
  NFLX: { price: 630.0, change: 0, changePercent: 0, name: 'Netflix Inc.' },
  PYPL: { price: 65.0, change: 0, changePercent: 0, name: 'PayPal Holdings Inc.' },
  INTC: { price: 30.0, change: 0, changePercent: 0, name: 'Intel Corporation' },
  AMD: { price: 165.0, change: 0, changePercent: 0, name: 'Advanced Micro Devices Inc.' },
  CRM: { price: 270.0, change: 0, changePercent: 0, name: 'Salesforce Inc.' },
  CSCO: { price: 50.0, change: 0, changePercent: 0, name: 'Cisco Systems Inc.' },
  PEP: { price: 170.0, change: 0, changePercent: 0, name: 'PepsiCo Inc.' },
  KO: { price: 60.0, change: 0, changePercent: 0, name: 'The Coca-Cola Company' },
  ABT: { price: 110.0, change: 0, changePercent: 0, name: 'Abbott Laboratories' },
  MRK: { price: 125.0, change: 0, changePercent: 0, name: 'Merck & Co. Inc.' },
  TMO: { price: 570.0, change: 0, changePercent: 0, name: 'Thermo Fisher Scientific Inc.' },
  ABBV: { price: 175.0, change: 0, changePercent: 0, name: 'AbbVie Inc.' },
  AVGO: { price: 170.0, change: 0, changePercent: 0, name: 'Broadcom Inc.' },
  LLY: { price: 790.0, change: 0, changePercent: 0, name: 'Eli Lilly and Company' },

  // ETFs
  SPY: { price: 505.0, change: 0, changePercent: 0, name: 'SPDR S&P 500 ETF Trust' },
  QQQ: { price: 435.0, change: 0, changePercent: 0, name: 'Invesco QQQ Trust' },
  VTI: { price: 255.0, change: 0, changePercent: 0, name: 'Vanguard Total Stock Market ETF' },
  TLT: { price: 95.0, change: 0, changePercent: 0, name: 'iShares 20+ Year Treasury Bond ETF' },
  GLD: { price: 195.0, change: 0, changePercent: 0, name: 'SPDR Gold Shares' },
  BND: { price: 72.0, change: 0, changePercent: 0, name: 'Vanguard Total Bond Market ETF' },
  AGG: { price: 100.0, change: 0, changePercent: 0, name: 'iShares Core U.S. Aggregate Bond ETF' },
  XLF: { price: 42.0, change: 0, changePercent: 0, name: 'Financial Select Sector SPDR Fund' },
  XLK: { price: 205.0, change: 0, changePercent: 0, name: 'Technology Select Sector SPDR Fund' },
  XLE: { price: 85.0, change: 0, changePercent: 0, name: 'Energy Select Sector SPDR Fund' },
  EEM: { price: 42.0, change: 0, changePercent: 0, name: 'iShares MSCI Emerging Markets ETF' },
  FXI: { price: 28.0, change: 0, changePercent: 0, name: 'iShares China Large-Cap ETF' },

  // Crypto
  'BTC-USD': { price: 68000.0, change: 0, changePercent: 0, name: 'Bitcoin USD' },
  'ETH-USD': { price: 3500.0, change: 0, changePercent: 0, name: 'Ethereum USD' },
  'SOL-USD': { price: 175.0, change: 0, changePercent: 0, name: 'Solana USD' },

  // Commodities & Indices
  'GC=F': { price: 2350.0, change: 0, changePercent: 0, name: 'Gold Futures' },
  'CL=F': { price: 78.0, change: 0, changePercent: 0, name: 'Crude Oil Futures' },
  'SI=F': { price: 28.0, change: 0, changePercent: 0, name: 'Silver Futures' },
  'DX-Y.NYB': { price: 104.0, change: 0, changePercent: 0, name: 'US Dollar Index' },
  '^VIX': { price: 15.0, change: 0, changePercent: 0, name: 'CBOE Volatility Index' },
};
