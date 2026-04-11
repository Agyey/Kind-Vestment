'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { QuizEngine } from './QuizEngine';
import type { Lesson } from '@/data/lessons';

interface LessonViewerProps {
  lesson: Lesson;
  onComplete?: (quizScore: number) => void;
}

function ContentBlock({ block }: { block: { type: string; content: string } }) {
  const iconMap: Record<string, string> = {
    text: '',
    chart: '📊',
    interactive: '🎮',
    example: '💡',
  };

  const bgMap: Record<string, string> = {
    text: '',
    chart: 'bg-[#0a0a14] border border-cyan-500/20 rounded-lg p-4',
    interactive: 'bg-[#0a0a14] border border-purple-500/20 rounded-lg p-4',
    example: 'bg-[#0a0a14] border border-amber-500/20 rounded-lg p-4',
  };

  return (
    <div className={cn('mb-4', bgMap[block.type])}>
      {iconMap[block.type] && (
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">{iconMap[block.type]}</span>
          <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">
            {block.type === 'chart' ? 'Chart Reference' : block.type === 'interactive' ? 'Try It' : 'Example'}
          </span>
        </div>
      )}
      <p className="text-sm text-gray-300 leading-relaxed">{block.content}</p>
    </div>
  );
}

export function LessonViewer({ lesson, onComplete }: LessonViewerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const totalSteps = lesson.content.length;
  const progressPercent = showQuiz ? 100 : ((currentStep + 1) / (totalSteps + 1)) * 100;

  const handleQuizComplete = (score: number) => {
    setQuizScore(score);
    setCompleted(true);
    onComplete?.(score);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className={cn(
            'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider',
            lesson.difficulty === 'beginner' ? 'bg-emerald-500/20 text-emerald-400' :
            lesson.difficulty === 'intermediate' ? 'bg-amber-500/20 text-amber-400' :
            'bg-rose-500/20 text-rose-400',
          )}>
            {lesson.difficulty}
          </span>
          <span className="text-xs text-gray-500">{lesson.estimatedMinutes} min</span>
        </div>
        <h2 className="text-xl font-bold text-white">{lesson.title}</h2>
        <p className="text-sm text-gray-400 mt-1">{lesson.description}</p>
      </div>

      {/* Progress indicator */}
      <div className="mb-6">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1a1a2e]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' as const }}
          />
        </div>
        <p className="text-[10px] text-gray-500 mt-1">
          {showQuiz ? 'Quiz Time' : `Step ${currentStep + 1} of ${totalSteps}`}
        </p>
      </div>

      {/* Content or Quiz */}
      <AnimatePresence mode="wait">
        {!showQuiz ? (
          <motion.div
            key={`content-${currentStep}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' as const }}
          >
            <Card variant="default" className="mb-4">
              <ContentBlock block={lesson.content[currentStep]} />
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                disabled={currentStep === 0}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
                  currentStep === 0
                    ? 'border-gray-800 text-gray-600 cursor-not-allowed'
                    : 'border-gray-600 text-gray-300 hover:border-gray-400',
                )}
              >
                Back
              </button>

              <button
                onClick={() => {
                  if (currentStep + 1 >= totalSteps) {
                    setShowQuiz(true);
                  } else {
                    setCurrentStep((s) => s + 1);
                  }
                }}
                className="px-6 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-medium hover:bg-cyan-500/30 transition-colors text-sm"
              >
                {currentStep + 1 >= totalSteps ? 'Start Quiz' : 'Next'}
              </button>
            </div>
          </motion.div>
        ) : !completed ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' as const }}
          >
            <QuizEngine questions={lesson.quiz} onComplete={handleQuizComplete} />
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
          >
            <Card variant="glow" glow="green" className="text-center">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">Lesson Complete!</h3>
              <p className="text-gray-400 mb-2">{lesson.title}</p>
              <p className="text-sm text-gray-500">Quiz Score: {quizScore}%</p>
              <div className="mt-4">
                <span className="text-amber-400 font-bold text-lg">
                  +{30 + Math.round((quizScore ?? 0) * 0.5)} XP
                </span>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
