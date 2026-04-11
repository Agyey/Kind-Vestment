'use client';

import { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Vestor } from './Vestor';
import { SpeechBubble } from './SpeechBubble';
import { useVestorStore } from '@/stores/useVestorStore';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { useScenarioStore } from '@/stores/useScenarioStore';
import { useTutorialStore } from '@/stores/useTutorialStore';
import { TUTORIAL_STEPS } from '@/data/tutorial';
import type { VestorTrigger } from '@/lib/vestor-triggers';
import type { VestorEmotion } from '@/types/mascot';

// ---- Trigger queue ----
interface QueuedTrigger {
  trigger: VestorTrigger;
  timestamp: number;
}

// ---- Tutorial step -> emotion mapping ----
const TUTORIAL_EMOTION_MAP: Record<string, VestorEmotion> = {
  welcome: 'excited',
  'view-symbols': 'teaching',
  'understand-stock': 'thinking',
  'first-buy': 'determined',
  'watch-investment': 'happy',
  'sell-position': 'winking',
  'portfolio-review': 'celebrating',
};

// ---- Tutorial step -> position mapping ----
const TUTORIAL_POSITION_MAP: Record<string, string> = {
  center: 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
  top: 'fixed top-4 right-4 z-50',
  'bottom-right': 'fixed bottom-20 right-4 z-50 sm:bottom-6 sm:right-6',
  left: 'fixed top-1/2 left-4 -translate-y-1/2 z-50',
};

