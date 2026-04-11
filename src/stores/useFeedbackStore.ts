import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/* ─── Types ────────────────────────────────────────────── */
export interface FeedbackItem {
  text: string;
  mood: string;
  timestamp: number;
  page: string;
  userAgent: string;
}

interface FeedbackState {
  feedbackItems: FeedbackItem[];
  addFeedback: (item: FeedbackItem) => void;
  getFeedback: () => FeedbackItem[];
  clearFeedback: () => void;
}

/* ─── Store ────────────────────────────────────────────── */
export const useFeedbackStore = create<FeedbackState>()(
  persist(
    (set, get) => ({
      feedbackItems: [],

      addFeedback: (item) => {
        set((s) => ({ feedbackItems: [...s.feedbackItems, item] }));
      },

      getFeedback: () => get().feedbackItems,

      clearFeedback: () => set({ feedbackItems: [] }),
    }),
    {
      name: 'kind-vest-feedback',
    },
  ),
);
