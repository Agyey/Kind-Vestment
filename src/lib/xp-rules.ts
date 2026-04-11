// E4-S01: XP Engine — award tables, multipliers, and calculation

export const XP_AWARDS: Record<string, number> = {
  trade_executed: 10,
  first_trade: 50,
  scenario_completed_easy: 50,
  scenario_completed_medium: 150,
  scenario_completed_hard: 300,
  scenario_completed_s_grade: 500,
  quiz_passed: 25,
  daily_login: 15,
  streak_7: 100,
  streak_30: 300,
  streak_100: 1000,
  lesson_completed: 30,
  achievement_unlocked: 0, // varies — use the achievement's own xpReward
  duel_won: 75,
  league_promotion: 200,
};

// ---- Streak multiplier ----
export function getStreakMultiplier(streak: number): number {
  if (streak >= 100) return 2.0;
  if (streak >= 30) return 1.5;
  if (streak >= 7) return 1.25;
  return 1.0;
}

// ---- Difficulty multiplier ----
export type Difficulty = 'easy' | 'medium' | 'hard';

export function getDifficultyMultiplier(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'hard':
      return 2.0;
    case 'medium':
      return 1.5;
    case 'easy':
    default:
      return 1.0;
  }
}

// ---- Grade multiplier (for scenarios) ----
function getGradeMultiplier(grade?: string): number {
  switch (grade) {
    case 'S':
      return 2.0;
    case 'A':
      return 1.5;
    case 'B':
      return 1.25;
    case 'C':
      return 1.0;
    case 'D':
      return 0.75;
    case 'F':
      return 0.5;
    default:
      return 1.0;
  }
}

// ---- Main XP calculation ----
export interface XPContext {
  streak?: number;
  difficulty?: Difficulty;
  grade?: string;
}

export function calculateXP(action: string, context?: XPContext): number {
  const baseXP = XP_AWARDS[action] ?? 0;
  if (baseXP === 0) return 0;

  let multiplier = 1.0;

  // Apply streak multiplier
  if (context?.streak) {
    multiplier *= getStreakMultiplier(context.streak);
  }

  // Apply difficulty multiplier
  if (context?.difficulty) {
    multiplier *= getDifficultyMultiplier(context.difficulty);
  }

  // Apply grade multiplier
  if (context?.grade) {
    multiplier *= getGradeMultiplier(context.grade);
  }

  return Math.round(baseXP * multiplier);
}
