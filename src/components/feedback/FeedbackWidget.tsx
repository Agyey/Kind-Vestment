'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NeonButton } from '@/components/ui/NeonButton';
import { useFeedbackStore } from '@/stores/useFeedbackStore';
import { useToastStore } from '@/stores/useToastStore';

/* ─── Constants ────────────────────────────────────────── */
const MOODS = [
  { emoji: '\u{1F621}', label: 'Angry' },
  { emoji: '\u{1F615}', label: 'Confused' },
  { emoji: '\u{1F610}', label: 'Neutral' },
  { emoji: '\u{1F642}', label: 'Happy' },
  { emoji: '\u{1F60D}', label: 'Love it' },
] as const;

const SHAKE_THRESHOLD = 15;
const SHAKE_WINDOW = 500;

/* ─── Component ────────────────────────────────────────── */
export function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const addFeedback = useFeedbackStore((s) => s.addFeedback);
  const addToast = useToastStore((s) => s.add);

  /* ── Shake detection for mobile ─────────────────────── */
  useEffect(() => {
    const isTouchDevice =
      typeof window !== 'undefined' && 'ontouchstart' in window;
    if (!isTouchDevice) return;

    let lastShakeTime = 0;

    function handleMotion(e: DeviceMotionEvent) {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;

      const magnitude = Math.sqrt(
        (acc.x ?? 0) ** 2 + (acc.y ?? 0) ** 2 + (acc.z ?? 0) ** 2,
      );

      // Subtract gravity (~9.8) and check threshold
      if (magnitude - 9.8 > SHAKE_THRESHOLD) {
        const now = Date.now();
        if (now - lastShakeTime < SHAKE_WINDOW) {
          setIsOpen(true);
          lastShakeTime = 0; // reset
        } else {
          lastShakeTime = now;
        }
      }
    }

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, []);

  /* ── Autofocus textarea when modal opens ────────────── */
  useEffect(() => {
    if (isOpen) {
      // Small delay to wait for animation
      const timer = setTimeout(() => textareaRef.current?.focus(), 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  /* ── Submit handler ─────────────────────────────────── */
  const handleSubmit = useCallback(() => {
    if (!text.trim()) return;

    addFeedback({
      text: text.trim(),
      mood: selectedMood ?? 'none',
      timestamp: Date.now(),
      page: typeof window !== 'undefined' ? window.location.pathname : '/',
      userAgent:
        typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
    });

    addToast({
      type: 'success',
      title: 'Thanks for your feedback!',
      duration: 3000,
    });

    setText('');
    setSelectedMood(null);
    setIsOpen(false);
  }, [text, selectedMood, addFeedback, addToast]);

  /* ── Close handler ──────────────────────────────────── */
  const handleClose = useCallback(() => {
    setText('');
    setSelectedMood(null);
    setIsOpen(false);
  }, []);

  return (
    <>
      {/* Floating trigger button -- fixed bottom-20 right-4 (above Vestor area) */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/50 bg-[#0a0a1a]/90 text-cyan-400 shadow-lg shadow-cyan-500/10 backdrop-blur-md transition-all hover:scale-105 hover:shadow-cyan-500/30"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Send feedback"
      >
        {/* Megaphone / chat icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 11 18-5v12L3 13v-2z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      </motion.button>

      {/* Modal overlay + sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
            />

            {/* Modal */}
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-[70] mx-auto max-w-md rounded-t-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 shadow-2xl sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' as const } }}
              exit={{ opacity: 0, y: 60, transition: { duration: 0.2 } }}
            >
              {/* Title */}
              <h2 className="mb-4 text-lg font-bold text-white">
                Send Feedback
              </h2>

              {/* Textarea */}
              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What's on your mind?"
                rows={4}
                className="mb-4 w-full resize-none rounded-lg border border-[#1a1a2e] bg-[#141423] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500/50"
              />

              {/* Mood selector */}
              <div className="mb-4">
                <p className="mb-2 text-xs uppercase tracking-wider text-gray-500">
                  How are you feeling?
                </p>
                <div className="flex gap-2">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() =>
                        setSelectedMood(
                          selectedMood === mood.emoji ? null : mood.emoji,
                        )
                      }
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border text-xl transition-all ${
                        selectedMood === mood.emoji
                          ? 'border-cyan-500 bg-cyan-500/10 scale-110'
                          : 'border-[#1a1a2e] bg-[#141423] hover:border-gray-600'
                      }`}
                      aria-label={mood.label}
                      title={mood.label}
                    >
                      {mood.emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleClose}
                  className="text-sm text-gray-500 transition-colors hover:text-gray-300"
                >
                  Cancel
                </button>
                <NeonButton
                  variant="primary"
                  size="sm"
                  onClick={handleSubmit}
                  disabled={!text.trim()}
                >
                  Send
                </NeonButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
