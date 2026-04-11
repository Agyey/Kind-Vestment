import { LevelDefinition } from '@/types';

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: 'Beginner Investor', xpRequired: 0, unlocksFeature: 'Basic Market Orders', unlocksFeatures: ['basic_market_orders'] },
  { level: 2, title: 'Novice Trader', xpRequired: 100, unlocksFeatures: [] },
  { level: 3, title: 'Apprentice Trader', xpRequired: 250, unlocksFeatures: ['watchlists'] },
  { level: 4, title: 'Junior Analyst', xpRequired: 500, unlocksFeatures: [] },
  { level: 5, title: 'Market Analyst', xpRequired: 800, unlocksFeature: 'Limit Orders', unlocksFeatures: ['limit_orders', 'indicator_overlays'] },
  { level: 6, title: 'Senior Analyst', xpRequired: 1200, unlocksFeatures: [] },
  { level: 7, title: 'Associate', xpRequired: 1700, unlocksFeatures: [] },
  { level: 8, title: 'Vice President', xpRequired: 2300, unlocksFeatures: ['short_selling'] },
  { level: 9, title: 'Senior VP', xpRequired: 3000, unlocksFeatures: [] },
  { level: 10, title: 'Portfolio Manager', xpRequired: 4000, unlocksFeature: 'Hard Scenarios', unlocksFeatures: ['hard_scenarios', 'drawing_tools'] },
  { level: 11, title: 'Senior PM', xpRequired: 5200, unlocksFeatures: [] },
  { level: 12, title: 'Director', xpRequired: 6500, unlocksFeatures: ['options_trading'] },
  { level: 13, title: 'Managing Director', xpRequired: 8000, unlocksFeatures: [] },
  { level: 14, title: 'Partner', xpRequired: 10000, unlocksFeatures: [] },
  { level: 15, title: 'Fund Manager', xpRequired: 12500, unlocksFeature: 'Advanced Analytics', unlocksFeatures: ['margin_trading', 'advanced_analytics'] },
  { level: 16, title: 'Senior Fund Manager', xpRequired: 15500, unlocksFeatures: [] },
  { level: 17, title: 'Chief Strategist', xpRequired: 19000, unlocksFeatures: [] },
  { level: 18, title: 'Chief Investment Officer', xpRequired: 23000, unlocksFeatures: ['custom_scenario_builder'] },
  { level: 19, title: 'Hedge Fund Director', xpRequired: 28000, unlocksFeatures: [] },
  { level: 20, title: 'Market Maker', xpRequired: 34000, unlocksFeatures: ['all_features'] },
  { level: 21, title: 'Master Trader', xpRequired: 41000, unlocksFeatures: [] },
  { level: 22, title: 'Whale', xpRequired: 49000, unlocksFeatures: [] },
  { level: 23, title: 'Oracle', xpRequired: 58000, unlocksFeatures: [] },
  { level: 24, title: 'Titan', xpRequired: 68000, unlocksFeatures: [] },
  { level: 25, title: 'Wall Street Legend', xpRequired: 80000, unlocksFeatures: ['prestige_mode'] },
];

export function getLevelForXP(xp: number): LevelDefinition {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.xpRequired) {
      current = level;
    } else {
      break;
    }
  }
  return current;
}

export function getXPToNextLevel(xp: number): number {
  const currentLevel = getLevelForXP(xp);
  const nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1);
  if (!nextLevel) return 0;
  return nextLevel.xpRequired - xp;
}

export function getXPProgress(xp: number): number {
  const currentLevel = getLevelForXP(xp);
  const nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1);
  if (!nextLevel) return 1;
  const levelXP = xp - currentLevel.xpRequired;
  const levelRange = nextLevel.xpRequired - currentLevel.xpRequired;
  return levelXP / levelRange;
}
