import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock uuid
vi.mock('uuid', () => ({
  v4: () => 'test-player-uuid-' + Math.random().toString(36).slice(2, 8),
}));

// Mock analytics
vi.mock('@/lib/analytics', () => ({
  trackEvent: vi.fn(),
  trackTrade: vi.fn(),
  trackAchievementUnlocked: vi.fn(),
}));

import { usePlayerStore } from '../usePlayerStore';

describe('usePlayerStore', () => {
  beforeEach(() => {
    usePlayerStore.setState({
      profile: {
        id: 'test-id',
        displayName: 'New Investor',
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        title: 'Beginner Investor',
        totalTradesExecuted: 0,
        scenariosCompleted: 0,
        bestScenarioScores: {},
        achievements: [],
        dailyChallenges: [],
        createdAt: Date.now(),
      },
      leaderboard: [],
      xpHistory: [],
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: '',
      streakFreezes: 1,
    });
  });

  // ----- awardXP -----
  describe('awardXP', () => {
    it('increases XP correctly', () => {
      usePlayerStore.getState().awardXP(50, 'test');
      expect(usePlayerStore.getState().profile.xp).toBe(50);
    });

    it('accumulates XP across multiple awards', () => {
      usePlayerStore.getState().awardXP(30, 'first');
      usePlayerStore.getState().awardXP(70, 'second');
      expect(usePlayerStore.getState().profile.xp).toBe(100);
    });
  });

  // ----- Level auto-update -----
  describe('level updates', () => {
    it('automatically updates level when XP crosses threshold', () => {
      // Level 2 requires 100 XP
      usePlayerStore.getState().awardXP(100, 'level up');
      const { profile } = usePlayerStore.getState();
      expect(profile.level).toBe(2);
      expect(profile.title).toBe('Novice Trader');
    });

    it('jumps multiple levels when XP is large enough', () => {
      // Level 3 requires 250 XP
      usePlayerStore.getState().awardXP(250, 'big award');
      const { profile } = usePlayerStore.getState();
      expect(profile.level).toBe(3);
      expect(profile.title).toBe('Apprentice Trader');
    });

    it('stays at level 1 when below threshold', () => {
      usePlayerStore.getState().awardXP(50, 'small');
      expect(usePlayerStore.getState().profile.level).toBe(1);
    });
  });

  // ----- XP history -----
  describe('XP history', () => {
    it('records transactions', () => {
      usePlayerStore.getState().awardXP(25, 'trade reward');
      usePlayerStore.getState().awardXP(50, 'scenario bonus');

      const { xpHistory } = usePlayerStore.getState();
      expect(xpHistory.length).toBe(2);
      expect(xpHistory[0].amount).toBe(25);
      expect(xpHistory[0].reason).toBe('trade reward');
      expect(xpHistory[1].amount).toBe(50);
      expect(xpHistory[1].reason).toBe('scenario bonus');
    });

    it('records timestamp', () => {
      const before = Date.now();
      usePlayerStore.getState().awardXP(10, 'test');
      const { xpHistory } = usePlayerStore.getState();
      expect(xpHistory[0].timestamp).toBeGreaterThanOrEqual(before);
    });
  });

  // ----- Streak -----
  describe('checkStreak', () => {
    it('increments when last active was yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      usePlayerStore.setState({
        lastActiveDate: yesterdayStr,
        currentStreak: 5,
        longestStreak: 10,
      });

      usePlayerStore.getState().checkStreak();

      const state = usePlayerStore.getState();
      expect(state.currentStreak).toBe(6);
      expect(state.longestStreak).toBe(10); // stays at max
    });

    it('updates longestStreak when current surpasses it', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      usePlayerStore.setState({
        lastActiveDate: yesterdayStr,
        currentStreak: 10,
        longestStreak: 10,
      });

      usePlayerStore.getState().checkStreak();
      expect(usePlayerStore.getState().longestStreak).toBe(11);
    });

    it('resets when more than 1 day gap and no streak freezes', () => {
      const twoDaysAgo = new Date();
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 3);
      const twoDaysAgoStr = twoDaysAgo.toISOString().split('T')[0];

      usePlayerStore.setState({
        lastActiveDate: twoDaysAgoStr,
        currentStreak: 5,
        streakFreezes: 0,
      });

      usePlayerStore.getState().checkStreak();

      expect(usePlayerStore.getState().currentStreak).toBe(1);
    });

    it('streak freeze prevents reset on gap', () => {
      const twoDaysAgo = new Date();
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
      const twoDaysAgoStr = twoDaysAgo.toISOString().split('T')[0];

      usePlayerStore.setState({
        lastActiveDate: twoDaysAgoStr,
        currentStreak: 5,
        streakFreezes: 1,
      });

      usePlayerStore.getState().checkStreak();

      const state = usePlayerStore.getState();
      expect(state.currentStreak).toBe(6); // Preserved + incremented
      expect(state.streakFreezes).toBe(0); // Freeze consumed
    });

    it('does nothing if already active today', () => {
      const today = new Date().toISOString().split('T')[0];

      usePlayerStore.setState({
        lastActiveDate: today,
        currentStreak: 3,
      });

      usePlayerStore.getState().checkStreak();
      expect(usePlayerStore.getState().currentStreak).toBe(3);
    });

    it('sets streak to 1 on first ever login', () => {
      usePlayerStore.setState({ lastActiveDate: '', currentStreak: 0 });

      usePlayerStore.getState().checkStreak();
      expect(usePlayerStore.getState().currentStreak).toBe(1);
    });
  });

  // ----- Achievement unlock -----
  describe('unlockAchievement', () => {
    it('adds to achievements array', () => {
      usePlayerStore.getState().unlockAchievement('first-trade', 'Executed first trade');

      const { profile } = usePlayerStore.getState();
      expect(profile.achievements.length).toBe(1);
      expect(profile.achievements[0].achievementId).toBe('first-trade');
      expect(profile.achievements[0].context).toBe('Executed first trade');
    });

    it('does not duplicate achievements', () => {
      usePlayerStore.getState().unlockAchievement('first-trade');
      usePlayerStore.getState().unlockAchievement('first-trade');

      const { profile } = usePlayerStore.getState();
      expect(profile.achievements.length).toBe(1);
    });

    it('can unlock multiple different achievements', () => {
      usePlayerStore.getState().unlockAchievement('first-trade');
      usePlayerStore.getState().unlockAchievement('ten-trades');

      const { profile } = usePlayerStore.getState();
      expect(profile.achievements.length).toBe(2);
    });
  });

  // ----- Profile initialization -----
  describe('initProfile', () => {
    it('initializes with given name and defaults', () => {
      usePlayerStore.getState().initProfile('TestUser');

      const { profile } = usePlayerStore.getState();
      expect(profile.displayName).toBe('TestUser');
      expect(profile.level).toBe(1);
      expect(profile.xp).toBe(0);
    });

    it('only updates name if profile has existing progress', () => {
      usePlayerStore.getState().awardXP(50, 'test');
      usePlayerStore.getState().initProfile('NewName');

      const { profile } = usePlayerStore.getState();
      expect(profile.displayName).toBe('NewName');
      expect(profile.xp).toBe(50); // Preserved
    });
  });
});