export function VestorWidget({ className }: { className?: string }) {
  const {
    currentEmotion,
    isSpeaking,
    speechText,
    isVisible,
    triggerReaction,
    hide,
    show,
    disabled,
  } = useVestorStore();

  // E3-S07: Tutorial integration
  const tutorialIsActive = useTutorialStore((s) => s.isActive);
  const tutorialStepIndex = useTutorialStore((s) => s.currentStepIndex);
  const [tutorialMode, setTutorialMode] = useState(false);

  // Sync tutorialMode with store
  useEffect(() => {
    setTutorialMode(tutorialIsActive);
  }, [tutorialIsActive]);

  // Get current tutorial step data
  const currentTutorialStep = useMemo(() => {
    if (!tutorialMode || tutorialStepIndex >= TUTORIAL_STEPS.length) return null;
    return TUTORIAL_STEPS[tutorialStepIndex];
  }, [tutorialMode, tutorialStepIndex]);

  // Determine emotion and speech from tutorial context
  const tutorialEmotion: VestorEmotion | null = currentTutorialStep
    ? (TUTORIAL_EMOTION_MAP[currentTutorialStep.id] ?? 'teaching')
    : null;

  const tutorialSpeech: string | null = currentTutorialStep?.coachMessage ?? null;

  // Determine position class for tutorial
  const tutorialPositionClass: string | null = currentTutorialStep
    ? (TUTORIAL_POSITION_MAP[currentTutorialStep.position] ?? TUTORIAL_POSITION_MAP['bottom-right'])
    : null;

  const [isMinimized, setIsMinimized] = useState(false);
  const queueRef = useRef<QueuedTrigger[]>([]);
  const processingRef = useRef(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ---- Queue processor ----
  const processQueue = useCallback(() => {
    if (processingRef.current) return;
    if (queueRef.current.length === 0) return;

    processingRef.current = true;
    const next = queueRef.current.shift()!;
    triggerReaction(next.trigger);

    // Wait for speech to finish before processing next
    const speechLen = useVestorStore.getState().speechText.length;
    const typingTime = (speechLen / 30) * 1000;
    const delay = typingTime + 3500; // typing + read + buffer

    setTimeout(() => {
      processingRef.current = false;
      processQueue();
    }, delay);
  }, [triggerReaction]);

  const enqueue = useCallback(
    (trigger: VestorTrigger) => {
      // Deduplicate recent triggers
      const now = Date.now();
      const recentSame = queueRef.current.some(
        (q) => q.trigger === trigger && now - q.timestamp < 5000,
      );
      if (recentSame) return;

      queueRef.current.push({ trigger, timestamp: now });

      // Show if minimized
      if (isMinimized) {
        setIsMinimized(false);
      }

      processQueue();
    },
    [isMinimized, processQueue],
  );

  // ---- Portfolio store triggers ----
  const prevOrderCountRef = useRef<number | null>(null);
  const prevPnLRef = useRef<number | null>(null);

  useEffect(() => {
    const unsub = usePortfolioStore.subscribe((state) => {
      const session = state.session;
      if (!session) return;

      // Trade executed
      const filledOrders = session.orders.filter((o) => o.status === 'filled');
      const orderCount = filledOrders.length;
      if (prevOrderCountRef.current !== null && orderCount > prevOrderCountRef.current) {
        enqueue('trade_executed');
      }
      prevOrderCountRef.current = orderCount;

      // Profit milestone (every 5% gain)
      const pnlPct = session.portfolio.totalPnLPercent;
      if (prevPnLRef.current !== null) {
        const prevMilestone = Math.floor(prevPnLRef.current / 5);
        const newMilestone = Math.floor(pnlPct / 5);
        if (newMilestone > prevMilestone && pnlPct > 0) {
          enqueue('profit_milestone');
        }
        // Loss threshold (every 5% loss)
        if (pnlPct < -5 && Math.floor(pnlPct / 5) < Math.floor(prevPnLRef.current / 5)) {
          enqueue('loss_threshold');
        }
        // Market crash (sudden >10% drop in one check)
        if (pnlPct - prevPnLRef.current < -10) {
          enqueue('market_crash');
        }
      }
      prevPnLRef.current = pnlPct;
    });
    return unsub;
  }, [enqueue]);

  // ---- Player store triggers ----
  const prevLevelRef = useRef<number | null>(null);
  const prevAchievementCountRef = useRef<number | null>(null);

  useEffect(() => {
    const unsub = usePlayerStore.subscribe((state) => {
      const profile = state.profile;

      // Level up
      if (prevLevelRef.current !== null && profile.level > prevLevelRef.current) {
        enqueue('level_up');
      }
      prevLevelRef.current = profile.level;

      // Achievement unlocked
      const achCount = profile.achievements.length;
      if (prevAchievementCountRef.current !== null && achCount > prevAchievementCountRef.current) {
        enqueue('achievement_unlocked');
      }
      prevAchievementCountRef.current = achCount;
    });
    return unsub;
  }, [enqueue]);

  // ---- Scenario store triggers ----
  const prevPlaybackRef = useRef<string | null>(null);

  useEffect(() => {
    const unsub = useScenarioStore.subscribe((state) => {
      const pb = state.playbackState;

      if (prevPlaybackRef.current !== null) {
        // Scenario start (loading -> playing or paused -> playing for first time)
        if (pb === 'playing' && (prevPlaybackRef.current === 'paused' || prevPlaybackRef.current === 'loading') && state.dayIndex <= 1) {
          enqueue('scenario_start');
        }
        // Scenario end
        if (pb === 'ended' && prevPlaybackRef.current !== 'ended') {
          enqueue('scenario_end');
        }
      }
      prevPlaybackRef.current = pb;
    });
    return unsub;
  }, [enqueue]);

  // ---- Idle timer ----
  useEffect(() => {
    const resetIdle = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        enqueue('idle_long');
      }, 120000); // 2 minutes of inactivity
    };

    // Listen for user activity
    window.addEventListener('mousemove', resetIdle);
    window.addEventListener('keydown', resetIdle);
    window.addEventListener('click', resetIdle);
    window.addEventListener('touchstart', resetIdle);
    resetIdle();

    return () => {
      window.removeEventListener('mousemove', resetIdle);
      window.removeEventListener('keydown', resetIdle);
      window.removeEventListener('click', resetIdle);
      window.removeEventListener('touchstart', resetIdle);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [enqueue]);

  // ---- First visit / welcome back ----
  useEffect(() => {
    const visited = sessionStorage.getItem('vestor-visited');
    const lastVisit = localStorage.getItem('vestor-last-visit');
    const now = Date.now();

    if (!visited) {
      sessionStorage.setItem('vestor-visited', '1');

      // Check if this is a brand-new player (0 XP, 0 trades)
      const player = usePlayerStore.getState().profile;
      const isFirstTimeUser = player.xp === 0 && player.totalTradesExecuted === 0;

      if (!lastVisit || isFirstTimeUser) {
        // First time ever — show personalized welcome
        setTimeout(() => {
          useVestorStore.getState().triggerReaction('first_visit');
          // Override with the specific onboarding message
          useVestorStore.setState({
            speechText:
              "Welcome to Kind Vest! \u{1F989} I'm Vestor, your investment coach. Let's make your first trade \u2014 try searching for AAPL!",
            isSpeaking: true,
            currentEmotion: 'excited',
            isVisible: true,
          });
        }, 1500);
      } else {
        // Welcome back
        setTimeout(() => enqueue('welcome_back'), 1500);
      }
    }

    localStorage.setItem('vestor-last-visit', String(now));
  }, [enqueue]);

  // ---- Dismiss handler ----
  const handleDismiss = useCallback(() => {
    setIsMinimized(true);
    hide();
  }, [hide]);

  const handlePeekClick = useCallback(() => {
    setIsMinimized(false);
    show();
  }, [show]);

  const handleSpeechDismiss = useCallback(() => {
    useVestorStore.setState({ isSpeaking: false, speechText: '' });
  }, []);

  // E3-S08: If Vestor is disabled, render nothing
  if (disabled) return null;

  // E3-S07: Tutorial mode rendering
  if (tutorialMode && currentTutorialStep) {
    return (
      <div
        className={cn(tutorialPositionClass, className)}
        aria-label="Vestor the owl assistant"
      >
        <motion.div
          key="tutorial"
          className="flex flex-col items-end gap-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' as const }}
        >
          <SpeechBubble
            text={tutorialSpeech ?? ''}
            isVisible={!!tutorialSpeech}
            position="top"
          />
          <Vestor
            size="md"
            emotion={tutorialEmotion ?? 'teaching'}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'fixed bottom-20 right-4 z-40 sm:bottom-6 sm:right-6',
        className,
      )}
      aria-label="Vestor the owl assistant"
    >
      <AnimatePresence mode="wait">
        {isMinimized ? (
          /* ---- Peek mode: only eyes visible ---- */
          <motion.button
            key="peek"
            className="relative h-10 w-10 overflow-hidden rounded-full border border-[#1a1a2e] bg-[#0d0d1a]/90 shadow-lg"
            onClick={handlePeekClick}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            title="Show Vestor"
          >
            {/* Mini eyes peeking */}
            <svg width="40" height="40" viewBox="0 0 40 40">
              <ellipse cx="14" cy="22" rx="5" ry="5" fill="#F5A623" />
              <circle cx="14" cy="22" r="2" fill="#1a0a30" />
              <circle cx="12.5" cy="20.5" r="1" fill="white" opacity="0.7" />
              <ellipse cx="26" cy="22" rx="5" ry="5" fill="#F5A623" />
              <circle cx="26" cy="22" r="2" fill="#1a0a30" />
              <circle cx="24.5" cy="20.5" r="1" fill="white" opacity="0.7" />
            </svg>
          </motion.button>
        ) : (
          /* ---- Full Vestor widget ---- */
          <motion.div
            key="full"
            className="flex flex-col items-end gap-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' as const }}
          >
            {/* Speech bubble above */}
            <SpeechBubble
              text={speechText}
              isVisible={isSpeaking}
              position="top"
              onDismiss={handleSpeechDismiss}
            />

            {/* Vestor + dismiss */}
            <div className="relative">
              <Vestor
                size="md"
                emotion={currentEmotion}
              />

              {/* Dismiss X button */}
              <button
                onClick={handleDismiss}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#1a1a2e] bg-[#0d0d1a] text-[10px] text-gray-500 transition-colors hover:border-red-500/30 hover:text-red-400"
                title="Hide Vestor"
              >
                x
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
