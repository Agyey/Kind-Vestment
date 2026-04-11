'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { VestorEmotion } from '@/types/mascot';

// ---- Size mapping ----
const SIZES = {
  xs: 24,
  sm: 40,
  md: 64,
  lg: 120,
  xl: 240,
} as const;

type VestorSize = keyof typeof SIZES;

interface VestorProps {
  size?: VestorSize;
  emotion?: VestorEmotion;
  className?: string;
  onClick?: () => void;
}

// ---- Emotion-based eye variants ----
function getEyeProps(emotion: VestorEmotion) {
  switch (emotion) {
    case 'happy':
    case 'cheering':
      return { scaleY: 0.6, curveUp: true }; // happy squint
    case 'excited':
    case 'celebrating':
      return { scaleY: 1.2, sparkle: true };
    case 'sad':
    case 'worried':
      return { scaleY: 0.8, droopy: true };
    case 'sleeping':
      return { scaleY: 0.05, closed: true };
    case 'shocked':
      return { scaleY: 1.3, wide: true };
    case 'winking':
      return { leftScaleY: 1, rightScaleY: 0.05 };
    case 'thinking':
      return { lookUp: true };
    case 'confused':
      return { leftScaleY: 0.8, rightScaleY: 1.1, tilt: true };
    case 'determined':
      return { scaleY: 0.85, focused: true };
    default:
      return { scaleY: 1 };
  }
}

