import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type {
  PlayerProfile,
  LeaderboardEntry,
  UnlockedAchievement,
} from '@/types';
import { getLevelForXP, getXPToNextLevel } from '@/data/levels';

interface PlayerState {
  profile: PlayerProfile;
  leaderboard: LeaderboardEntry[];

  initProfile: (name: string) => void;
  awardXP: (amount: number, reason?: string) => void;
  unlockAchievement: (achievementId: string, context?: string) => void;
  completeDailyChallenge: (id: string) => void;
  addLeaderboardEntry: (entry: LeaderboardEntry) => void;
  checkLevelUp: () => void;
}

function createDefaultProfile(): PlayerProfile {
  return {
    id: uuidv4(),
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

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      profile: createDefaultProfile(),
      leaderboard: [],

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

      awardXP: (amount: number, _reason?: string) => {
        const profile = get().profile;
        const newXP = profile.xp + amount;
        const levelDef = getLevelForXP(newXP);

        set({
          profile: {
            ...profile,
            xp: newXP,
            level: levelDef.level,
            title: levelDef.title,
            xpToNextLevel: getXPToNextLevel(newXP),
          },
        });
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
    }),
    { name: 'kind-invest-player' },
  ),
);
