'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { LESSON_MODULES, getLessonsForModule } from '@/data/lessons';
import { useEducationStore } from '@/stores/useEducationStore';

// ── Hex layout positions for 6 modules around a center ──

const HEX_POSITIONS: { x: number; y: number }[] = [
  { x: 50, y: 8 },    // top
  { x: 85, y: 28 },   // top-right
  { x: 85, y: 62 },   // bottom-right
  { x: 50, y: 82 },   // bottom
  { x: 15, y: 62 },   // bottom-left
  { x: 15, y: 28 },   // top-left
];

type HexStatus = 'locked' | 'in-progress' | 'mastered';

function getHexStatus(skillLevel: number, completed: number, total: number): HexStatus {
  if (completed === 0) return 'locked';
  if (completed >= total && skillLevel >= 70) return 'mastered';
  return 'in-progress';
}

const STATUS_STYLES: Record<HexStatus, { bg: string; border: string; text: string; glow: string }> = {
  locked: {
    bg: 'bg-gray-800/50',
    border: 'border-gray-700/50',
    text: 'text-gray-500',
    glow: '',
  },
  'in-progress': {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/40',
    text: 'text-blue-300',
    glow: 'shadow-[0_0_12px_rgba(59,130,246,0.2)]',
  },
  mastered: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
    glow: 'shadow-[0_0_12px_rgba(52,211,153,0.3)]',
  },
};

// ── Component ──

export function SkillMap({ className }: { className?: string }) {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const { completedLessons, skillLevels, getModuleProgress } = useEducationStore();

  const overallLevel = LESSON_MODULES.reduce((sum, m) => {
    return sum + (skillLevels[m.id] ?? 0);
  }, 0) / Math.max(LESSON_MODULES.length, 1);

  const overallCompleted = completedLessons.length;
  const overallTotal = LESSON_MODULES.reduce((sum, m) => sum + getLessonsForModule(m.id).length, 0);

  const selectedModuleData = selectedModule
    ? LESSON_MODULES.find((m) => m.id === selectedModule)
    : null;
  const selectedProgress = selectedModule
    ? getModuleProgress(selectedModule)
    : null;

  return (
    <Card variant="glow" glow="purple" size="lg" className={className}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">🗺️</span>
          <div>
            <h2 className="text-lg font-bold text-white">Skill Map</h2>
            <p className="text-sm text-gray-400">{overallCompleted}/{overallTotal} lessons completed</p>
          </div>
        </div>

        {/* Hex grid */}
        <div className="relative w-full" style={{ paddingBottom: '90%' }}>
          {/* Center hub */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' as const }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className={cn(
              'w-24 h-24 rounded-full flex flex-col items-center justify-center',
              'bg-gradient-to-br from-purple-500/20 to-cyan-500/20',
              'border-2 border-purple-500/40',
              'shadow-[0_0_20px_rgba(168,85,247,0.25)]',
            )}>
              <span className="text-xs text-gray-400">Level</span>
              <span className="text-2xl font-bold text-white">{Math.round(overallLevel)}</span>
              <span className="text-[10px] text-gray-500">/ 100</span>
            </div>
          </motion.div>

          {/* Hex modules */}
          {LESSON_MODULES.map((mod, index) => {
            if (index >= HEX_POSITIONS.length) return null;
            const pos = HEX_POSITIONS[index];
            const progress = getModuleProgress(mod.id);
            const skillLevel = skillLevels[mod.id] ?? 0;
            const status = getHexStatus(skillLevel, progress.completed, progress.total);
            const styles = STATUS_STYLES[status];

            return (
              <motion.button
                key={mod.id}
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4, ease: 'easeOut' as const }}
                onClick={() => setSelectedModule(selectedModule === mod.id ? null : mod.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                {/* Hexagonal clip-path */}
                <div
                  className={cn(
                    'w-20 h-20 flex flex-col items-center justify-center transition-all duration-300',
                    'border-2 rounded-xl',
                    styles.bg, styles.border, styles.glow,
                    selectedModule === mod.id && 'ring-2 ring-purple-500/50 scale-110',
                  )}
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  }}
                >
                  <span className="text-lg">{mod.icon}</span>
                  <span className={cn('text-[9px] font-medium mt-0.5 px-1 text-center leading-tight', styles.text)}>
                    {Math.round(skillLevel)}%
                  </span>
                </div>

                {/* Module name label */}
                <p className={cn(
                  'text-[10px] text-center mt-1 font-medium max-w-[80px] leading-tight',
                  styles.text,
                )}>
                  {mod.title}
                </p>
              </motion.button>
            );
          })}

          {/* Connection lines (decorative SVG) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {HEX_POSITIONS.map((pos, i) => (
              <line
                key={i}
                x1={50}
                y1={50}
                x2={pos.x}
                y2={pos.y}
                stroke="rgba(168,85,247,0.15)"
                strokeWidth="0.3"
                strokeDasharray="1,1"
              />
            ))}
          </svg>
        </div>

        {/* Selected module details */}
        <AnimatePresence mode="wait">
          {selectedModuleData && selectedProgress && (
            <motion.div
              key={selectedModule}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' as const }}
              className="overflow-hidden"
            >
              <div className="p-4 rounded-lg border border-purple-500/20 bg-purple-500/5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">
                    {selectedModuleData.icon} {selectedModuleData.title}
                  </h3>
                  <span className="text-xs text-gray-400">
                    {selectedProgress.completed}/{selectedProgress.total} lessons
                  </span>
                </div>

                <p className="text-xs text-gray-400">{selectedModuleData.description}</p>

                {/* Progress bar */}
                <div className="h-1.5 rounded-full bg-[#1a1a2e] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(selectedProgress.completed / selectedProgress.total) * 100}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' as const }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                  />
                </div>

                {selectedProgress.averageScore > 0 && (
                  <p className="text-xs text-gray-500">
                    Quiz average: {selectedProgress.averageScore}%
                  </p>
                )}

                {/* Lesson list */}
                <div className="space-y-1">
                  {getLessonsForModule(selectedModuleData.id).map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className="flex items-center gap-2 text-xs py-1"
                      >
                        <span className={isCompleted ? 'text-emerald-400' : 'text-gray-600'}>
                          {isCompleted ? '●' : '○'}
                        </span>
                        <span className={isCompleted ? 'text-gray-300' : 'text-gray-500'}>
                          {lesson.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Legend */}
        <div className="flex items-center gap-4 text-[10px] text-gray-500 justify-center">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-gray-700" /> Locked
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500" /> In Progress
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Mastered
          </span>
        </div>
      </div>
    </Card>
  );
}
