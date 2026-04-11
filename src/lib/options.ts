import type { OptionContract } from '@/types/options';

// ---- Cumulative Normal Distribution (approximation) ----

function cumulativeNormalDist(x: number): number {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);
  const t = 1.0 / (1.0 + p * absX);
  const y =
    1.0 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
      t *
      Math.exp(-absX * absX / 2);

  return 0.5 * (1.0 + sign * y);
}

// ---- Standard Normal PDF ----

function normalPDF(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

// ---- Black-Scholes pricing ----

interface BSResult {
  callPrice: number;
  putPrice: number;
  d1: number;
  d2: number;
}

function blackScholes(
  S: number,   // stock price
  K: number,   // strike price
  T: number,   // time to expiry in years
  r: number,   // risk-free rate
  sigma: number, // volatility
): BSResult {
  if (T <= 0) T = 1 / 365; // minimum 1 day

  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T));
  const d2 = d1 - sigma * Math.sqrt(T);

  const callPrice = S * cumulativeNormalDist(d1) - K * Math.exp(-r * T) * cumulativeNormalDist(d2);
  const putPrice = K * Math.exp(-r * T) * cumulativeNormalDist(-d2) - S * cumulativeNormalDist(-d1);

  return {
    callPrice: Math.max(callPrice, 0.01),
    putPrice: Math.max(putPrice, 0.01),
    d1,
    d2,
  };
}

// ---- Greeks calculation ----

interface Greeks {
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
}

function calculateGreeks(
  S: number,
  K: number,
  T: number,
  r: number,
  sigma: number,
  optionType: 'call' | 'put',
): Greeks {
  if (T <= 0) T = 1 / 365;

  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T));
  const d2 = d1 - sigma * Math.sqrt(T);

  const nd1 = normalPDF(d1);

  // Delta
  const delta = optionType === 'call'
    ? cumulativeNormalDist(d1)
    : cumulativeNormalDist(d1) - 1;

  // Gamma (same for call and put)
  const gamma = nd1 / (S * sigma * Math.sqrt(T));

  // Theta (per day)
  const thetaBase = -(S * nd1 * sigma) / (2 * Math.sqrt(T));
  const theta = optionType === 'call'
    ? (thetaBase - r * K * Math.exp(-r * T) * cumulativeNormalDist(d2)) / 365
    : (thetaBase + r * K * Math.exp(-r * T) * cumulativeNormalDist(-d2)) / 365;

  // Vega (per 1% move in vol)
  const vega = (S * Math.sqrt(T) * nd1) / 100;

  return { delta, gamma, theta, vega };
}

// ---- OCC-style option symbol ----

function formatOptionSymbol(
  underlying: string,
  expiration: string,
  type: 'call' | 'put',
  strike: number,
): string {
  const dateStr = expiration.replace(/-/g, '').slice(2); // YYMMDD
  const typeChar = type === 'call' ? 'C' : 'P';
  const strikePadded = String(Math.round(strike * 1000)).padStart(8, '0');
  return `${underlying.toUpperCase().padEnd(6, ' ').slice(0, 6)}${dateStr}${typeChar}${strikePadded}`;
}

// ---- Generate expiration dates ----

export function generateExpirationDates(): string[] {
  const now = new Date();
  const dates: string[] = [];

  // Next Friday
  const nextFriday = new Date(now);
  const dayOfWeek = nextFriday.getDay();
  const daysUntilFriday = dayOfWeek <= 5 ? 5 - dayOfWeek : 6;
  nextFriday.setDate(nextFriday.getDate() + (daysUntilFriday === 0 ? 7 : daysUntilFriday));
  dates.push(nextFriday.toISOString().slice(0, 10));

  // Next month (third Friday)
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const firstDay = nextMonth.getDay();
  const firstFriday = firstDay <= 5 ? 5 - firstDay + 1 : 13 - firstDay;
  const thirdFriday = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), firstFriday + 14);
  dates.push(thirdFriday.toISOString().slice(0, 10));

  // Three months out (third Friday)
  const threeMonths = new Date(now.getFullYear(), now.getMonth() + 3, 1);
  const firstDay3 = threeMonths.getDay();
  const firstFriday3 = firstDay3 <= 5 ? 5 - firstDay3 + 1 : 13 - firstDay3;
  const thirdFriday3 = new Date(threeMonths.getFullYear(), threeMonths.getMonth(), firstFriday3 + 14);
  dates.push(thirdFriday3.toISOString().slice(0, 10));

  return dates;
}

