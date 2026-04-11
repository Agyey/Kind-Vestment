import { AchievementDefinition } from '@/types';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  // Trading
  { id: 'first-trade', title: 'First Steps', description: 'Execute your first trade', icon: '🎯', category: 'trading', rarity: 'common', xpReward: 25 },
  { id: 'ten-trades', title: 'Getting Started', description: 'Execute 10 trades', icon: '📊', category: 'trading', rarity: 'common', xpReward: 50 },
  { id: 'fifty-trades', title: 'Active Trader', description: 'Execute 50 trades', icon: '⚡', category: 'trading', rarity: 'uncommon', xpReward: 100 },
  { id: 'hundred-trades', title: 'Trading Machine', description: 'Execute 100 trades', icon: '🤖', category: 'trading', rarity: 'rare', xpReward: 200 },
  { id: 'limit-order-pro', title: 'Limit Order Pro', description: 'Successfully fill 10 limit orders', icon: '🎯', category: 'trading', rarity: 'uncommon', xpReward: 100 },

  // Scenario
  { id: 'first-scenario', title: 'Scenario Rookie', description: 'Complete your first scenario', icon: '🏁', category: 'scenario', rarity: 'common', xpReward: 50 },
  { id: 'survived-2008', title: 'Survived 2008', description: 'Complete the Great Financial Crisis with grade B or better', icon: '🛡️', category: 'scenario', rarity: 'epic', xpReward: 500 },
  { id: 'pandemic-trader', title: 'Pandemic Trader', description: 'Complete the COVID Crash scenario with grade A or better', icon: '😷', category: 'scenario', rarity: 'rare', xpReward: 300 },
  { id: 'bull-rider', title: 'Bull Rider', description: 'Achieve 50%+ returns in any Easy scenario', icon: '🐂', category: 'scenario', rarity: 'uncommon', xpReward: 150 },
  { id: 'crash-master', title: 'Crash Master', description: 'Complete all Hard scenarios with grade B or better', icon: '💎', category: 'scenario', rarity: 'legendary', xpReward: 1000 },
  { id: 'perfect-score', title: 'Perfect Score', description: 'Get an S grade on any scenario', icon: '⭐', category: 'scenario', rarity: 'epic', xpReward: 500 },
  { id: 'all-scenarios', title: 'Completionist', description: 'Complete every scenario at least once', icon: '🏆', category: 'scenario', rarity: 'legendary', xpReward: 1000 },

  // Portfolio
  { id: 'hundred-k', title: '$100K Club', description: 'Reach a portfolio value of $100,000', icon: '💰', category: 'portfolio', rarity: 'common', xpReward: 50 },
  { id: 'quarter-million', title: 'Quarter Million', description: 'Reach a portfolio value of $250,000', icon: '💎', category: 'portfolio', rarity: 'uncommon', xpReward: 100 },
  { id: 'half-million', title: 'Half Millionaire', description: 'Reach a portfolio value of $500,000', icon: '🏦', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'millionaire', title: 'Millionaire', description: 'Reach a portfolio value of $1,000,000', icon: '👑', category: 'portfolio', rarity: 'epic', xpReward: 500 },
  { id: 'diversification-king', title: 'Diversification King', description: 'Hold positions in 5+ different asset types', icon: '🌐', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'diamond-hands', title: 'Diamond Hands', description: 'Hold a losing position for 30+ days that recovers to profit', icon: '💎', category: 'portfolio', rarity: 'epic', xpReward: 300 },
  { id: 'profit-streak', title: 'Hot Streak', description: 'Make 5 consecutive profitable trades', icon: '🔥', category: 'portfolio', rarity: 'rare', xpReward: 200 },

  // Milestone
  { id: 'level-5', title: 'Market Analyst', description: 'Reach Level 5', icon: '📈', category: 'milestone', rarity: 'common', xpReward: 50 },
  { id: 'level-10', title: 'Portfolio Manager', description: 'Reach Level 10', icon: '📊', category: 'milestone', rarity: 'uncommon', xpReward: 100 },
  { id: 'level-15', title: 'Fund Manager', description: 'Reach Level 15', icon: '🏛️', category: 'milestone', rarity: 'rare', xpReward: 200 },
  { id: 'level-20', title: 'Market Maker', description: 'Reach Level 20', icon: '⚡', category: 'milestone', rarity: 'epic', xpReward: 500 },
  { id: 'level-25', title: 'Wall Street Legend', description: 'Reach Level 25', icon: '🌟', category: 'milestone', rarity: 'legendary', xpReward: 1000 },
  { id: 'daily-3', title: 'Consistent', description: 'Complete 3 daily challenges', icon: '📅', category: 'milestone', rarity: 'common', xpReward: 50 },
  { id: 'daily-7', title: 'Dedicated', description: 'Complete 7 daily challenges', icon: '🔥', category: 'milestone', rarity: 'uncommon', xpReward: 100 },

  // Hidden
  { id: 'yolo', title: 'YOLO', description: 'Put 100% of your portfolio into a single position', icon: '🎰', category: 'hidden', rarity: 'rare', xpReward: 100 },
  { id: 'nice', title: 'Nice', description: 'Hold exactly 69 shares of any stock', icon: '😏', category: 'hidden', rarity: 'rare', xpReward: 69 },
  { id: 'paper-loss', title: 'It\'s Just Paper', description: 'Lose 50% of your portfolio value', icon: '📉', category: 'hidden', rarity: 'uncommon', xpReward: 50 },
  { id: 'buy-the-dip', title: 'Buy the Dip', description: 'Buy when a stock is down 10%+ in a scenario', icon: '🛒', category: 'hidden', rarity: 'uncommon', xpReward: 75 },
];
