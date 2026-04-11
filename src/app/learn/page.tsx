'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SkillMap } from '@/components/education/SkillMap';
import { LessonViewer } from '@/components/education/LessonViewer';
import { Glossary } from '@/components/education/Glossary';
import { AIChatTutor } from '@/components/education/AIChatTutor';
import { useEducationStore } from '@/stores/useEducationStore';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { LESSON_MODULES, ALL_LESSONS, getLessonsForModule } from '@/data/lessons';
import type { Lesson } from '@/data/lessons';
import { cn } from '@/lib/cn';

// ---------------------------------------------------------------------------
// Animation helpers
// ---------------------------------------------------------------------------

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

// ---------------------------------------------------------------------------
// LearnPage
// ---------------------------------------------------------------------------

type LearnTab = 'modules' | 'glossary' | 'tutor';

export default function LearnPage() {
  const {
    completedLessons,
    skillLevels,
    getModuleProgress,
    getRecommendedLesson,
    completeLesson,
  } = useEducationStore();

  const awardXP = usePlayerStore((s) => s.awardXP);

  const [activeTab, setActiveTab] = useState<LearnTab>('modules');
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Overall progress
  const totalLessons = ALL_LESSONS.length;
  const totalCompleted = completedLessons.length;
  const overallProgress = totalLessons > 0 ? totalCompleted / totalLessons : 0;

  // Recommended next lesson
  const recommendedId = getRecommendedLesson();
  const recommendedLesson = useMemo(
    () => (recommendedId ? ALL_LESSONS.find((l) => l.id === recommendedId) ?? null : null),
    [recommendedId],
  );

  // Recent completions (last 5)
  const recentCompletions = useMemo(() => {
    return completedLessons
      .slice(-5)
      .reverse()
      .map((id) => ALL_LESSONS.find((l) => l.id === id))
      .filter(Boolean) as Lesson[];
  }, [completedLessons]);

  // Skill level summary
  const avgSkill = useMemo(() => {
    const values = Object.values(skillLevels);
    if (values.length === 0) return 0;
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  }, [skillLevels]);

  function handleLessonComplete(quizScore: number) {
    if (!activeLesson) return;
    completeLesson(activeLesson.id, quizScore);
    awardXP(25, `Completed lesson: ${activeLesson.title}`);
    setActiveLesson(null);
  }

  // -- If a lesson is active, show the lesson viewer --
  if (activeLesson) {
    return (
      <AppShell>
        <div className="mx-auto max-w-4xl px-4 py-6">
          <button
            type="button"
            onClick={() => setActiveLesson(null)}
            className="mb-4 text-sm text-gray-500 transition-colors hover:text-cyan-400"
          >
            &larr; Back to Learn
          </button>
          <LessonViewer lesson={activeLesson} onComplete={handleLessonComplete} />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {/* ---- Hero ---- */}
          <motion.div variants={item}>
            <GlowCard glow="cyan" className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white">Learn to Invest</h1>
                  <p className="mt-1 text-sm text-gray-400">
                    Master investing through interactive lessons, quizzes, and AI-powered tutoring.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <CyberpunkBadge
                    label={`Skill: ${avgSkill}%`}
                    variant={avgSkill >= 70 ? 'profit' : avgSkill >= 30 ? 'medium' : 'loss'}
                  />
                  <CyberpunkBadge
                    label={`${totalCompleted}/${totalLessons} done`}
                    variant="rare"
                    size="sm"
                  />
                </div>
              </div>
              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-xs text-gray-400">
                  <span>Overall Progress</span>
                  <span className="tabular-nums">{Math.round(overallProgress * 100)}%</span>
                </div>
                <ProgressBar value={overallProgress} color="cyan" />
              </div>
            </GlowCard>
          </motion.div>

          {/* ---- Quick Actions ---- */}
          <motion.div variants={item}>
            <div className="flex flex-wrap gap-3">
              {recommendedLesson && (
                <NeonButton
                  size="md"
                  onClick={() => setActiveLesson(recommendedLesson)}
                >
                  Continue Learning: {recommendedLesson.title}
                </NeonButton>
              )}
              <NeonButton
                size="md"
                variant="ghost"
                onClick={() => setActiveTab('glossary')}
              >
                Glossary
              </NeonButton>
              <NeonButton
                size="md"
                variant="ghost"
                onClick={() => setActiveTab('tutor')}
              >
                Ask Vestor
              </NeonButton>
            </div>
          </motion.div>

          {/* ---- Skill Map ---- */}
          <motion.div variants={item}>
            <SkillMap />
          </motion.div>

          {/* ---- Tab bar ---- */}
          <motion.div variants={item}>
            <div className="flex gap-1 border-b border-[#1a1a2e] pb-2">
              {(['modules', 'glossary', 'tutor'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'rounded-md px-4 py-1.5 text-xs font-semibold capitalize transition-all',
                    activeTab === tab
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'text-gray-500 hover:text-gray-300',
                  )}
                >
                  {tab === 'tutor' ? 'Ask Vestor' : tab}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ---- Tab Content ---- */}
          <AnimatePresence mode="wait">
            {/* Modules tab */}
            {activeTab === 'modules' && (
              <motion.div
                key="modules"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
                className="space-y-4"
              >
                {LESSON_MODULES.map((mod) => {
                  const progress = getModuleProgress(mod.id);
                  const lessons = getLessonsForModule(mod.id);
                  const isExpanded = expandedModule === mod.id;
                  const moduleProgress = progress.total > 0 ? progress.completed / progress.total : 0;

                  return (
                    <motion.div key={mod.id} variants={item}>
                      <GlowCard glow="none" className="overflow-hidden">
                        {/* Module header */}
                        <button
                          type="button"
                          onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                          className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/[0.02]"
                        >
                          <span className="text-2xl">{mod.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-semibold text-white">{mod.title}</h3>
                              <CyberpunkBadge
                                label={`${progress.completed}/${progress.total}`}
                                variant={progress.completed === progress.total && progress.total > 0 ? 'profit' : 'medium'}
                                size="sm"
                              />
                            </div>
                            <p className="mt-0.5 text-xs text-gray-500">{mod.description}</p>
                            <div className="mt-2 max-w-xs">
                              <ProgressBar value={moduleProgress} color="cyan" />
                            </div>
                          </div>
                          <span className="text-xs text-gray-500">{isExpanded ? '[-]' : '[+]'}</span>
                        </button>

                        {/* Expanded lesson list */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto', transition: { duration: 0.3, ease: 'easeOut' as const } }}
                              exit={{ opacity: 0, height: 0, transition: { duration: 0.2, ease: 'easeOut' as const } }}
                              className="overflow-hidden border-t border-[#1a1a2e]"
                            >
                              <div className="space-y-1 p-3">
                                {lessons.map((lesson) => {
                                  const done = completedLessons.includes(lesson.id);
                                  return (
                                    <button
                                      key={lesson.id}
                                      type="button"
                                      onClick={() => setActiveLesson(lesson)}
                                      className={cn(
                                        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all',
                                        done
                                          ? 'bg-emerald-500/5 hover:bg-emerald-500/10'
                                          : 'hover:bg-white/[0.03]',
                                      )}
                                    >
                                      <span className="text-xs">
                                        {done ? (
                                          <span className="text-emerald-400">[done]</span>
                                        ) : (
                                          <span className="text-gray-600">[--]</span>
                                        )}
                                      </span>
                                      <div className="min-w-0 flex-1">
                                        <p className={cn('text-sm', done ? 'text-gray-300' : 'text-white')}>
                                          {lesson.title}
                                        </p>
                                        <p className="text-[10px] text-gray-500">
                                          {lesson.difficulty} &middot; {lesson.estimatedMinutes} min
                                        </p>
                                      </div>
                                      <CyberpunkBadge
                                        label={lesson.difficulty}
                                        variant={
                                          lesson.difficulty === 'beginner'
                                            ? 'profit'
                                            : lesson.difficulty === 'intermediate'
                                              ? 'medium'
                                              : 'loss'
                                        }
                                        size="sm"
                                      />
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </GlowCard>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* Glossary tab */}
            {activeTab === 'glossary' && (
              <motion.div
                key="glossary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
              >
                <Glossary />
              </motion.div>
            )}

            {/* AI Tutor tab */}
            {activeTab === 'tutor' && (
              <motion.div
                key="tutor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' as const } }}
                exit={{ opacity: 0, transition: { duration: 0.15, ease: 'easeOut' as const } }}
              >
                <AIChatTutor contextPath="/learn" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---- Recent Completions ---- */}
          {recentCompletions.length > 0 && activeTab === 'modules' && (
            <motion.div variants={item}>
              <GlowCard glow="none" className="p-5">
                <h2 className="mb-3 text-sm font-medium text-white">Recently Completed</h2>
                <div className="space-y-2">
                  {recentCompletions.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between rounded-lg bg-white/[0.02] border border-white/5 px-3 py-2"
                    >
                      <span className="text-sm text-gray-300">{lesson.title}</span>
                      <CyberpunkBadge label="Completed" variant="profit" size="sm" />
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AppShell>
  );
}
