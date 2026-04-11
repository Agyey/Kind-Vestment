// E4-S07: Mock leaderboard data — 50 AI-generated players with realistic stats

export interface MockLeaderboardPlayer {
  id: string;
  name: string;
  avatar: string; // emoji avatar
  level: number;
  title: string;
  xp: number;
  weeklyReturn: number; // percentage
  scenariosCompleted: number;
  duelsWon: number;
  streak: number;
  badges: string[];
  trendData: number[]; // last 7 data points for sparkline
}

const AVATARS = ['🦉', '🐺', '🦊', '🐻', '🦅', '🐯', '🦁', '🐲', '🦈', '🐬', '🦇', '🐙', '🦎', '🐸', '🦋'];

const BADGES = ['🏆', '⭐', '🔥', '💎', '🎯', '🛡️', '⚡', '🌟', '🎖️', '👑'];

const NAMES = [
  'AlphaTrader99', 'CryptoQueen', 'WallStreetWolf', 'DiamondHands', 'BullRunBenny',
  'ShortSeller_X', 'ValueHunter', 'MomentumMax', 'QuantumQuant', 'DividendDiva',
  'SwingKing', 'NightOwlTrader', 'IronCondor', 'GoldenCross', 'BearSlayer',
  'OptionsOracle', 'PennyPioneer', 'TechTitan', 'SectorRotator', 'IndexFundIvy',
  'MarginMaster', 'DayTraderDan', 'PatientPenny', 'BreakoutBob', 'FibonacciFreak',
  'RSI_Ruler', 'MACD_Maven', 'CandleReader', 'ChartWhiz', 'VolumeViking',
  'StopLossSteve', 'RiskRewardRex', 'PortfolioPhil', 'HedgeFundHank', 'SmartMoneyMike',
  'RetailRebel', 'TrendFollower', 'ContrarianCarl', 'DeepValueDave', 'GrowthGuru',
  'BlueChipBeth', 'ETF_Explorer', 'BondBaroness', 'GoldBugGary', 'CashGangCathy',
  'LeverageLucy', 'ScalpMaster', 'AlgoAnna', 'ThesisTrader', 'ZenInvestor',
];

const TITLES = [
  'Beginner Investor', 'Novice Trader', 'Apprentice Trader', 'Junior Analyst',
  'Market Analyst', 'Senior Analyst', 'Associate', 'Vice President',
  'Senior VP', 'Portfolio Manager', 'Senior PM', 'Director',
  'Managing Director', 'Partner', 'Fund Manager', 'Senior Fund Manager',
  'Chief Strategist', 'Chief Investment Officer', 'Hedge Fund Director', 'Market Maker',
  'Master Trader', 'Whale', 'Oracle', 'Titan', 'Wall Street Legend',
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function generateTrend(rng: () => number, bias: number): number[] {
  const points: number[] = [];
  let val = 50 + bias * 20;
  for (let i = 0; i < 7; i++) {
    val += (rng() - 0.45) * 10 + bias * 2;
    points.push(Math.max(10, Math.min(100, val)));
  }
  return points;
}

function generatePlayers(): MockLeaderboardPlayer[] {
  const rng = seededRandom(42);
  return NAMES.map((name, idx) => {
    const level = Math.max(1, Math.min(25, Math.round(25 - idx * 0.45 + (rng() - 0.5) * 6)));
    const titleIdx = Math.min(level - 1, TITLES.length - 1);
    const xpBase = [0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000, 5200, 6500, 8000, 10000, 12500, 15500, 19000, 23000, 28000, 34000, 41000, 49000, 58000, 68000, 80000];
    const xp = xpBase[Math.min(level - 1, xpBase.length - 1)] + Math.round(rng() * 2000);

    const weeklyReturn = (rng() - 0.3) * 30;
    const scenariosCompleted = Math.round(rng() * 40 + level * 2);
    const duelsWon = Math.round(rng() * 20 + level);
    const streak = Math.round(rng() * 60 + (level > 15 ? 30 : 0));

    const numBadges = Math.min(BADGES.length, Math.round(rng() * 4 + level / 5));
    const badges: string[] = [];
    for (let i = 0; i < numBadges; i++) {
      badges.push(BADGES[Math.floor(rng() * BADGES.length)]);
    }

    return {
      id: `mock-${idx}`,
      name,
      avatar: AVATARS[idx % AVATARS.length],
      level,
      title: TITLES[titleIdx],
      xp,
      weeklyReturn: Math.round(weeklyReturn * 100) / 100,
      scenariosCompleted,
      duelsWon,
      streak,
      badges: [...new Set(badges)],
      trendData: generateTrend(rng, weeklyReturn > 0 ? 0.3 : -0.2),
    };
  });
}

export const MOCK_PLAYERS = generatePlayers();

// Sorted views
export const LEADERBOARD_BY_XP = [...MOCK_PLAYERS].sort((a, b) => b.xp - a.xp);
export const LEADERBOARD_BY_WEEKLY = [...MOCK_PLAYERS].sort((a, b) => b.weeklyReturn - a.weeklyReturn);
export const LEADERBOARD_BY_SCENARIOS = [...MOCK_PLAYERS].sort((a, b) => b.scenariosCompleted - a.scenariosCompleted);
export const LEADERBOARD_BY_DUELS = [...MOCK_PLAYERS].sort((a, b) => b.duelsWon - a.duelsWon);
