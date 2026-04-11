'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { NeonButton } from '@/components/ui/NeonButton';
import { useTutorialStore } from '@/stores/useTutorialStore';
import { TUTORIAL_STEPS } from '@/data/tutorial';

/* -------------------------------------------------------------------------- */
/*  Highlight area positions (approximate fixed CSS coords)                   */
/* -------------------------------------------------------------------------- */

const highlightPositions: Record<string, { top: string; left: string }> = {
  symbols: { top: '12%', left: '8%' },
  fundamentals: { top: '30%', left: '82%' },
  'trade-form': { top: '55%', left: '82%' },
  positions: { top: '75%', left: '12%' },
  portfolio: { top: '6%', left: '50%' },
};

/* -------------------------------------------------------------------------- */
/*  Card position mapping                                                     */
/* -------------------------------------------------------------------------- */

function cardPositionClasses(position: string) {
  switch (position) {
    case 'top':
      return 'top-12 left-1/2 -translate-x-1/2';
    case 'bottom-right':
      return 'bottom-12 right-12';
    case 'left':
      return 'left-12 top-1/2 -translate-y-1/2';
    case 'center':
    default:
      return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
  }
}

/* -------------------------------------------------------------------------- */
/*  Slide direction for step transitions                                      */
/* -------------------------------------------------------------------------- */

const cardVariants = {
  enter: { opacity: 0, y: 24, scale: 0.96 },
  center: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.96 },
};

/* -------------------------------------------------------------------------- */
/*  Pulsing ring keyframes (injected once via <style>)                        */
/* -------------------------------------------------------------------------- */

const pulseRingCSS = `
@keyframes tutorialPulseRing {
  0% {
    transform: translate(-50%, -50%) scale(0.5);
    opacity: 0.85;
  }
  100% {
    transform: translate(-50%, -50%) scale(2.5);
    opacity: 0;
  }
}
`;

/* -------------------------------------------------------------------------- */
/*  PulseRing component                                                       */
/* -------------------------------------------------------------------------- */

function PulseRing({ top, left }: { top: string; left: string }) {
  return (
    <div
      className="pointer-events-none fixed z-[51]"
      style={{ top, left }}
      aria-hidden
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute rounded-full border-2 border-cyan-400"
          style={{
            width: 60,
            height: 60,
            top: 0,
            left: 0,
            animation: `tutorialPulseRing 2s ${i * 0.6}s ease-out infinite`,
          }}
        />
      ))}
      {/* Static centre dot */}
      <span
        className="absolute h-3 w-3 rounded-full bg-cyan-400"
        style={{ top: 0, left: 0, transform: 'translate(-50%, -50%)' }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Progress dots                                                             */
/* -------------------------------------------------------------------------- */

function ProgressDots({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  return (
    <div className="flex items-center justify-center gap-2 pt-4">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'block h-2 w-2 rounded-full transition-all duration-300',
            i < current && 'bg-cyan-500',
            i === current &&
              'bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.7)] scale-125',
            i > current && 'bg-gray-600',
          )}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  TutorialOverlay                                                           */
/* -------------------------------------------------------------------------- */

export function TutorialOverlay() {
  const { isActive, currentStepIndex, advanceStep, exitTutorial } =
    useTutorialStore();

  const totalSteps = TUTORIAL_STEPS.length;
  const step = TUTORIAL_STEPS[currentStepIndex];
  const isLastStep = currentStepIndex === totalSteps - 1;

  const handleNext = () => {
    if (isLastStep) {
      exitTutorial();
    } else {
      advanceStep(totalSteps, step?.id ?? '');
    }
  };

  return (
    <>
      {/* Inject pulsing-ring keyframes once */}
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: pulseRingCSS }} />

      <AnimatePresence>
        {isActive && step && (
          <motion.div
            key="tutorial-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' as const }}
            className="fixed inset-0 z-50 bg-black/70"
          >
            {/* ----- Highlight pulse ring ----- */}
            {step.highlightArea && step.highlightArea !== 'none' &&
              highlightPositions[step.highlightArea] && (
                <PulseRing
                  top={highlightPositions[step.highlightArea].top}
                  left={highlightPositions[step.highlightArea].left}
                />
              )}

            {/* ----- Coach message card ----- */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.35,
                  ease: 'easeOut' as const,
                }}
                className={cn(
                  'fixed z-[52] w-[380px] max-w-[90vw]',
                  cardPositionClasses(step.position),
                )}
              >
                <div
                  className={cn(
                    'rounded-2xl border border-cyan-500/25 bg-[#0d0d1a]/95 backdrop-blur-xl',
                    'shadow-[0_0_40px_rgba(0,240,255,0.12)] p-6',
                  )}
                >
                  {/* Step counter */}
                  <p className="mb-3 text-xs font-medium tracking-widest text-cyan-400/80 uppercase">
                    Step {currentStepIndex + 1} of {totalSteps}
                  </p>

                  {/* Coach avatar + title row */}
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                        'border-2 border-cyan-400/60 bg-cyan-500/10 text-lg',
                      )}
                      aria-hidden
                    >
                      🎓
                    </span>
                    <h3 className="text-lg font-bold leading-snug text-white">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mb-4 text-sm leading-relaxed text-gray-300">
                    {step.description}
                  </p>

                  {/* Coach message callout */}
                  {step.coachMessage && (
                    <div
                      className={cn(
                        'mb-4 rounded-lg border-l-[3px] border-cyan-400 bg-cyan-950/40 px-4 py-3',
                      )}
                    >
                      <p className="text-sm italic leading-relaxed text-cyan-100/90">
                        {step.coachMessage}
                      </p>
                    </div>
                  )}

                  {/* Highlight area indicator */}
                  {step.highlightArea !== 'none' && (
                    <div className="mb-4 flex items-center gap-2 text-xs text-cyan-300/70">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                      </span>
                      Look at the highlighted area
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex items-center justify-between gap-3">
                    {!isLastStep ? (
                      <NeonButton
                        variant="ghost"
                        size="sm"
                        onClick={exitTutorial}
                      >
                        Skip Tutorial
                      </NeonButton>
                    ) : (
                      <span />
                    )}

                    <NeonButton
                      variant="primary"
                      size="md"
                      onClick={handleNext}
                    >
                      {isLastStep
                        ? 'Start Investing!'
                        : currentStepIndex === totalSteps - 2
                          ? 'Got it!'
                          : 'Next'}
                    </NeonButton>
                  </div>

                  {/* Progress dots */}
                  <ProgressDots total={totalSteps} current={currentStepIndex} />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
