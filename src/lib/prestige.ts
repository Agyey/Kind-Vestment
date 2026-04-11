// E4-S10: Prestige System — reset to level 1, keep achievements, earn prestige stars

export interface PrestigeReward {
  prestigeLevel: number;
  name: string;
  description: string;
  cosmetic: string; // emoji or accessory id
}

const PRESTIGE_REWARDS: PrestigeReward[] = [
  { prestigeLevel: 1, name: 'Bronze Star', description: 'Your first prestige — a mark of dedication', cosmetic: '⭐' },
  { prestigeLevel: 2, name: 'Silver Star', description: 'Twice the journey, twice the wisdom', cosmetic: '🌟' },
  { prestigeLevel: 3, name: 'Gold Star', description: 'Three times a legend', cosmetic: '💫' },
  { prestigeLevel: 4, name: 'Platinum Star', description: 'Beyond the ordinary', cosmetic: '✨' },
  { prestigeLevel: 5, name: 'Diamond Star', description: 'Unbreakable dedication', cosmetic: '💎' },
  { prestigeLevel: 6, name: 'Obsidian Star', description: 'Forged in the darkest markets', cosmetic: '🖤' },
  { prestigeLevel: 7, name: 'Cosmic Star', description: 'Trading across galaxies', cosmetic: '🌌' },
  { prestigeLevel: 8, name: 'Ethereal Star', description: 'Transcending mortal markets', cosmetic: '👻' },
  { prestigeLevel: 9, name: 'Inferno Star', description: 'Burning with market mastery', cosmetic: '🔥' },
  { prestigeLevel: 10, name: 'Legendary Star', description: 'The ultimate prestige — Wall Street immortal', cosmetic: '👑' },
];

/** Minimum level required to prestige */
export const PRESTIGE_MIN_LEVEL = 25;

/** Check if a player can prestige */
export function canPrestige(level: number): boolean {
  return level >= PRESTIGE_MIN_LEVEL;
}

/** Get the rewards unlocked for a given prestige count */
export function getPrestigeRewards(prestigeCount: number): string[] {
  return PRESTIGE_REWARDS
    .filter((r) => r.prestigeLevel <= prestigeCount)
    .map((r) => r.cosmetic);
}

/** Get the specific reward for a prestige level */
export function getPrestigeRewardAt(prestigeLevel: number): PrestigeReward | undefined {
  return PRESTIGE_REWARDS.find((r) => r.prestigeLevel === prestigeLevel);
}

/** Get prestige star display string */
export function getPrestigeStars(prestigeCount: number): string {
  if (prestigeCount <= 0) return '';
  const stars = PRESTIGE_REWARDS
    .filter((r) => r.prestigeLevel <= prestigeCount)
    .map((r) => r.cosmetic);
  return stars.join('');
}

/** Max prestige levels available */
export const MAX_PRESTIGE = PRESTIGE_REWARDS.length;

/** Get XP bonus multiplier for prestige level */
export function getPrestigeXPMultiplier(prestigeCount: number): number {
  // Each prestige gives a 5% XP bonus, up to 50%
  return 1 + Math.min(prestigeCount, MAX_PRESTIGE) * 0.05;
}
