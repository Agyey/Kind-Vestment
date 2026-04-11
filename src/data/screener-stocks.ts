export interface ScreenerStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  marketCap: number;
  pe: number | null;
  eps: number | null;
  dividendYield: number;
  beta: number;
  sector: string;
  industry: string;
}

export const SCREENER_STOCKS: ScreenerStock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 198.5, change: 1.2, marketCap: 3050e9, pe: 32.1, eps: 6.18, dividendYield: 0.5, beta: 1.28, sector: 'Technology', industry: 'Consumer Electronics' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.2, change: 0.8, marketCap: 3090e9, pe: 36.5, eps: 11.37, dividendYield: 0.7, beta: 0.89, sector: 'Technology', industry: 'Software' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 155.8, change: -0.3, marketCap: 1920e9, pe: 26.4, eps: 5.9, dividendYield: 0, beta: 1.06, sector: 'Communication Services', industry: 'Internet' },
  { symbol: 'AMZN', name: 'Amazon.com', price: 185.6, change: 1.5, marketCap: 1930e9, pe: 62.3, eps: 2.98, dividendYield: 0, beta: 1.16, sector: 'Consumer Discretionary', industry: 'E-Commerce' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.3, change: 3.2, marketCap: 2150e9, pe: 65.8, eps: 13.3, dividendYield: 0.02, beta: 1.65, sector: 'Technology', industry: 'Semiconductors' },
  { symbol: 'META', name: 'Meta Platforms', price: 505.4, change: -0.5, marketCap: 1290e9, pe: 28.7, eps: 17.61, dividendYield: 0.3, beta: 1.23, sector: 'Communication Services', industry: 'Social Media' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.1, change: -2.1, marketCap: 778e9, pe: 62.5, eps: 3.92, dividendYield: 0, beta: 2.04, sector: 'Consumer Discretionary', industry: 'Auto Manufacturers' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 408.5, change: 0.4, marketCap: 882e9, pe: 8.9, eps: 45.9, dividendYield: 0, beta: 0.56, sector: 'Financials', industry: 'Insurance' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 157.8, change: 0.2, marketCap: 380e9, pe: 15.2, eps: 10.38, dividendYield: 2.9, beta: 0.55, sector: 'Healthcare', industry: 'Pharmaceuticals' },
  { symbol: 'V', name: 'Visa Inc.', price: 275.3, change: 0.9, marketCap: 564e9, pe: 30.2, eps: 9.12, dividendYield: 0.7, beta: 0.96, sector: 'Financials', industry: 'Credit Services' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 195.6, change: 1.1, marketCap: 562e9, pe: 11.8, eps: 16.58, dividendYield: 2.3, beta: 1.09, sector: 'Financials', industry: 'Banks' },
  { symbol: 'WMT', name: 'Walmart Inc.', price: 165.2, change: 0.3, marketCap: 445e9, pe: 28.5, eps: 5.8, dividendYield: 1.3, beta: 0.52, sector: 'Consumer Staples', industry: 'Retail' },
  { symbol: 'PG', name: 'Procter & Gamble', price: 158.4, change: -0.1, marketCap: 373e9, pe: 25.8, eps: 6.14, dividendYield: 2.4, beta: 0.43, sector: 'Consumer Staples', industry: 'Household Products' },
  { symbol: 'XOM', name: 'Exxon Mobil', price: 105.6, change: -0.8, marketCap: 432e9, pe: 12.1, eps: 8.73, dividendYield: 3.5, beta: 0.82, sector: 'Energy', industry: 'Oil & Gas' },
  { symbol: 'UNH', name: 'UnitedHealth Group', price: 525.3, change: 0.6, marketCap: 489e9, pe: 22.4, eps: 23.45, dividendYield: 1.3, beta: 0.72, sector: 'Healthcare', industry: 'Health Plans' },
  { symbol: 'HD', name: 'Home Depot', price: 345.2, change: -0.4, marketCap: 343e9, pe: 23.1, eps: 14.94, dividendYield: 2.5, beta: 1.04, sector: 'Consumer Discretionary', industry: 'Home Improvement' },
  { symbol: 'MA', name: 'Mastercard Inc.', price: 455.6, change: 0.7, marketCap: 428e9, pe: 35.2, eps: 12.94, dividendYield: 0.5, beta: 1.07, sector: 'Financials', industry: 'Credit Services' },
  { symbol: 'DIS', name: 'Walt Disney Co.', price: 112.3, change: 1.8, marketCap: 205e9, pe: 72.5, eps: 1.55, dividendYield: 0, beta: 1.38, sector: 'Communication Services', industry: 'Entertainment' },
  { symbol: 'COST', name: 'Costco Wholesale', price: 712.5, change: 0.5, marketCap: 316e9, pe: 48.2, eps: 14.78, dividendYield: 0.6, beta: 0.77, sector: 'Consumer Staples', industry: 'Retail' },
  { symbol: 'PFE', name: 'Pfizer Inc.', price: 28.5, change: -1.2, marketCap: 161e9, pe: 19.8, eps: 1.44, dividendYield: 5.6, beta: 0.65, sector: 'Healthcare', industry: 'Pharmaceuticals' },
  { symbol: 'KO', name: 'Coca-Cola Co.', price: 60.2, change: 0.1, marketCap: 260e9, pe: 24.6, eps: 2.45, dividendYield: 3.0, beta: 0.58, sector: 'Consumer Staples', industry: 'Beverages' },
  { symbol: 'PEP', name: 'PepsiCo Inc.', price: 172.3, change: -0.2, marketCap: 237e9, pe: 25.1, eps: 6.87, dividendYield: 2.7, beta: 0.62, sector: 'Consumer Staples', industry: 'Beverages' },
  { symbol: 'ABBV', name: 'AbbVie Inc.', price: 165.4, change: 0.9, marketCap: 292e9, pe: 14.2, eps: 11.65, dividendYield: 3.6, beta: 0.65, sector: 'Healthcare', industry: 'Pharmaceuticals' },
  { symbol: 'CRM', name: 'Salesforce Inc.', price: 265.8, change: 1.4, marketCap: 258e9, pe: 52.1, eps: 5.1, dividendYield: 0, beta: 1.15, sector: 'Technology', industry: 'Software' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 612.5, change: 2.3, marketCap: 265e9, pe: 48.5, eps: 12.63, dividendYield: 0, beta: 1.37, sector: 'Communication Services', industry: 'Streaming' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 155.2, change: -1.5, marketCap: 250e9, pe: 42.8, eps: 3.63, dividendYield: 0, beta: 1.72, sector: 'Technology', industry: 'Semiconductors' },
  { symbol: 'INTC', name: 'Intel Corp.', price: 42.3, change: -0.8, marketCap: 178e9, pe: null, eps: -0.45, dividendYield: 1.2, beta: 0.98, sector: 'Technology', industry: 'Semiconductors' },
  { symbol: 'BA', name: 'Boeing Co.', price: 215.6, change: 1.3, marketCap: 131e9, pe: null, eps: -3.67, dividendYield: 0, beta: 1.52, sector: 'Industrials', industry: 'Aerospace' },
  { symbol: 'GS', name: 'Goldman Sachs', price: 445.2, change: 0.8, marketCap: 148e9, pe: 15.8, eps: 28.18, dividendYield: 2.2, beta: 1.35, sector: 'Financials', industry: 'Investment Banking' },
  { symbol: 'CAT', name: 'Caterpillar Inc.', price: 295.4, change: 0.6, marketCap: 148e9, pe: 16.2, eps: 18.24, dividendYield: 1.7, beta: 1.03, sector: 'Industrials', industry: 'Machinery' },
  { symbol: 'NEE', name: 'NextEra Energy', price: 72.5, change: 0.2, marketCap: 148e9, pe: 21.5, eps: 3.37, dividendYield: 2.6, beta: 0.5, sector: 'Utilities', industry: 'Electric Utilities' },
  { symbol: 'LMT', name: 'Lockheed Martin', price: 465.8, change: 0.4, marketCap: 112e9, pe: 16.8, eps: 27.73, dividendYield: 2.6, beta: 0.44, sector: 'Industrials', industry: 'Defense' },
  { symbol: 'SLB', name: 'Schlumberger', price: 52.3, change: -0.6, marketCap: 74e9, pe: 15.2, eps: 3.44, dividendYield: 1.9, beta: 1.32, sector: 'Energy', industry: 'Oil Services' },
  { symbol: 'T', name: 'AT&T Inc.', price: 17.2, change: 0.1, marketCap: 123e9, pe: 7.8, eps: 2.21, dividendYield: 6.4, beta: 0.66, sector: 'Communication Services', industry: 'Telecom' },
  { symbol: 'VZ', name: 'Verizon Communications', price: 38.5, change: -0.1, marketCap: 162e9, pe: 8.5, eps: 4.53, dividendYield: 6.8, beta: 0.39, sector: 'Communication Services', industry: 'Telecom' },
  { symbol: 'NKE', name: 'Nike Inc.', price: 108.5, change: -0.9, marketCap: 165e9, pe: 28.5, eps: 3.81, dividendYield: 1.3, beta: 1.1, sector: 'Consumer Discretionary', industry: 'Footwear' },
  { symbol: 'MRK', name: 'Merck & Co.', price: 125.6, change: 0.3, marketCap: 318e9, pe: 16.8, eps: 7.48, dividendYield: 2.3, beta: 0.42, sector: 'Healthcare', industry: 'Pharmaceuticals' },
  { symbol: 'CSCO', name: 'Cisco Systems', price: 52.4, change: 0.4, marketCap: 213e9, pe: 15.1, eps: 3.47, dividendYield: 2.9, beta: 0.88, sector: 'Technology', industry: 'Networking' },
  { symbol: 'ABT', name: 'Abbott Labs', price: 112.3, change: 0.5, marketCap: 195e9, pe: 32.5, eps: 3.45, dividendYield: 1.8, beta: 0.73, sector: 'Healthcare', industry: 'Medical Devices' },
  { symbol: 'ORCL', name: 'Oracle Corp.', price: 125.6, change: 1.1, marketCap: 345e9, pe: 35.2, eps: 3.57, dividendYield: 1.3, beta: 0.95, sector: 'Technology', industry: 'Software' },
  { symbol: 'CVX', name: 'Chevron Corp.', price: 155.2, change: -0.5, marketCap: 296e9, pe: 11.5, eps: 13.5, dividendYield: 3.8, beta: 0.87, sector: 'Energy', industry: 'Oil & Gas' },
  { symbol: 'ADBE', name: 'Adobe Inc.', price: 555.3, change: 1.6, marketCap: 248e9, pe: 45.2, eps: 12.29, dividendYield: 0, beta: 1.22, sector: 'Technology', industry: 'Software' },
  { symbol: 'QCOM', name: 'Qualcomm Inc.', price: 155.8, change: -0.7, marketCap: 173e9, pe: 18.5, eps: 8.42, dividendYield: 2.0, beta: 1.31, sector: 'Technology', industry: 'Semiconductors' },
  { symbol: 'LOW', name: 'Lowes Companies', price: 225.4, change: 0.3, marketCap: 134e9, pe: 18.8, eps: 11.99, dividendYield: 1.8, beta: 1.08, sector: 'Consumer Discretionary', industry: 'Home Improvement' },
  { symbol: 'SBUX', name: 'Starbucks Corp.', price: 98.5, change: -0.4, marketCap: 112e9, pe: 26.2, eps: 3.76, dividendYield: 2.1, beta: 0.92, sector: 'Consumer Discretionary', industry: 'Restaurants' },
  { symbol: 'DE', name: 'Deere & Company', price: 405.2, change: 0.6, marketCap: 118e9, pe: 14.5, eps: 27.94, dividendYield: 1.2, beta: 0.98, sector: 'Industrials', industry: 'Farm Machinery' },
  { symbol: 'GE', name: 'GE Aerospace', price: 155.8, change: 1.2, marketCap: 170e9, pe: 32.5, eps: 4.79, dividendYield: 0.2, beta: 1.15, sector: 'Industrials', industry: 'Aerospace' },
  { symbol: 'BLK', name: 'BlackRock Inc.', price: 785.4, change: 0.5, marketCap: 116e9, pe: 21.2, eps: 37.05, dividendYield: 2.5, beta: 1.18, sector: 'Financials', industry: 'Asset Management' },
  { symbol: 'SPGI', name: 'S&P Global', price: 445.2, change: 0.8, marketCap: 139e9, pe: 42.5, eps: 10.48, dividendYield: 0.8, beta: 1.05, sector: 'Financials', industry: 'Financial Data' },
  { symbol: 'AMT', name: 'American Tower', price: 205.3, change: -0.3, marketCap: 95e9, pe: 42.1, eps: 4.88, dividendYield: 3.1, beta: 0.62, sector: 'Real Estate', industry: 'REITs' },
];

export const SECTORS = [...new Set(SCREENER_STOCKS.map((s) => s.sector))].sort();

export interface ScreenPreset {
  name: string;
  description: string;
  filter: Partial<ScreenerFilter>;
}

export interface ScreenerFilter {
  marketCapMin: number;
  marketCapMax: number;
  peMin: number;
  peMax: number;
  sector: string;
  divYieldMin: number;
  priceMin: number;
  priceMax: number;
}

export const SCREEN_PRESETS: ScreenPreset[] = [
  { name: 'Value Stocks', description: 'Low P/E, established companies', filter: { peMin: 0, peMax: 15 } },
  { name: 'Growth Stocks', description: 'High growth potential', filter: { peMin: 30, peMax: 999 } },
  { name: 'Dividend Kings', description: 'High dividend yield', filter: { divYieldMin: 3 } },
  { name: 'High Beta', description: 'Volatile, high-risk/reward', filter: {} },
];
