'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { QuizQuestion } from '@/data/lessons';

interface QuizEngineProps {
  questions: QuizQuestion[];
  onComplete: (score: number, answers: number[]) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function QuizEngine({ questions, onComplete }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentIndex];
  const isCorrect = selectedAnswer === question?.correctIndex;
  const totalQuestions = questions.length;
  const progressPercent = ((currentIndex + (showResult ? 1 : 0)) / totalQuestions) * 100;

  const handleSelect = useCallback((index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const correct = index === question.correctIndex;
    if (correct) setCorrectCount((c) => c + 1);
    setAnswers((a) => [...a, index]);
  }, [showResult, question]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      const finalCorrect = correctCount;
      const score = Math.round((finalCorrect / totalQuestions) * 100);
      setFinished(true);
      onComplete(score, answers);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [currentIndex, totalQuestions, correctCount, answers, onComplete]);

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setCorrectCount(0);
    setFinished(false);
  }, []);

  // ── Finished state ──
  if (finished) {
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= 70;
    const xpEarned = passed ? 25 + Math.round(score * 0.5) : 10;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' as const }}
      >
        <Card variant="glow" glow={passed ? 'green' : 'red'} className="text-center">
          <div className="text-5xl mb-4">{passed ? '🎉' : '📚'}</div>
          <h3 className={cn('text-2xl font-bold mb-2', passed ? 'text-emerald-400' : 'text-rose-400')}>
            {passed ? 'Quiz Passed!' : 'Keep Studying!'}
          </h3>
          <p className="text-gray-400 mb-4">
            You scored {correctCount}/{totalQuestions} ({score}%)
          </p>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-amber-400 font-bold text-lg">+{xpEarned} XP</span>
          </div>
          {!passed && (
            <button
              onClick={handleRetry}
              className="px-6 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-medium hover:bg-cyan-500/30 transition-colors"
            >
              Retry Quiz
            </button>
          )}
        </Card>
      </motion.div>
    );
  }

  if (!question) return null;

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Question {currentIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a2e]">
          <motion.div
            className="h-full rounded-full bg-cyan-500"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' as const }}
          />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: 'easeOut' as const }}
        >
          <Card variant="default" className="mb-4">
            <h3 className="text-lg font-bold text-white mb-6">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map((option, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrectAnswer = idx === question.correctIndex;

                let optionStyle = 'border-gray-700 bg-[#0a0a14] hover:border-gray-500 cursor-pointer';
                if (showResult) {
                  if (isCorrectAnswer) {
                    optionStyle = 'border-emerald-500/60 bg-emerald-500/10';
                  } else if (isSelected && !isCorrectAnswer) {
                    optionStyle = 'border-rose-500/60 bg-rose-500/10';
                  } else {
                    optionStyle = 'border-gray-800 bg-[#0a0a14] opacity-50';
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={showResult}
                    className={cn(
                      'w-full flex items-center gap-3 rounded-lg border p-3 text-left transition-all duration-200',
                      optionStyle,
                    )}
                    whileTap={!showResult ? { scale: 0.98 } : undefined}
                  >
                    <span className={cn(
                      'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border',
                      showResult && isCorrectAnswer
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400'
                        : showResult && isSelected
                          ? 'border-rose-500 bg-rose-500/20 text-rose-400'
                          : 'border-gray-600 text-gray-400',
                    )}>
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className={cn(
                      'text-sm',
                      showResult && isCorrectAnswer ? 'text-emerald-400 font-medium' : 'text-gray-300',
                    )}>
                      {option}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </Card>

          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <Card
                  variant="glow"
                  glow={isCorrect ? 'green' : 'red'}
                  className="mb-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">
                      {isCorrect ? '✅' : '❌'}
                    </span>
                    <div>
                      <p className={cn(
                        'font-bold text-sm mb-1',
                        isCorrect ? 'text-emerald-400' : 'text-rose-400',
                      )}>
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                      </p>
                      <p className="text-sm text-gray-400">{question.explanation}</p>
                    </div>
                  </div>
                </Card>

                <button
                  onClick={handleNext}
                  className="w-full py-3 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-medium hover:bg-cyan-500/30 transition-colors"
                >
                  {currentIndex + 1 >= totalQuestions ? 'See Results' : 'Next Question'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