// ---- Animation variants by emotion ----
function getBodyAnimation(emotion: VestorEmotion) {
  switch (emotion) {
    case 'neutral':
      return {
        animate: { y: [0, -2, 0] },
        transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'happy':
      return {
        animate: { y: [0, -4, 0] },
        transition: { duration: 0.3, repeat: 2, ease: 'easeOut' as const },
      };
    case 'excited':
      return {
        animate: { y: [0, -3, 0, -2, 0] },
        transition: { duration: 0.5, repeat: Infinity, ease: 'easeOut' as const },
      };
    case 'celebrating':
      return {
        animate: { rotate: [0, 360] },
        transition: { duration: 0.6, ease: 'easeOut' as const },
      };
    case 'sleeping':
      return {
        animate: { rotate: [-2, 2, -2] },
        transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'thinking':
      return {
        animate: { rotate: [0, 5, 0] },
        transition: { duration: 0.4, ease: 'easeOut' as const },
      };
    case 'shocked':
      return {
        animate: { y: [0, -6, 0] },
        transition: { duration: 0.2, ease: 'easeOut' as const },
      };
    case 'cheering':
      return {
        animate: { y: [0, -5, 0, -3, 0], scale: [1, 1.05, 1] },
        transition: { duration: 0.6, repeat: 2, ease: 'easeOut' as const },
      };
    case 'concerned':
    case 'worried':
      return {
        animate: { y: [0, -1, 0] },
        transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'determined':
      return {
        animate: { scale: [1, 1.02, 1] },
        transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const },
      };
    default:
      return {
        animate: { y: [0, -2, 0] },
        transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const },
      };
  }
}

export function Vestor({
  size = 'md',
  emotion = 'neutral',
  className,
  onClick,
}: VestorProps) {
  const px = SIZES[size];
  const prefersReducedMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const [eyeOffsetX, setEyeOffsetX] = useState(0);
  const [eyeOffsetY, setEyeOffsetY] = useState(0);
  const [tapped, setTapped] = useState(false);
  const blinkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lookTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ---- Eye blink: random every 3-7s ----
  const scheduleBlink = useCallback(() => {
    const delay = 3000 + Math.random() * 4000;
    blinkTimerRef.current = setTimeout(() => {
      if (emotion === 'sleeping') {
        scheduleBlink();
        return;
      }
      setIsBlinking(true);
      // Eyelid: close 80ms, hold 60ms, open 120ms = 260ms total
      setTimeout(() => setIsBlinking(false), 260);
      scheduleBlink();
    }, delay);
  }, [emotion]);

  useEffect(() => {
    scheduleBlink();
    return () => {
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
    };
  }, [scheduleBlink]);

  // ---- Idle look-around: eyes shift every 8-15s ----
  const scheduleLook = useCallback(() => {
    const delay = 8000 + Math.random() * 7000;
    lookTimerRef.current = setTimeout(() => {
      if (emotion === 'sleeping') {
        scheduleLook();
        return;
      }
      const ox = (Math.random() - 0.5) * 3;
      const oy = (Math.random() - 0.5) * 2;
      setEyeOffsetX(ox);
      setEyeOffsetY(oy);
      // Return to center after 1.5s
      setTimeout(() => {
        setEyeOffsetX(0);
        setEyeOffsetY(0);
      }, 1500);
      scheduleLook();
    }, delay);
  }, [emotion]);

  useEffect(() => {
    scheduleLook();
    return () => {
      if (lookTimerRef.current) clearTimeout(lookTimerRef.current);
    };
  }, [scheduleLook]);

  // ---- Tap reaction ----
  const handleClick = useCallback(() => {
    setTapped(true);
    setTimeout(() => setTapped(false), 400);
    onClick?.();
  }, [onClick]);

  const eyeProps = getEyeProps(emotion);
  const bodyAnim = getBodyAnimation(emotion);

  // Determine eye scale
  const leftEyeScaleY = isBlinking
    ? 0.05
    : ('leftScaleY' in eyeProps ? (eyeProps.leftScaleY ?? 1) : (eyeProps.scaleY ?? 1));
  const rightEyeScaleY = isBlinking
    ? 0.05
    : ('rightScaleY' in eyeProps ? (eyeProps.rightScaleY ?? 1) : (eyeProps.scaleY ?? 1));

  // Eye offset for "thinking" / "lookUp"
  const thinkOffsetY = 'lookUp' in eyeProps && eyeProps.lookUp ? -2 : 0;

  // E3-S08: Reduced motion — static pose, no animation
  const animateProps = prefersReducedMotion
    ? {}
    : {
        ...(bodyAnim.animate ?? {}),
        ...(tapped ? { y: -8, scale: 1.1 } : {}),
      };
  const transitionProps = prefersReducedMotion
    ? { duration: 0 }
    : tapped
      ? { duration: 0.15, ease: 'easeOut' as const }
      : (bodyAnim.transition ?? { duration: 3, repeat: Infinity, ease: 'easeInOut' as const });

  return (
    <motion.div
      className={cn('relative inline-flex cursor-pointer select-none', className)}
      style={{ width: px, height: px }}
      onClick={handleClick}
      animate={animateProps}
      transition={transitionProps}
      aria-label="Vestor the owl assistant"
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Body gradient */}
          <linearGradient id="vestor-body" x1="50" y1="10" x2="50" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6B42C2" />
            <stop offset="100%" stopColor="#2D1B69" />
          </linearGradient>
          {/* Eye glow */}
          <radialGradient id="vestor-eye-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#F5A623" />
            <stop offset="80%" stopColor="#E8951A" />
            <stop offset="100%" stopColor="#D4820F" />
          </radialGradient>
          {/* Belly gradient */}
          <linearGradient id="vestor-belly" x1="50" y1="50" x2="50" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4A2D8C" />
            <stop offset="100%" stopColor="#3D2175" />
          </linearGradient>
          {/* Visor gradient */}
          <linearGradient id="vestor-visor" x1="30" y1="28" x2="70" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Body: round owl shape */}
        <ellipse cx="50" cy="58" rx="35" ry="38" fill="url(#vestor-body)" />

        {/* Belly: lighter oval */}
        <ellipse cx="50" cy="68" rx="22" ry="20" fill="url(#vestor-belly)" />

        {/* Ear tufts */}
        <path d="M25 30 L18 10 L33 25 Z" fill="#5B35B0" />
        <path d="M75 30 L82 10 L67 25 Z" fill="#5B35B0" />
        <path d="M26 28 L21 14 L32 24 Z" fill="#7C4DDB" opacity="0.5" />
        <path d="M74 28 L79 14 L68 24 Z" fill="#7C4DDB" opacity="0.5" />

        {/* Visor (green, translucent) */}
        {(emotion === 'teaching' || emotion === 'determined') && (
          <rect
            x="28"
            y="34"
            width="44"
            height="8"
            rx="4"
            fill="url(#vestor-visor)"
            opacity="0.9"
          />
        )}

        {/* Facial disc (lighter circle around eyes) */}
        <ellipse cx="50" cy="44" rx="28" ry="22" fill="#3D2175" opacity="0.5" />

        {/* Left eye container */}
        <g transform={`translate(${36 + eyeOffsetX}, ${42 + eyeOffsetY + thinkOffsetY})`}>
          {/* Eye white/glow */}
          <ellipse
            cx="0"
            cy="0"
            rx="10"
            ry={10 * (leftEyeScaleY ?? 1)}
            fill="url(#vestor-eye-glow)"
            style={{ transition: 'ry 0.08s ease' }}
          />
          {/* Pupil */}
          {leftEyeScaleY > 0.1 && (
            <circle
              cx={eyeOffsetX * 0.8}
              cy={eyeOffsetY * 0.5}
              r={4}
              fill="#1a0a30"
              style={{ transition: 'cx 0.3s ease, cy 0.3s ease' }}
            />
          )}
          {/* Highlight */}
          {leftEyeScaleY > 0.1 && (
            <circle cx="-3" cy="-3" r="2" fill="white" opacity="0.7" />
          )}
        </g>

        {/* Right eye container */}
        <g transform={`translate(${64 + eyeOffsetX}, ${42 + eyeOffsetY + thinkOffsetY})`}>
          <ellipse
            cx="0"
            cy="0"
            rx="10"
            ry={10 * (rightEyeScaleY ?? 1)}
            fill="url(#vestor-eye-glow)"
            style={{ transition: 'ry 0.08s ease' }}
          />
          {rightEyeScaleY > 0.1 && (
            <circle
              cx={eyeOffsetX * 0.8}
              cy={eyeOffsetY * 0.5}
              r={4}
              fill="#1a0a30"
              style={{ transition: 'cx 0.3s ease, cy 0.3s ease' }}
            />
          )}
          {rightEyeScaleY > 0.1 && (
            <circle cx="-3" cy="-3" r="2" fill="white" opacity="0.7" />
          )}
        </g>

        {/* Happy eye curves (replace normal eyes with arcs) */}
        {'curveUp' in eyeProps && eyeProps.curveUp && (
          <>
            <path d="M27 42 Q36 36 45 42" stroke="#F5A623" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M55 42 Q64 36 73 42" stroke="#F5A623" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Beak */}
        <path
          d="M46 54 L50 60 L54 54 Z"
          fill="#F59E0B"
          stroke="#D97706"
          strokeWidth="0.5"
        />

        {/* Feet */}
        <g>
          <path d="M38 93 L34 98 L38 97 L42 98 L38 93" fill="#D97706" />
          <path d="M62 93 L58 98 L62 97 L66 98 L62 93" fill="#D97706" />
        </g>

        {/* Sparkle particles for excited */}
        {'sparkle' in eyeProps && eyeProps.sparkle && (
          <>
            <circle cx="20" cy="25" r="1.5" fill="#FFD700" opacity="0.8">
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="0.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="80" cy="20" r="1" fill="#FFD700" opacity="0.6">
              <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle cx="15" cy="55" r="1.2" fill="#00f0ff" opacity="0.7">
              <animate attributeName="opacity" values="0.7;0.2;0.7" dur="0.9s" repeatCount="indefinite" />
            </circle>
            <circle cx="85" cy="60" r="1" fill="#00f0ff" opacity="0.5">
              <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.1s" repeatCount="indefinite" />
            </circle>
          </>
        )}

        {/* Sleeping Zzz */}
        {emotion === 'sleeping' && (
          <g>
            <text x="68" y="28" fontSize="10" fill="#9ca3af" fontFamily="monospace" opacity="0.7">
              Z
              <animate attributeName="y" values="28;22;28" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0.3;0.7" dur="2s" repeatCount="indefinite" />
            </text>
            <text x="76" y="20" fontSize="7" fill="#9ca3af" fontFamily="monospace" opacity="0.5">
              z
              <animate attributeName="y" values="20;15;20" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2.5s" repeatCount="indefinite" />
            </text>
            <text x="82" y="14" fontSize="5" fill="#9ca3af" fontFamily="monospace" opacity="0.3">
              z
              <animate attributeName="y" values="14;10;14" dur="3s" repeatCount="indefinite" />
            </text>
          </g>
        )}

        {/* Thinking bubble */}
        {emotion === 'thinking' && (
          <g>
            <circle cx="78" cy="26" r="3" fill="#4b5563" opacity="0.6" />
            <circle cx="82" cy="20" r="2" fill="#4b5563" opacity="0.5" />
            <circle cx="85" cy="15" r="1.5" fill="#4b5563" opacity="0.4" />
          </g>
        )}

        {/* Teaching glasses overlay */}
        {emotion === 'teaching' && (
          <g opacity="0.85">
            <circle cx="36" cy="42" r="12" stroke="#10B981" strokeWidth="1.5" fill="none" />
            <circle cx="64" cy="42" r="12" stroke="#10B981" strokeWidth="1.5" fill="none" />
            <line x1="48" y1="42" x2="52" y2="42" stroke="#10B981" strokeWidth="1.5" />
            <line x1="24" y1="42" x2="18" y2="38" stroke="#10B981" strokeWidth="1.5" />
            <line x1="76" y1="42" x2="82" y2="38" stroke="#10B981" strokeWidth="1.5" />
          </g>
        )}

        {/* Worried brow lines */}
        {(emotion === 'worried' || emotion === 'concerned') && (
          <g>
            <line x1="28" y1="30" x2="38" y2="33" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="30" x2="62" y2="33" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* Sad mouth */}
        {emotion === 'sad' && (
          <path d="M42 66 Q50 62 58 66" stroke="#9ca3af" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        )}

        {/* Happy mouth */}
        {(emotion === 'happy' || emotion === 'cheering' || emotion === 'celebrating') && (
          <path d="M42 62 Q50 68 58 62" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </motion.div>
  );
}
