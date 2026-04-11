// E5-S02: Adaptive Learning Path — persisted education progress store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LESSON_MODULES, ALL_LESSONS, getLessonsForModule } from '@/data/lessons';

interface EducationState {
  completedLessons: string[];
  quizScores: Record<string, number>; // lessonId -> score (0-100)
  currentModule: string;
  skillLevels: Record<string, number>; // moduleId -> skill level (0-100)
  assessmentComplete: boolean;

  completeLesson: (id: string, quizScore: number) => void;
  getRecommendedLesson: () => string | null;
  getModuleProgress: (moduleId: string) => { completed: number; total: number; averageScore: number };
  setCurrentModule: (moduleId: string) => void;
  resetProgress: () => void;
}

export const useEducationStore = create<EducationState>()(
  persist(
    (set, get) => ({
      completedLessons: [],
      quizScores: {},
      currentModule: LESSON_MODULES[0]?.id ?? 'investing-basics',
      skillLevels: {},
      assessmentComplete: false,

      completeLesson: (id: string, quizScore: number) => {
        const state = get();
        const lesson = ALL_LESSONS.find((l) => l.id === id);
        if (!lesson) return;

        const newCompleted = state.completedLessons.includes(id)
          ? state.completedLessons
          : [...state.completedLessons, id];

        const newScores = { ...state.quizScores, [id]: quizScore };

        // Update skill level for the module
        const moduleLessons = getLessonsForModule(lesson.moduleId);
        const completedInModule = moduleLessons.filter((l) => newCompleted.includes(l.id));
        const avgScore = completedInModule.length > 0
          ? completedInModule.reduce((sum, l) => sum + (newScores[l.id] ?? 0), 0) / completedInModule.length
          : 0;
        const moduleProgress = (completedInModule.length / moduleLessons.length) * 100;
        const skillLevel = Math.round((moduleProgress * 0.6) + (avgScore * 0.4));

        const newSkillLevels = { ...state.skillLevels, [lesson.moduleId]: skillLevel };

        // Check if all lessons in current module are done — advance to next module
        let newCurrentModule = state.currentModule;
        const currentModuleLessons = getLessonsForModule(state.currentModule);
        const allCurrentDone = currentModuleLessons.every((l) => newCompleted.includes(l.id));
        if (allCurrentDone) {
          const currentIdx = LESSON_MODULES.findIndex((m) => m.id === state.currentModule);
          if (currentIdx < LESSON_MODULES.length - 1) {
            newCurrentModule = LESSON_MODULES[currentIdx + 1].id;
          }
        }

        set({
          completedLessons: newCompleted,
          quizScores: newScores,
          skillLevels: newSkillLevels,
          currentModule: newCurrentModule,
          assessmentComplete: newCompleted.length >= ALL_LESSONS.length,
        });
      },

      getRecommendedLesson: (): string | null => {
        const state = get();
        const { completedLessons, quizScores, currentModule } = state;

        // 1. Find first uncompleted lesson in current module
        const currentModuleLessons = getLessonsForModule(currentModule);
        const nextInModule = currentModuleLessons.find((l) => !completedLessons.includes(l.id));
        if (nextInModule) return nextInModule.id;

        // 2. Check if there are lessons in next modules
        const currentIdx = LESSON_MODULES.findIndex((m) => m.id === currentModule);
        for (let i = currentIdx + 1; i < LESSON_MODULES.length; i++) {
          const moduleLessons = getLessonsForModule(LESSON_MODULES[i].id);
          const next = moduleLessons.find((l) => !completedLessons.includes(l.id));
          if (next) return next.id;
        }

        // 3. Revisit low-scoring lessons (below 70%)
        const lowScoring = ALL_LESSONS
          .filter((l) => completedLessons.includes(l.id) && (quizScores[l.id] ?? 0) < 70)
          .sort((a, b) => (quizScores[a.id] ?? 0) - (quizScores[b.id] ?? 0));
        if (lowScoring.length > 0) return lowScoring[0].id;

        // 4. All done and scored well
        return null;
      },

      getModuleProgress: (moduleId: string) => {
        const state = get();
        const moduleLessons = getLessonsForModule(moduleId);
        const completed = moduleLessons.filter((l) => state.completedLessons.includes(l.id)).length;
        const total = moduleLessons.length;
        const scores = moduleLessons
          .filter((l) => state.completedLessons.includes(l.id))
          .map((l) => state.quizScores[l.id] ?? 0);
        const averageScore = scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0;

        return { completed, total, averageScore };
      },

      setCurrentModule: (moduleId: string) => {
        set({ currentModule: moduleId });
      },

      resetProgress: () => {
        set({
          completedLessons: [],
          quizScores: {},
          currentModule: LESSON_MODULES[0]?.id ?? 'investing-basics',
          skillLevels: {},
          assessmentComplete: false,
        });
      },
    }),
    {
      name: 'kind-invest-education',
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          return {
            completedLessons: [],
            quizScores: {},
            currentModule: LESSON_MODULES[0]?.id ?? 'investing-basics',
            skillLevels: {},
            assessmentComplete: false,
          };
        }
        return persistedState as EducationState;
      },
    },
  ),
);
