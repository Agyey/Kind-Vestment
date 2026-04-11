// E4-S09: Season Pass — Season system with 30 reward levels

export type SeasonRewardType = 'xp' | 'badge' | 'accessory' | 'title';

export interface SeasonReward {
  level: number;
  name: string;
  description: string;
  type: SeasonRewardType;
  value: string; // XP amount, badge emoji, accessory id, or title string
}

export interface Season {
  id: string;
  name: string;
  theme: string;
  startDate: string; // ISO date
  endDate: string;
  rewards: SeasonReward[];
}

// ── Season 1: Origins — 30 reward levels ──

const SEASON_1_REWARDS: SeasonReward[] = [
  { level: 1, name: 'Welcome Bonus', description: 'A warm start to the season', type: 'xp', value: '100' },
  { level: 2, name: 'Seedling Badge', description: 'Every investor starts somewhere', type: 'badge', value: '🌱' },
  { level: 3, name: 'Quick Study', description: 'Extra XP to fuel your learning', type: 'xp', value: '150' },
  { level: 4, name: 'Bronze Shades', description: 'Cool shades for Vestor', type: 'accessory', value: 'bronze-shades' },
  { level: 5, name: 'Rookie Title', description: 'Wear it with pride', type: 'title', value: 'Season 1 Rookie' },
  { level: 6, name: 'Momentum Boost', description: 'Keep the streak going', type: 'xp', value: '200' },
  { level: 7, name: 'Chart Reader Badge', description: 'You have read the charts', type: 'badge', value: '📈' },
  { level: 8, name: 'Silver Scarf', description: 'A stylish scarf for Vestor', type: 'accessory', value: 'silver-scarf' },
  { level: 9, name: 'XP Cache', description: 'A stash of experience', type: 'xp', value: '250' },
  { level: 10, name: 'Rising Star Title', description: 'You are on the rise', type: 'title', value: 'Rising Star' },
  { level: 11, name: 'Analyst Badge', description: 'You think like an analyst', type: 'badge', value: '🔍' },
  { level: 12, name: 'Bonus XP', description: 'Mid-season boost', type: 'xp', value: '300' },
  { level: 13, name: 'Gold Top Hat', description: 'Fancy hat for Vestor', type: 'accessory', value: 'gold-tophat' },
  { level: 14, name: 'Diamond Hands Badge', description: 'You held through the dip', type: 'badge', value: '💎' },
  { level: 15, name: 'Veteran Title', description: 'Halfway there, veteran status earned', type: 'title', value: 'Season Veteran' },
  { level: 16, name: 'XP Windfall', description: 'A gust of experience', type: 'xp', value: '350' },
  { level: 17, name: 'Lightning Badge', description: 'Fast and decisive', type: 'badge', value: '⚡' },
  { level: 18, name: 'Neon Wings', description: 'Cyber wings for Vestor', type: 'accessory', value: 'neon-wings' },
  { level: 19, name: 'Knowledge Dump', description: 'A big chunk of XP', type: 'xp', value: '400' },
  { level: 20, name: 'Expert Title', description: 'You know your stuff', type: 'title', value: 'Market Expert' },
  { level: 21, name: 'Bull Badge', description: 'Always bullish', type: 'badge', value: '🐂' },
  { level: 22, name: 'Platinum Monocle', description: 'Distinguished eyewear for Vestor', type: 'accessory', value: 'platinum-monocle' },
  { level: 23, name: 'XP Jackpot', description: 'Lucky streak bonus', type: 'xp', value: '500' },
  { level: 24, name: 'Shield Badge', description: 'Risk manager extraordinaire', type: 'badge', value: '🛡️' },
  { level: 25, name: 'Champion Title', description: 'A title few earn', type: 'title', value: 'Season Champion' },
  { level: 26, name: 'Holographic Cape', description: 'A cape that shimmers in cyber light', type: 'accessory', value: 'holo-cape' },
  { level: 27, name: 'Massive XP Drop', description: 'End-season XP explosion', type: 'xp', value: '750' },
  { level: 28, name: 'Crown Badge', description: 'Royalty among traders', type: 'badge', value: '👑' },
  { level: 29, name: 'Cyber Armor', description: 'Full cyber armor set for Vestor', type: 'accessory', value: 'cyber-armor' },
  { level: 30, name: 'Legend Title', description: 'The ultimate season reward — you are a legend', type: 'title', value: 'Season 1 Legend' },
];

export const CURRENT_SEASON: Season = {
  id: 'season-1',
  name: 'Season 1: Origins',
  theme: 'cyberpunk-origins',
  startDate: '2026-01-01',
  endDate: '2026-06-30',
  rewards: SEASON_1_REWARDS,
};

// ── XP required per season level ──

const XP_PER_LEVEL = 500; // 500 season XP per level = 15,000 total for level 30

export function getSeasonProgress(seasonXP: number): {
  level: number;
  currentLevelXP: number;
  nextLevelXP: number;
  totalRewards: number;
  percentToNext: number;
} {
  const level = Math.min(30, Math.floor(seasonXP / XP_PER_LEVEL) + 1);
  const xpIntoCurrentLevel = seasonXP - (level - 1) * XP_PER_LEVEL;
  const nextLevelXP = XP_PER_LEVEL;
  const totalRewards = Math.min(level, CURRENT_SEASON.rewards.length);
  const percentToNext = level >= 30 ? 100 : (xpIntoCurrentLevel / nextLevelXP) * 100;

  return {
    level,
    currentLevelXP: xpIntoCurrentLevel,
    nextLevelXP,
    totalRewards,
    percentToNext,
  };
}

/** Days remaining in the current season */
export function getSeasonDaysRemaining(): number {
  const end = new Date(CURRENT_SEASON.endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

/** Get reward type icon */
export function getRewardTypeIcon(type: SeasonRewardType): string {
  switch (type) {
    case 'xp': return '✨';
    case 'badge': return '🏅';
    case 'accessory': return '🎭';
    case 'title': return '🏷️';
  }
}