// ---- Main generator ----

export function generateMockOptionsChain(
  underlying: string,
  currentPrice: number,
  expirationDate: string,
): OptionContract[] {
  const contracts: OptionContract[] = [];

  const r = 0.05; // risk-free rate
  const now = new Date();
  const expiry = new Date(expirationDate);
  const T = Math.max((expiry.getTime() - now.getTime()) / (365.25 * 24 * 60 * 60 * 1000), 1 / 365);

  // Strike range: -30% to +30% of current price in $5 increments
  const minStrike = Math.ceil((currentPrice * 0.7) / 5) * 5;
  const maxStrike = Math.floor((currentPrice * 1.3) / 5) * 5;

  for (let strike = minStrike; strike <= maxStrike; strike += 5) {
    // Base implied volatility with smile: higher vol for OTM options
    const moneyness = Math.abs(strike - currentPrice) / currentPrice;
    const baseIV = 0.25 + moneyness * 0.4 + Math.random() * 0.05;

    const bs = blackScholes(currentPrice, strike, T, r, baseIV);
    const callGreeks = calculateGreeks(currentPrice, strike, T, r, baseIV, 'call');
    const putGreeks = calculateGreeks(currentPrice, strike, T, r, baseIV, 'put');

    // Generate plausible volume and OI
    const distFromATM = Math.abs(strike - currentPrice) / currentPrice;
    const volumeBase = Math.round(Math.max(10, 5000 * Math.exp(-distFromATM * 10)));
    const oiBase = Math.round(Math.max(100, 50000 * Math.exp(-distFromATM * 8)));

    // Call contract
    const callBid = Math.max(0.01, bs.callPrice * 0.95);
    const callAsk = Math.max(0.02, bs.callPrice * 1.05);
    const callLast = (callBid + callAsk) / 2 + (Math.random() - 0.5) * (callAsk - callBid) * 0.3;

    contracts.push({
      symbol: formatOptionSymbol(underlying, expirationDate, 'call', strike),
      underlying,
      type: 'call',
      strike,
      expiration: expirationDate,
      bid: parseFloat(callBid.toFixed(2)),
      ask: parseFloat(callAsk.toFixed(2)),
      last: parseFloat(Math.max(0.01, callLast).toFixed(2)),
      volume: volumeBase + Math.round(Math.random() * volumeBase * 0.5),
      openInterest: oiBase + Math.round(Math.random() * oiBase * 0.5),
      impliedVolatility: parseFloat((baseIV * 100).toFixed(1)),
      delta: parseFloat(callGreeks.delta.toFixed(4)),
      gamma: parseFloat(callGreeks.gamma.toFixed(4)),
      theta: parseFloat(callGreeks.theta.toFixed(4)),
      vega: parseFloat(callGreeks.vega.toFixed(4)),
      inTheMoney: currentPrice > strike,
    });

    // Put contract
    const putBid = Math.max(0.01, bs.putPrice * 0.95);
    const putAsk = Math.max(0.02, bs.putPrice * 1.05);
    const putLast = (putBid + putAsk) / 2 + (Math.random() - 0.5) * (putAsk - putBid) * 0.3;

    contracts.push({
      symbol: formatOptionSymbol(underlying, expirationDate, 'put', strike),
      underlying,
      type: 'put',
      strike,
      expiration: expirationDate,
      bid: parseFloat(putBid.toFixed(2)),
      ask: parseFloat(putAsk.toFixed(2)),
      last: parseFloat(Math.max(0.01, putLast).toFixed(2)),
      volume: volumeBase + Math.round(Math.random() * volumeBase * 0.4),
      openInterest: oiBase + Math.round(Math.random() * oiBase * 0.4),
      impliedVolatility: parseFloat((baseIV * 100).toFixed(1)),
      delta: parseFloat(putGreeks.delta.toFixed(4)),
      gamma: parseFloat(putGreeks.gamma.toFixed(4)),
      theta: parseFloat(putGreeks.theta.toFixed(4)),
      vega: parseFloat(putGreeks.vega.toFixed(4)),
      inTheMoney: currentPrice < strike,
    });
  }

  return contracts;
}
