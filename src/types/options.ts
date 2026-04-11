export interface OptionContract {
  symbol: string;           // e.g., "AAPL250418C00200000"
  underlying: string;       // "AAPL"
  type: 'call' | 'put';
  strike: number;
  expiration: string;       // ISO date
  bid: number;
  ask: number;
  last: number;
  volume: number;
  openInterest: number;
  impliedVolatility: number;
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  inTheMoney: boolean;
}

export interface OptionPosition {
  contract: OptionContract;
  quantity: number;          // positive = long, negative = short/written
  averageCost: number;
  currentValue: number;
  unrealizedPnL: number;
}
