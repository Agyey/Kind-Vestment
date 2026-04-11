import { create } from 'zustand';
import { persist } from 'zustand/middleware';
const generateId = () => crypto.randomUUID();
import type {
  PlayerProfile,
  LeaderboardEntry,
  UnlockedAchievement,
} from '@/types';
import { getLevelForXP, getXPToNextLevel } from '@/data/levels';
import { calculateXP, type XPContext } from '@/lib/xp-rules';
import { trackEvent, trackAchievementUnlocked } from '@/lib/analytics';

// ---- XP transaction record ----
export interface XPTransaction {
  amount: number;
  reason: string;
  timestamp: number;
}

interface PlayerState {
  profile: PlayerProfile;
  leaderboard: LeaderboardEntry[];
  // E4-S01: XP transaction history
  xpHistory: XPTransaction[];
  // E4-S05: Streak tracking
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  streakFreezes: number;

  initProfile: (name: string) => void;
  awardXP: (amount: number, reason?: string) => void;
  awardXPForAction: (action: string, reason: string, context?: XPContext) => number;
  unlockAchievement: (achievementId: string, context?: string) => void;
  completeDailyChallenge: (id: string) => void;
  addLeaderboardEntry: (entry: LeaderboardEntry) => void;
  checkLevelUp: () => void;
  checkStreak: () => void;
  useStreakFreeze: () => boolean;
  addStreakFreeze: (count?: number) => void;
}

function createDefaultProfile(): PlayerProfile {
  return {
    id: generateId(),
    displayName: 'New Investor',
    level: 1,
    xp: 0,
    xpToNextLevel: getXPToNextLevel(0),
    title: 'Beginner Investor',
    totalTradesExecuted: 0,
    scenariosCompleted: 0,
    bestScenarioScores: {},
    achievements: [],
    dailyChallenges: [],
    createdAt: Date.now(),
  };
}

function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      profile: createDefaultProfile(),
      leaderboard: [],
      xpHistory: [],
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: '',
      streakFreezes: 1,

      initProfile: (name: string) => {
        const existing = get().profile;
        // If a profile already exists with non-default data, update name only
        if (existing.xp > 0 || existing.totalTradesExecuted > 0) {
          set({
            profile: {
              ...existing,
              displayName: name,
            },
          });
          return;
        }

        set({
          profile: {
            ...createDefaultProfile(),
            displayName: name,
          },
        });
      },

      awardXP: (amount: number, reason?: string) => {
        const profile = get().profile;
        const newXP = profile.xp + amount;
        const levelDef = getLevelForXP(newXP);

        const transaction: XPTransaction = {
          amount,
          reason: reason ?? 'Unknown',
          timestamp: Date.now(),
        };

        set({
          profile: {
            ...profile,
            xp: newXP,
            level: levelDef.level,
            title: levelDef.title,
            xpToNextLevel: getXPToNextLevel(newXP),
          },
          xpHistory: [...get().xpHistory, transaction],
        });

        trackEvent('xp_earned', { amount });
      },

      awardXPForAction: (action: string, reason: string, context?: XPContext): number => {
        const amount = calculateXP(action, context);
        if (amount > 0) {
          get().awardXP(amount, reason);
        }
        return amount;
      },

      unlockAchievement: (achievementId: string, context?: string) => {
        const profile = get().profile;

        // Don't unlock duplicates
        if (profile.achievements.some((a) => a.achievementId === achievementId))
          return;

        const unlock: UnlockedAchievement = {
          achievementId,
          unlockedAt: Date.now(),
          context,
        };

        set({
          profile: {
            ...profile,
            achievements: [...profile.achievements, unlock],
          },
        });

        trackAchievementUnlocked(achievementId, context ?? achievementId);
      },

      completeDailyChallenge: (id: string) => {
        const profile = get().profile;
        const updated = profile.dailyChallenges.map((dc) =>
          dc.id === id && !dc.completed
            ? { ...dc, completed: true, completedAt: Date.now() }
            : dc,
        );

        const challenge = updated.find((dc) => dc.id === id);
        const xpReward = challenge?.completed ? challenge.xpReward : 0;

        set({
          profile: {
            ...profile,
            dailyChallenges: updated,
          },
        });

        // Award XP for completed challenge
        if (xpReward > 0) {
          get().awardXP(xpReward, `Daily challenge: ${id}`);
        }
      },

      addLeaderboardEntry: (entry: LeaderboardEntry) => {
        set({
          leaderboard: [...get().leaderboard, entry].sort(
            (a, b) => b.score - a.score,
          ),
        });
      },

      checkLevelUp: () => {
        const profile = get().profile;
        const levelDef = getLevelForXP(profile.xp);

        if (levelDef.level !== profile.level) {
          set({
            profile: {
              ...profile,
              level: levelDef.level,
              title: levelDef.title,
              xpToNextLevel: getXPToNextLevel(profile.xp),
            },
          });
        }
      },

      // E4-S05: Streak tracking
      checkStreak: () => {
        const today = getTodayDateString();
        const yesterday = getYesterdayDateString();
        const { lastActiveDate, currentStreak, longestStreak, streakFreezes } = get();

        if (lastActiveDate === today) {
          // Already active today — no change
          return;
        }

        if (lastActiveDate === yesterday) {
          // Consecutive day — increment streak
          const newStreak = currentStreak + 1;
          set({
            currentStreak: newStreak,
            longestStreak: Math.max(longestStreak, newStreak),
            lastActiveDate: today,
          });
        } else if (lastActiveDate === '') {
          // First ever login
          set({
            currentStreak: 1,
            longestStreak: Math.max(longestStreak, 1),
            lastActiveDate: today,
          });
        } else {
          // Missed at least one day
          if (streakFreezes > 0) {
            // Use a streak freeze to preserve streak
            const newStreak = currentStreak + 1;
            set({
              currentStreak: newStreak,
              longestStreak: Math.max(longestStreak, newStreak),
              lastActiveDate: today,
              streakFreezes: streakFreezes - 1,
            });
          } else {
            // Streak broken — reset
            set({
              currentStreak: 1,
              lastActiveDate: today,
            });
          }
        }
      },

      useStreakFreeze: (): boolean => {
        const { streakFreezes } = get();
        if (streakFreezes <= 0) return false;
        set({ streakFreezes: streakFreezes - 1 });
        return true;
      },

      addStreakFreeze: (count: number = 1) => {
        set({ streakFreezes: get().streakFreezes + count });
      },
    }),
    {
      name: 'kind-invest-player',
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          return {
            profile: createDefaultProfile(),
            leaderboard: [],
            xpHistory: [],
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: '',
            streakFreezes: 1,
          };
        }
        return persistedState as PlayerState;
      },
    },
  ),
);
