// E6-S05: Monte Carlo Simulation engine

export interface MonteCarloParams {
  initialValue: number;
  annualReturn: number;      // e.g. 0.10 for 10%
  annualVolatility: number;  // e.g. 0.20 for 20%
  years: number;             // 1-5
  simulations: number;       // typically 1000
  targetValue?: number;      // optional target to calculate probability of reaching
}

export interface MonteCarloResult {
  /** Percentile bands: '5', '25', '50', '75', '95'. Each is an array of monthly values. */
  percentiles: Record<string, number[]>;
  /** Median final portfolio value */
  medianFinal: number;
  /** Probability of reaching target value (0-1), null if no target specified */
  probabilityOfTarget: number | null;
  /** All simulation endpoints for distribution analysis */
  finalValues: number[];
  /** Month labels (0, 1, 2, ... N) */
  months: number[];
  /** Statistics */
  stats: {
    mean: number;
    min: number;
    max: number;
    stdDev: number;
  };
}

/**
 * Box-Muller transform — generate standard normal random variable
 */
function randn(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

/**
 * Run Monte Carlo portfolio projection using geometric Brownian motion.
 *
 * Model: S(t+dt) = S(t) * exp((mu - sigma^2/2)*dt + sigma*sqrt(dt)*Z)
 * where Z ~ N(0,1), dt = 1/12 (monthly steps)
 */
export function runMonteCarlo(params: MonteCarloParams): MonteCarloResult {
  const { initialValue, annualReturn, annualVolatility, years, simulations, targetValue } = params;

  const totalMonths = Math.round(years * 12);
  const dt = 1 / 12; // monthly step
  const mu = annualReturn;
  const sigma = annualVolatility;
  const drift = (mu - (sigma * sigma) / 2) * dt;
  const diffusion = sigma * Math.sqrt(dt);

  // Run simulations
  const allPaths: number[][] = [];
  const finalValues: number[] = [];

  for (let sim = 0; sim < simulations; sim++) {
    const path: number[] = [initialValue];
    let value = initialValue;

    for (let m = 1; m <= totalMonths; m++) {
      const shock = randn();
      value = value * Math.exp(drift + diffusion * shock);
      path.push(Math.max(0, value)); // floor at 0
    }

    allPaths.push(path);
    finalValues.push(path[totalMonths]);
  }

  // Calculate percentiles at each time step
  const percentileKeys = ['5', '25', '50', '75', '95'];
  const percentileIndices: Record<string, number> = {
    '5': Math.floor(simulations * 0.05),
    '25': Math.floor(simulations * 0.25),
    '50': Math.floor(simulations * 0.5),
    '75': Math.floor(simulations * 0.75),
    '95': Math.floor(simulations * 0.95),
  };

  const percentiles: Record<string, number[]> = {};
  for (const key of percentileKeys) {
    percentiles[key] = [];
  }

  const months: number[] = [];
  for (let m = 0; m <= totalMonths; m++) {
    months.push(m);
    // Extract values at this time step and sort
    const valuesAtStep = allPaths.map((path) => path[m]).sort((a, b) => a - b);
    for (const key of percentileKeys) {
      percentiles[key].push(Math.round(valuesAtStep[percentileIndices[key]] * 100) / 100);
    }
  }

  // Sort final values for stats
  const sortedFinals = [...finalValues].sort((a, b) => a - b);
  const medianFinal = sortedFinals[Math.floor(simulations / 2)];
  const mean = finalValues.reduce((s, v) => s + v, 0) / simulations;
  const variance = finalValues.reduce((s, v) => s + (v - mean) ** 2, 0) / simulations;

  // Probability of target
  let probabilityOfTarget: number | null = null;
  if (targetValue !== undefined) {
    const aboveTarget = finalValues.filter((v) => v >= targetValue).length;
    probabilityOfTarget = aboveTarget / simulations;
  }

  return {
    percentiles,
    medianFinal: Math.round(medianFinal * 100) / 100,
    probabilityOfTarget,
    finalValues: sortedFinals,
    months,
    stats: {
      mean: Math.round(mean * 100) / 100,
      min: Math.round(sortedFinals[0] * 100) / 100,
      max: Math.round(sortedFinals[simulations - 1] * 100) / 100,
      stdDev: Math.round(Math.sqrt(variance) * 100) / 100,
    },
  };
}
