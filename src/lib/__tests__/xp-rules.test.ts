import { describe, it, expect } from 'vitest';
import {
  calculateXP,
  getStreakMultiplier,
  getDifficultyMultiplier,
  XP_AWARDS,
} from '../xp-rules';

describe('getStreakMultiplier', () => {
  it('returns 1.0 for streaks below 7', () => {
    expect(getStreakMultiplier(0)).toBe(1.0);
    expect(getStreakMultiplier(6)).toBe(1.0);
  });

  it('returns 1.25 for 7-day streak', () => {
    expect(getStreakMultiplier(7)).toBe(1.25);
  });

  it('returns 1.5 for 30-day streak', () => {
    expect(getStreakMultiplier(30)).toBe(1.5);
  });

  it('returns 2.0 for 100+ day streak', () => {
    expect(getStreakMultiplier(100)).toBe(2.0);
    expect(getStreakMultiplier(365)).toBe(2.0);
  });
});

describe('getDifficultyMultiplier', () => {
  it('returns correct multipliers', () => {
    expect(getDifficultyMultiplier('easy')).toBe(1.0);
    expect(getDifficultyMultiplier('medium')).toBe(1.5);
    expect(getDifficultyMultiplier('hard')).toBe(2.0);
  });
});

describe('calculateXP', () => {
  it('returns base XP for simple actions', () => {
    expect(calculateXP('trade_executed')).toBe(XP_AWARDS.trade_executed);
    expect(calculateXP('first_trade')).toBe(50);
    expect(calculateXP('daily_login')).toBe(15);
  });

  it('returns 0 for unknown actions', () => {
    expect(calculateXP('nonexistent_action')).toBe(0);
  });

  it('returns 0 for achievement_unlocked (uses own reward)', () => {
    expect(calculateXP('achievement_unlocked')).toBe(0);
  });

  it('applies streak multiplier', () => {
    // trade_executed = 10 XP, 7-day streak = 1.25x
    expect(calculateXP('trade_executed', { streak: 7 })).toBe(13); // 10 * 1.25 = 12.5, rounded = 13
  });

  it('applies difficulty multiplier', () => {
    // daily_login = 15 XP, hard = 2.0x
    expect(calculateXP('daily_login', { difficulty: 'hard' })).toBe(30);
  });

  it('applies grade multiplier', () => {
    // scenario_completed_medium = 150 XP, S grade = 2.0x
    expect(calculateXP('scenario_completed_medium', { grade: 'S' })).toBe(300);
  });

  it('stacks all multipliers', () => {
    // trade_executed = 10 XP
    // streak 30 = 1.5x, hard = 2.0x, grade A = 1.5x
    // 10 * 1.5 * 2.0 * 1.5 = 45
    expect(calculateXP('trade_executed', {
      streak: 30,
      difficulty: 'hard',
      grade: 'A',
    })).toBe(45);
  });

  it('applies F grade multiplier (0.5x)', () => {
    expect(calculateXP('scenario_completed_easy', { grade: 'F' })).toBe(25); // 50 * 0.5
  });
});
