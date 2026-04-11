// E4-S04: Daily Challenge System — deterministic daily challenges from date seed

export type ChallengeObjective =
  | 'trade_count'
  | 'profit_percent'
  | 'buy_new_stock'
  | 'complete_scenario'
  | 'hold_sectors'
  | 'place_limit_order'
  | 'portfolio_value'
  | 'complete_lesson'
  | 'use_indicator'
  | 'diversify'
  | 'sell_position'
  | 'research_stocks';

export interface DailyChallengeTemplate {
  title: string;
  description: string;
  xpReward: number;
  objective: ChallengeObjective;
  target: number;
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: string;
  description: string;
  xpReward: number;
  objective: ChallengeObjective;
  target: number;
  progress: number;
  completed: boolean;
  completedAt?: number;
}

const TEMPLATES: DailyChallengeTemplate[] = [
  { title: 'Active Trader', description: 'Execute 3 trades today', xpReward: 30, objective: 'trade_count', target: 3 },
  { title: 'Busy Day', description: 'Execute 5 trades today', xpReward: 50, objective: 'trade_count', target: 5 },
  { title: 'Trade-a-thon', description: 'Execute 10 trades today', xpReward: 100, objective: 'trade_count', target: 10 },
  { title: 'Small Gains', description: 'Achieve 1% portfolio profit today', xpReward: 40, objective: 'profit_percent', target: 1 },
  { title: 'Solid Returns', description: 'Achieve 2% portfolio profit today', xpReward: 60, objective: 'profit_percent', target: 2 },
  { title: 'Big Winner', description: 'Achieve 5% portfolio profit today', xpReward: 100, objective: 'profit_percent', target: 5 },
  { title: 'New Discovery', description: 'Buy a stock you\'ve never bought before', xpReward: 35, objective: 'buy_new_stock', target: 1 },
  { title: 'Explorer', description: 'Buy 2 stocks you\'ve never bought before', xpReward: 60, objective: 'buy_new_stock', target: 2 },
  { title: 'Scenario Time', description: 'Complete an Easy scenario', xpReward: 50, objective: 'complete_scenario', target: 1 },
  { title: 'Challenge Accepted', description: 'Complete any scenario with grade B or better', xpReward: 75, objective: 'complete_scenario', target: 1 },
  { title: 'Sector Spread', description: 'Hold positions in 3+ different sectors', xpReward: 45, objective: 'hold_sectors', target: 3 },
  { title: 'Wide Net', description: 'Hold positions in 5+ different sectors', xpReward: 80, objective: 'hold_sectors', target: 5 },
  { title: 'Precision Trading', description: 'Place a limit order', xpReward: 25, objective: 'place_limit_order', target: 1 },
  { title: 'Limit Spree', description: 'Place 3 limit orders', xpReward: 50, objective: 'place_limit_order', target: 3 },
  { title: 'Growing Portfolio', description: 'Reach $55,000 portfolio value', xpReward: 40, objective: 'portfolio_value', target: 55000 },
  { title: 'Climbing Higher', description: 'Reach $75,000 portfolio value', xpReward: 60, objective: 'portfolio_value', target: 75000 },
  { title: 'Six Figures', description: 'Reach $100,000 portfolio value', xpReward: 100, objective: 'portfolio_value', target: 100000 },
  { title: 'Learn Something', description: 'Complete a lesson today', xpReward: 30, objective: 'complete_lesson', target: 1 },
  { title: 'Study Session', description: 'Complete 3 lessons today', xpReward: 70, objective: 'complete_lesson', target: 3 },
  { title: 'Chart Reader', description: 'Use a technical indicator on a chart', xpReward: 25, objective: 'use_indicator', target: 1 },
  { title: 'Technical Analysis', description: 'Use 3 different technical indicators', xpReward: 60, objective: 'use_indicator', target: 3 },
  { title: 'Diversify Today', description: 'Own at least 3 different positions', xpReward: 35, objective: 'diversify', target: 3 },
  { title: 'Broad Portfolio', description: 'Own at least 5 different positions', xpReward: 55, objective: 'diversify', target: 5 },
  { title: 'Take Profit', description: 'Sell a profitable position', xpReward: 30, objective: 'sell_position', target: 1 },
  { title: 'Rebalance', description: 'Sell 3 positions today', xpReward: 50, objective: 'sell_position', target: 3 },
  { title: 'Research Time', description: 'View fundamentals for 3 stocks', xpReward: 25, objective: 'research_stocks', target: 3 },
  { title: 'Deep Dive', description: 'View fundamentals for 5 stocks', xpReward: 45, objective: 'research_stocks', target: 5 },
  { title: 'Market Scout', description: 'View fundamentals for 10 stocks', xpReward: 75, objective: 'research_stocks', target: 10 },
  { title: 'Quick Trade', description: 'Execute 1 trade today', xpReward: 25, objective: 'trade_count', target: 1 },
  { title: 'Morning Momentum', description: 'Execute 2 trades today', xpReward: 30, objective: 'trade_count', target: 2 },
  { title: 'Steady Gains', description: 'Achieve 0.5% portfolio profit', xpReward: 30, objective: 'profit_percent', target: 0.5 },
  { title: 'Limit Warrior', description: 'Place 5 limit orders', xpReward: 75, objective: 'place_limit_order', target: 5 },
  { title: 'Knowledge Binge', description: 'Complete 5 lessons today', xpReward: 100, objective: 'complete_lesson', target: 5 },
];

/**
 * Deterministic pseudo-random from a date seed.
 * Uses a simple hash to pick a template index.
 */
function dateHash(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  // Simple deterministic hash
  let hash = y * 10000 + m * 100 + d;
  hash = ((hash >>> 16) ^ hash) * 0x45d9f3b;
  hash = ((hash >>> 16) ^ hash) * 0x45d9f3b;
  hash = (hash >>> 16) ^ hash;
  return Math.abs(hash);
}

/**
 * Generate a deterministic daily challenge from a date.
 * Same date always produces the same challenge.
 */
export function generateDailyChallenge(date: Date): DailyChallenge {
  const hash = dateHash(date);
  const templateIndex = hash % TEMPLATES.length;
  const template = TEMPLATES[templateIndex];
  const dateStr = date.toISOString().split('T')[0];

  return {
    id: `daily-${dateStr}`,
    date: dateStr,
    title: template.title,
    description: template.description,
    xpReward: template.xpReward,
    objective: template.objective,
    target: template.target,
    progress: 0,
    completed: false,
  };
}

/**
 * Get milliseconds until midnight (UTC) for the timer display.
 */
export function getTimeUntilReset(): number {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow.getTime() - now.getTime();
}
