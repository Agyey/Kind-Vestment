import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TutorialState {
  isActive: boolean;
  currentStepIndex: number;
  completedSteps: string[];
  isTutorialCompleted: boolean;

  startTutorial: () => void;
  advanceStep: (totalSteps: number, currentStepId: string) => void;
  completeStep: (stepId: string) => void;
  exitTutorial: () => void;
  resetTutorial: () => void;
}

export const useTutorialStore = create<TutorialState>()(
  persist(
    (set) => ({
      isActive: false,
      currentStepIndex: 0,
      completedSteps: [],
      isTutorialCompleted: false,

      startTutorial: () =>
        set({
          isActive: true,
          currentStepIndex: 0,
          completedSteps: [],
          isTutorialCompleted: false,
        }),

      advanceStep: (totalSteps: number, currentStepId: string) =>
        set((state) => {
          const newCompleted = state.completedSteps.includes(currentStepId)
            ? state.completedSteps
            : [...state.completedSteps, currentStepId];

          const nextIndex = state.currentStepIndex + 1;

          if (nextIndex >= totalSteps) {
            return {
              completedSteps: newCompleted,
              isTutorialCompleted: true,
              isActive: false,
              currentStepIndex: nextIndex,
            };
          }

          return {
            currentStepIndex: nextIndex,
            completedSteps: newCompleted,
          };
        }),

      completeStep: (stepId: string) =>
        set((state) => ({
          completedSteps: state.completedSteps.includes(stepId)
            ? state.completedSteps
            : [...state.completedSteps, stepId],
        })),

      exitTutorial: () => set({ isActive: false }),

      resetTutorial: () =>
        set({
          isActive: false,
          currentStepIndex: 0,
          completedSteps: [],
          isTutorialCompleted: false,
        }),
    }),
    { name: 'kind-invest-tutorial' },
  ),
);
