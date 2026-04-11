// E4-S02: Feature gating based on player level

import { LEVELS } from '@/data/levels';

// ---- Feature -> required level mapping (built from LEVELS data) ----
const FEATURE_LEVEL_MAP: Record<string, number> = {};

for (const level of LEVELS) {
  if (level.unlocksFeatures) {
    for (const feature of level.unlocksFeatures) {
      if (!FEATURE_LEVEL_MAP[feature]) {
        FEATURE_LEVEL_MAP[feature] = level.level;
      }
    }
  }
}

// ---- Human-readable feature names ----
const FEATURE_NAMES: Record<string, string> = {
  basic_market_orders: 'Basic Market Orders',
  watchlists: 'Watchlists',
  limit_orders: 'Limit Orders',
  indicator_overlays: 'Indicator Overlays',
  short_selling: 'Short Selling',
  hard_scenarios: 'Hard Scenarios',
  drawing_tools: 'Drawing Tools',
  options_trading: 'Options Trading',
  margin_trading: 'Margin Trading',
  advanced_analytics: 'Advanced Analytics',
  custom_scenario_builder: 'Custom Scenario Builder',
  all_features: 'All Features',
  prestige_mode: 'Prestige Mode',
};

/**
 * Check if a feature is unlocked for a given player level.
 * Level 20 unlocks 'all_features', granting access to everything.
 */
export function isFeatureUnlocked(feature: string, playerLevel: number): boolean {
  // Level 20+ has all features unlocked
  if (playerLevel >= 20) return true;

  const required = FEATURE_LEVEL_MAP[feature];
  if (required === undefined) {
    // Unknown feature — default to unlocked
    return true;
  }
  return playerLevel >= required;
}

/**
 * Get the level required to unlock a feature.
 * Returns 0 if the feature is unknown (always unlocked).
 */
export function getRequiredLevel(feature: string): number {
  return FEATURE_LEVEL_MAP[feature] ?? 0;
}

/**
 * Get a human-readable locked message for a feature.
 */
export function getLockedMessage(feature: string): string {
  const required = FEATURE_LEVEL_MAP[feature];
  const name = FEATURE_NAMES[feature] ?? feature;
  if (required === undefined) {
    return `${name} is available.`;
  }
  return `Reach Level ${required} to unlock ${name}`;
}

/**
 * Get all features and their unlock status for a given level.
 */
export function getAllFeatureGates(playerLevel: number): { feature: string; name: string; requiredLevel: number; unlocked: boolean }[] {
  return Object.entries(FEATURE_LEVEL_MAP).map(([feature, requiredLevel]) => ({
    feature,
    name: FEATURE_NAMES[feature] ?? feature,
    requiredLevel,
    unlocked: isFeatureUnlocked(feature, playerLevel),
  }));
}
