import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LeagueTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master' | 'Legend';

export const LEAGUE_TIERS: { tier: LeagueTier; minXP: number; color: string }[] = [
  { tier: 'Bronze', minXP: 0, color: '#cd7f32' },
  { tier: 'Silver', minXP: 500, color: '#c0c0c0' },
  { tier: 'Gold', minXP: 1500, color: '#ffd700' },
  { tier: 'Platinum', minXP: 3500, color: '#e5e4e2' },
  { tier: 'Diamond', minXP: 7000, color: '#b9f2ff' },
  { tier: 'Master', minXP: 15000, color: '#ff6b6b' },
  { tier: 'Legend', minXP: 30000, color: '#ff00ff' },
];

interface LeaderboardEntry {
  userId: string;
  name: string;
  xp: number;
  rank: number;
}

interface LeagueState {
  currentLeague: LeagueTier;
  leagueXP: number;
  weeklyRank: number;
  weeklyXP: number;
  weekResetAt: number;
  weeklyLeaderboard: LeaderboardEntry[];

  addLeagueXP: (amount: number) => void;
  checkPromotion: () => void;
  resetWeekly: () => void;
}

function getLeagueTier(xp: number): LeagueTier {
  let tier: LeagueTier = 'Bronze';
  for (const t of LEAGUE_TIERS) {
    if (xp >= t.minXP) tier = t.tier;
  }
  return tier;
}

function generateLeaderboard(): LeaderboardEntry[] {
  const names = ['AlphaTrader', 'BullishBear', 'CryptoKing', 'DividendDiva', 'EarningsEagle', 'FundFlow', 'GrowthGuru', 'HedgeFox', 'IndexIvy', 'JadeInvestor', 'KineticKap', 'LongHodl', 'MomentumMax', 'NanoNest', 'OmegaOps', 'PivotPro', 'QuantQueen', 'RiskRider', 'SwingStreet', 'TrendTitan'];
  return names.map((name, i) => ({
    userId: `user-${i}`,
    name,
    xp: Math.floor(Math.random() * 800) + 100,
    rank: i + 1,
  })).sort((a, b) => b.xp - a.xp).map((e, i) => ({ ...e, rank: i + 1 }));
}

export const useLeagueStore = create<LeagueState>()(
  persist(
    (set, get) => ({
      currentLeague: 'Bronze',
      leagueXP: 0,
      weeklyRank: 12,
      weeklyXP: 0,
      weekResetAt: Date.now() + 7 * 24 * 3600000,
      weeklyLeaderboard: generateLeaderboard(),

      addLeagueXP: (amount) => {
        set((s) => ({
          leagueXP: s.leagueXP + amount,
          weeklyXP: s.weeklyXP + amount,
        }));
        get().checkPromotion();
      },

      checkPromotion: () => {
        const { leagueXP } = get();
        const newTier = getLeagueTier(leagueXP);
        set({ currentLeague: newTier });
      },

      resetWeekly: () => set({
        weeklyXP: 0,
        weeklyRank: 12,
        weekResetAt: Date.now() + 7 * 24 * 3600000,
        weeklyLeaderboard: generateLeaderboard(),
      }),
    }),
    { name: 'kindvest-leagues' },
  ),
);
