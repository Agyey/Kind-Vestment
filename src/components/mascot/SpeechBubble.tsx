'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

interface SpeechBubbleProps {
  text: string;
  isVisible: boolean;
  position?: 'top' | 'right' | 'bottom';
  onDismiss?: () => void;
  className?: string;
}

const CHARS_PER_SEC = 30;

export function SpeechBubble({
  text,
  isVisible,
  position = 'top',
  onDismiss,
  className,
}: SpeechBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef = useRef(0);

  // Typing effect
  useEffect(() => {
    if (!isVisible || !text) {
      setDisplayedText('');
      setIsTyping(false);
      indexRef.current = 0;
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    setDisplayedText('');
    indexRef.current = 0;
    setIsTyping(true);

    const msPerChar = 1000 / CHARS_PER_SEC;
    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current >= text.length) {
        setDisplayedText(text);
        setIsTyping(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
      } else {
        setDisplayedText(text.slice(0, indexRef.current));
      }
    }, msPerChar);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text, isVisible]);

  const handleDismiss = useCallback(() => {
    onDismiss?.();
  }, [onDismiss]);

  // Position-dependent animation origin
  const getOriginStyle = () => {
    switch (position) {
      case 'top':
        return { originX: 0.5, originY: 1 };
      case 'right':
        return { originX: 0, originY: 0.8 };
      case 'bottom':
        return { originX: 0.5, originY: 0 };
      default:
        return { originX: 0.5, originY: 1 };
    }
  };

  // Tail position classes
  const getTailClasses = () => {
    switch (position) {
      case 'top':
        return 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full';
      case 'right':
        return 'left-0 top-3/4 -translate-x-full -translate-y-1/2';
      case 'bottom':
        return 'top-0 left-1/2 -translate-x-1/2 -translate-y-full rotate-180';
      default:
        return 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full';
    }
  };

  const origin = getOriginStyle();

  return (
    <AnimatePresence>
      {isVisible && text && (
        <motion.div
          className={cn(
            'relative max-w-[280px] rounded-xl border border-cyan-500/30 bg-[#0d0d1a]/95 px-3 py-2 backdrop-blur-sm',
            className,
          )}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' as const }}
          style={{
            transformOrigin: `${origin.originX * 100}% ${origin.originY * 100}%`,
          }}
          onClick={handleDismiss}
          role="status"
          aria-live="polite"
          tabIndex={0}
        >
          {/* Speech text */}
          <p className="text-xs leading-relaxed text-gray-200">
            {displayedText}
            {isTyping && (
              <span className="ml-0.5 inline-block animate-pulse text-cyan-400">|</span>
            )}
          </p>

          {/* Tail / pointer */}
          <div className={cn('absolute', getTailClasses())}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M0 0 L6 8 L12 0" fill="#0d0d1a" stroke="none" />
              <path d="M0 0 L6 8 L12 0" fill="none" stroke="rgba(0,240,255,0.3)" strokeWidth="1" />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
