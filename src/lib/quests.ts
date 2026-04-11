// E4-S08: Quest Chains — 10 multi-step quest chains

export interface QuestStep {
  id: string;
  description: string;
  objective: string;
  target: number;
  progress: number;
  completed: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  steps: QuestStep[];
  xpReward: number;
  badgeReward?: string;
  unlockLevel: number;
}

export const QUEST_CHAINS: Quest[] = [
  {
    id: 'first-steps',
    title: 'First Steps',
    description: 'Begin your journey as an investor. Learn the basics and make your first moves.',
    xpReward: 150,
    badgeReward: '🎓',
    unlockLevel: 1,
    steps: [
      { id: 'fs-1', description: 'Set up your profile', objective: 'create_account', target: 1, progress: 0, completed: false },
      { id: 'fs-2', description: 'Execute your first trade', objective: 'first_trade', target: 1, progress: 0, completed: false },
      { id: 'fs-3', description: 'Check your portfolio value', objective: 'check_portfolio', target: 1, progress: 0, completed: false },
    ],
  },
  {
    id: 'technical-analyst',
    title: 'Technical Analyst',
    description: 'Master the art of technical analysis by using all major indicators.',
    xpReward: 300,
    badgeReward: '📊',
    unlockLevel: 5,
    steps: [
      { id: 'ta-1', description: 'Add a Simple Moving Average (SMA) to a chart', objective: 'add_sma', target: 1, progress: 0, completed: false },
      { id: 'ta-2', description: 'Add the RSI indicator', objective: 'add_rsi', target: 1, progress: 0, completed: false },
      { id: 'ta-3', description: 'Add Bollinger Bands', objective: 'add_bollinger', target: 1, progress: 0, completed: false },
      { id: 'ta-4', description: 'Use the drawing tool on a chart', objective: 'use_drawing_tool', target: 1, progress: 0, completed: false },
    ],
  },
  {
    id: 'scenario-master',
    title: 'Scenario Master',
    description: 'Prove yourself across multiple historical market scenarios.',
    xpReward: 500,
    badgeReward: '🏆',
    unlockLevel: 3,
    steps: [
      { id: 'sm-1', description: 'Complete 1 scenario', objective: 'complete_scenario', target: 1, progress: 0, completed: false },
      { id: 'sm-2', description: 'Complete 3 scenarios', objective: 'complete_scenario', target: 3, progress: 0, completed: false },
      { id: 'sm-3', description: 'Complete 5 scenarios', objective: 'complete_scenario', target: 5, progress: 0, completed: false },
      { id: 'sm-4', description: 'Complete 8 scenarios', objective: 'complete_scenario', target: 8, progress: 0, completed: false },
      { id: 'sm-5', description: 'Complete 15 scenarios', objective: 'complete_scenario', target: 15, progress: 0, completed: false },
    ],
  },
  {
    id: 'social-butterfly',
    title: 'Social Butterfly',
    description: 'Connect with the trading community and compete with others.',
    xpReward: 250,
    badgeReward: '🦋',
    unlockLevel: 4,
    steps: [
      { id: 'sb-1', description: 'Follow another trader', objective: 'follow_player', target: 1, progress: 0, completed: false },
      { id: 'sb-2', description: 'Join a league', objective: 'join_league', target: 1, progress: 0, completed: false },
      { id: 'sb-3', description: 'Complete a duel', objective: 'complete_duel', target: 1, progress: 0, completed: false },
      { id: 'sb-4', description: 'Get 10 followers', objective: 'gain_followers', target: 10, progress: 0, completed: false },
    ],
  },
  {
    id: 'diversification-pro',
    title: 'Diversification Pro',
    description: 'Spread your risk by investing across multiple asset types.',
    xpReward: 200,
    badgeReward: '🌍',
    unlockLevel: 3,
    steps: [
      { id: 'dp-1', description: 'Own 3 different asset types', objective: 'diverse_assets', target: 3, progress: 0, completed: false },
      { id: 'dp-2', description: 'Own 5 different asset types', objective: 'diverse_assets', target: 5, progress: 0, completed: false },
      { id: 'dp-3', description: 'Own 8 different positions', objective: 'diverse_positions', target: 8, progress: 0, completed: false },
    ],
  },
  {
    id: 'study-buddy',
    title: 'Study Buddy',
    description: 'Commit to learning by completing lessons and expanding your knowledge.',
    xpReward: 400,
    badgeReward: '📚',
    unlockLevel: 1,
    steps: [
      { id: 'sb2-1', description: 'Complete 5 lessons', objective: 'complete_lesson', target: 5, progress: 0, completed: false },
      { id: 'sb2-2', description: 'Complete 15 lessons', objective: 'complete_lesson', target: 15, progress: 0, completed: false },
      { id: 'sb2-3', description: 'Complete 30 lessons', objective: 'complete_lesson', target: 30, progress: 0, completed: false },
      { id: 'sb2-4', description: 'Complete 60 lessons', objective: 'complete_lesson', target: 60, progress: 0, completed: false },
    ],
  },
  {
    id: 'streak-champion',
    title: 'Streak Champion',
    description: 'Show dedication by logging in every single day.',
    xpReward: 500,
    badgeReward: '🔥',
    unlockLevel: 1,
    steps: [
      { id: 'sc-1', description: 'Maintain a 7-day streak', objective: 'streak_days', target: 7, progress: 0, completed: false },
      { id: 'sc-2', description: 'Maintain a 30-day streak', objective: 'streak_days', target: 30, progress: 0, completed: false },
      { id: 'sc-3', description: 'Maintain a 100-day streak', objective: 'streak_days', target: 100, progress: 0, completed: false },
    ],
  },
  {
    id: 'risk-manager',
    title: 'Risk Manager',
    description: 'Learn to protect your capital with advanced order types and risk management.',
    xpReward: 350,
    badgeReward: '🛡️',
    unlockLevel: 5,
    steps: [
      { id: 'rm-1', description: 'Set a stop-loss order', objective: 'place_stop_loss', target: 1, progress: 0, completed: false },
      { id: 'rm-2', description: 'Use a bracket order', objective: 'place_bracket_order', target: 1, progress: 0, completed: false },
      { id: 'rm-3', description: 'Survive a crash scenario without losing more than 20%', objective: 'survive_crash', target: 1, progress: 0, completed: false },
    ],
  },
  {
    id: 'market-explorer',
    title: 'Market Explorer',
    description: 'Trade across different asset classes to broaden your horizons.',
    xpReward: 200,
    badgeReward: '🧭',
    unlockLevel: 2,
    steps: [
      { id: 'me-1', description: 'Trade a stock', objective: 'trade_stock', target: 1, progress: 0, completed: false },
      { id: 'me-2', description: 'Trade an ETF', objective: 'trade_etf', target: 1, progress: 0, completed: false },
      { id: 'me-3', description: 'Trade a cryptocurrency', objective: 'trade_crypto', target: 1, progress: 0, completed: false },
    ],
  },
  {
    id: 'vestors-friend',
    title: "Vestor's Friend",
    description: 'Build a bond with Vestor, your investment companion owl.',
    xpReward: 100,
    badgeReward: '🦉',
    unlockLevel: 1,
    steps: [
      { id: 'vf-1', description: 'Customize Vestor with an accessory', objective: 'customize_vestor', target: 1, progress: 0, completed: false },
      { id: 'vf-2', description: 'Tap Vestor 10 times', objective: 'tap_vestor', target: 10, progress: 0, completed: false },
      { id: 'vf-3', description: 'Keep all Vestor tips for a full day without dismissing', objective: 'keep_vestor_tips', target: 1, progress: 0, completed: false },
    ],
  },
];

/** Get a quest by ID */
export function getQuestById(id: string): Quest | undefined {
  return QUEST_CHAINS.find((q) => q.id === id);
}

/** Check if all steps in a quest are completed */
export function isQuestComplete(quest: Quest): boolean {
  return quest.steps.every((s) => s.completed);
}

/** Count completed steps */
export function getQuestProgress(quest: Quest): { completed: number; total: number } {
  return {
    completed: quest.steps.filter((s) => s.completed).length,
    total: quest.steps.length,
  };
}
