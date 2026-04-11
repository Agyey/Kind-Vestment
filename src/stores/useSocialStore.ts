import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface MockUser {
  id: string;
  name: string;
  avatar: string;
  level: number;
  title: string;
  returnPercent: number;
  winRate: number;
  tradeCount: number;
  followers: number;
}

const AVATARS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
const NAMES = [
  'AlphaTrader', 'BullishBear', 'CryptoKing', 'DividendDiva', 'EarningsEagle',
  'FundFlow', 'GrowthGuru', 'HedgeFox', 'IndexIvy', 'JadeInvestor',
  'KineticKap', 'LongHodl', 'MomentumMax', 'NanoNest', 'OmegaOps',
  'PivotPro', 'QuantQueen', 'RiskRider', 'SwingStreet', 'TrendTitan',
];
const TITLES = ['Apprentice', 'Trader', 'Analyst', 'Fund Manager', 'Market Maker', 'Whale'];

export const MOCK_USERS: MockUser[] = NAMES.map((name, i) => ({
  id: `user-${i}`,
  name,
  avatar: AVATARS[i],
  level: Math.floor(Math.random() * 30) + 5,
  title: TITLES[Math.floor(Math.random() * TITLES.length)],
  returnPercent: Math.round((Math.random() * 80 - 20) * 10) / 10,
  winRate: Math.round((50 + Math.random() * 40) * 10) / 10,
  tradeCount: Math.floor(Math.random() * 500) + 20,
  followers: Math.floor(Math.random() * 5000),
}));

interface SocialState {
  following: string[];
  followers: string[];
  blockedUsers: string[];
  mutedUsers: string[];
  follow: (userId: string) => void;
  unfollow: (userId: string) => void;
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
  muteUser: (userId: string) => void;
  unmuteUser: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
}

export const useSocialStore = create<SocialState>()(
  persist(
    (set, get) => ({
      following: ['user-0', 'user-3', 'user-7'],
      followers: ['user-1', 'user-5', 'user-12'],
      blockedUsers: [],
      mutedUsers: [],

      follow: (userId) => set((s) => ({
        following: s.following.includes(userId) ? s.following : [...s.following, userId],
      })),

      unfollow: (userId) => set((s) => ({
        following: s.following.filter((id) => id !== userId),
      })),

      blockUser: (userId) => set((s) => ({
        blockedUsers: s.blockedUsers.includes(userId) ? s.blockedUsers : [...s.blockedUsers, userId],
        following: s.following.filter((id) => id !== userId),
      })),

      unblockUser: (userId) => set((s) => ({
        blockedUsers: s.blockedUsers.filter((id) => id !== userId),
      })),

      muteUser: (userId) => set((s) => ({
        mutedUsers: s.mutedUsers.includes(userId) ? s.mutedUsers : [...s.mutedUsers, userId],
      })),

      unmuteUser: (userId) => set((s) => ({
        mutedUsers: s.mutedUsers.filter((id) => id !== userId),
      })),

      isFollowing: (userId) => get().following.includes(userId),
    }),
    { name: 'kindvest-social' },
  ),
);
