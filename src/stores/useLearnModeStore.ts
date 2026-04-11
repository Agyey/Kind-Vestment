import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LearnModeState {
  learnModeEnabled: boolean;
  dismissedTips: string[];

  toggleLearnMode: () => void;
  dismissTip: (id: string) => void;
  isTipDismissed: (id: string) => boolean;
}

export const useLearnModeStore = create<LearnModeState>()(
  persist(
    (set, get) => ({
      learnModeEnabled: false,
      dismissedTips: [],

      toggleLearnMode: () =>
        set((state) => ({ learnModeEnabled: !state.learnModeEnabled })),

      dismissTip: (id: string) =>
        set((state) => ({
          dismissedTips: state.dismissedTips.includes(id)
            ? state.dismissedTips
            : [...state.dismissedTips, id],
        })),

      isTipDismissed: (id: string) => get().dismissedTips.includes(id),
    }),
    { name: 'kind-invest-learn-mode' },
  ),
);
