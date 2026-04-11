import type { ScenarioDefinition } from '@/types';

// ---- Difficulty Modifier Types ----
export type DifficultyModifier = 'easy' | 'normal' | 'hard' | 'expert' | 'ironman';

export interface ModifierConfig {
  label: string;
  description: string;
  speedMultiplier: number;
  cashMultiplier: number;
  showCoachHints: boolean;
  showFundamentals: boolean;
  canPause: boolean;
  canRetry: boolean;
  canUndo: boolean;
  color: string;
}

export const MODIFIER_CONFIGS: Record<DifficultyModifier, ModifierConfig> = {
  easy: {
    label: 'Easy Mode',
    description: 'Slower speed, more coach hints, +50% starting cash',
    speedMultiplier: 2,
    cashMultiplier: 1.5,
    showCoachHints: true,
    showFundamentals: true,
    canPause: true,
    canRetry: true,
    canUndo: true,
    color: 'text-green-400',
  },
  normal: {
    label: 'Normal Mode',
    description: 'Default settings for a balanced experience',
    speedMultiplier: 1,
    cashMultiplier: 1,
    showCoachHints: true,
    showFundamentals: true,
    canPause: true,
    canRetry: true,
    canUndo: true,
    color: 'text-cyan-400',
  },
  hard: {
    label: 'Hard Mode',
    description: 'Faster speed, no coach hints, -25% starting cash',
    speedMultiplier: 0.5,
    cashMultiplier: 0.75,
    showCoachHints: false,
    showFundamentals: true,
    canPause: true,
    canRetry: true,
    canUndo: false,
    color: 'text-orange-400',
  },
  expert: {
    label: 'Expert Mode',
    description: 'Fastest speed, no hints, no fundamentals, reduced cash',
    speedMultiplier: 0.25,
    cashMultiplier: 0.5,
    showCoachHints: false,
    showFundamentals: false,
    canPause: true,
    canRetry: true,
    canUndo: false,
    color: 'text-red-400',
  },
  ironman: {
    label: 'Iron Man',
    description: 'Cannot pause, one chance only, no undo. True test of skill.',
    speedMultiplier: 0.5,
    cashMultiplier: 0.75,
    showCoachHints: false,
    showFundamentals: false,
    canPause: false,
    canRetry: false,
    canUndo: false,
    color: 'text-purple-400',
  },
};

/**
 * Apply a difficulty modifier to a scenario definition.
 * Returns a new ScenarioDefinition with adjusted parameters.
 * The original scenario is NOT mutated.
 */
export function applyModifier(
  scenario: ScenarioDefinition,
  modifier: DifficultyModifier,
): ScenarioDefinition {
  const config = MODIFIER_CONFIGS[modifier];

  // Adjust time step: lower multiplier = faster (less time per step)
  const adjustedTimeStep = Math.max(
    0.25,
    scenario.timeStepSeconds * config.speedMultiplier,
  );

  // Adjust starting cash
  const adjustedCash = Math.round(scenario.startingCash * config.cashMultiplier);

  // Strip coach messages if hints are disabled
  const coachMessages = config.showCoachHints ? scenario.coachMessages : undefined;

  // Strip fundamentals if hidden
  const fundamentalsSnapshots = config.showFundamentals
    ? scenario.fundamentalsSnapshots
    : undefined;

  return {
    ...scenario,
    timeStepSeconds: adjustedTimeStep,
    startingCash: adjustedCash,
    coachMessages,
    fundamentalsSnapshots,
  };
}

/**
 * Get the modifier configuration for a given modifier key.
 */
export function getModifierConfig(modifier: DifficultyModifier): ModifierConfig {
  return MODIFIER_CONFIGS[modifier];
}

/**
 * List all available modifiers with their configs.
 */
export function getAllModifiers(): Array<{ key: DifficultyModifier; config: ModifierConfig }> {
  return (Object.entries(MODIFIER_CONFIGS) as [DifficultyModifier, ModifierConfig][]).map(
    ([key, config]) => ({ key, config }),
  );
}
