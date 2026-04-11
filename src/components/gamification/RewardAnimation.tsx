'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

// ============================================================
// Confetti burst (CSS/DOM particles, no heavy library)
// ============================================================

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  delay: number;
}

const CONFETTI_COLORS = ['#FFD700', '#00f0ff', '#10B981', '#F59E0B', '#EC4899', '#6B42C2'];

function generateParticles(count: number): ConfettiParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80, // 10-90% of viewport width
    y: -5 - Math.random() * 10, // start above viewport
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 4 + Math.random() * 6,
    rotation: Math.random() * 360,
    delay: Math.random() * 0.5,
  }));
}

export function Confetti({ onComplete }: { onComplete?: () => void }) {
  const [particles] = useState(() => generateParticles(50));

  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
            borderRadius: 1,
          }}
          initial={{ y: `${p.y}vh`, rotate: p.rotation, opacity: 1 }}
          animate={{
            y: '110vh',
            rotate: p.rotation + 720,
            opacity: [1, 1, 0],
            x: [0, (Math.random() - 0.5) * 100],
          }}
          transition={{
            duration: 2 + Math.random(),
            delay: p.delay,
            ease: 'easeOut' as const,
          }}
        />
      ))}
    </div>
  );
}

// ============================================================
// Coin burst — small gold coins fly up from a point
// ============================================================

interface CoinBurstProps {
  x: number;
  y: number;
  onComplete?: () => void;
}

export function CoinBurst({ x, y, onComplete }: CoinBurstProps) {
  const coins = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.5,
    distance: 30 + Math.random() * 40,
    delay: Math.random() * 0.15,
  }));

  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      {coins.map((coin) => (
        <motion.div
          key={coin.id}
          className="absolute flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-amber-900 shadow-md"
          style={{ left: x - 8, top: y - 8 }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            x: Math.cos(coin.angle) * coin.distance,
            y: Math.sin(coin.angle) * coin.distance - 40,
            scale: [0, 1.2, 0.8],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 0.8,
            delay: coin.delay,
            ease: 'easeOut' as const,
          }}
        >
          $
        </motion.div>
      ))}
    </div>
  );
}

// ============================================================
// Badge reveal — badge scales from 0 with bounce + glow
// ============================================================

interface BadgeRevealProps {
  icon: string;
  title: string;
  rarity?: string;
  onComplete?: () => void;
}

const RARITY_GLOW: Record<string, string> = {
  common: 'shadow-[0_0_20px_rgba(156,163,175,0.3)]',
  uncommon: 'shadow-[0_0_20px_rgba(34,197,94,0.4)]',
  rare: 'shadow-[0_0_25px_rgba(59,130,246,0.5)]',
  epic: 'shadow-[0_0_30px_rgba(168,85,247,0.5)]',
  legendary: 'shadow-[0_0_40px_rgba(245,158,11,0.6)]',
};

export function BadgeReveal({ icon, title, rarity = 'common', onComplete }: BadgeRevealProps) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center">
      <motion.div
        className={cn(
          'flex flex-col items-center gap-3 rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a]/95 px-8 py-6 backdrop-blur-sm',
          RARITY_GLOW[rarity],
        )}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 15,
        }}
      >
        {/* Glow pulse behind icon */}
        <motion.div
          className="relative"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const }}
        >
          <span className="text-5xl">{icon}</span>
        </motion.div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-gray-400">Achievement Unlocked!</p>
      </motion.div>
    </div>
  );
}

// ============================================================
// Level-up overlay — full-screen with number animation
// ============================================================

interface LevelUpOverlayProps {
  newLevel: number;
  onComplete?: () => void;
}

export function LevelUpOverlay({ newLevel, onComplete }: LevelUpOverlayProps) {
  const oldLevel = newLevel - 1;

  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' as const }}
      />

      {/* Content */}
      <motion.div
        className="relative flex flex-col items-center gap-4"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
      >
        {/* Particle ring */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-cyan-400"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos(angle) * 80,
                y: Math.sin(angle) * 80,
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: 0.2 + i * 0.05,
                ease: 'easeOut' as const,
              }}
            />
          );
        })}

        <p className="text-sm font-medium uppercase tracking-widest text-cyan-400">
          Level Up!
        </p>

        {/* Number animation: old -> new */}
        <div className="relative h-20 w-32 overflow-hidden">
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-6xl font-black text-gray-500"
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' as const }}
          >
            {oldLevel}
          </motion.span>
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-6xl font-black text-amber-400 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' as const }}
          >
            {newLevel}
          </motion.span>
        </div>

        {/* Vestor celebrating emoji (placeholder) */}
        <motion.span
          className="text-4xl"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ duration: 0.4, delay: 1.2, ease: 'easeOut' as const }}
        >
          {'\uD83E\uDD89'}
        </motion.span>
      </motion.div>
    </div>
  );
}

// ============================================================
// useRewardAnimations hook
// ============================================================

interface ActiveAnimation {
  id: string;
  type: 'confetti' | 'coinBurst' | 'badgeReveal' | 'levelUp';
  props: Record<string, unknown>;
}

export function useRewardAnimations() {
  const [animations, setAnimations] = useState<ActiveAnimation[]>([]);
  const idCounter = useRef(0);

  const removeAnimation = useCallback((id: string) => {
    setAnimations((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const triggerConfetti = useCallback(() => {
    const id = `confetti-${++idCounter.current}`;
    setAnimations((prev) => [...prev, { id, type: 'confetti', props: {} }]);
  }, []);

  const triggerCoinBurst = useCallback((x: number, y: number) => {
    const id = `coin-${++idCounter.current}`;
    setAnimations((prev) => [...prev, { id, type: 'coinBurst', props: { x, y } }]);
  }, []);

  const triggerBadgeReveal = useCallback((icon: string, title: string, rarity?: string) => {
    const id = `badge-${++idCounter.current}`;
    setAnimations((prev) => [
      ...prev,
      { id, type: 'badgeReveal', props: { icon, title, rarity } },
    ]);
  }, []);

  const triggerLevelUp = useCallback((newLevel: number) => {
    const id = `level-${++idCounter.current}`;
    setAnimations((prev) => [...prev, { id, type: 'levelUp', props: { newLevel } }]);
  }, []);

  // Render component for all active animations
  const RewardAnimations = useCallback(() => {
    return (
      <AnimatePresence>
        {animations.map((anim) => {
          switch (anim.type) {
            case 'confetti':
              return (
                <Confetti
                  key={anim.id}
                  onComplete={() => removeAnimation(anim.id)}
                />
              );
            case 'coinBurst':
              return (
                <CoinBurst
                  key={anim.id}
                  x={anim.props.x as number}
                  y={anim.props.y as number}
                  onComplete={() => removeAnimation(anim.id)}
                />
              );
            case 'badgeReveal':
              return (
                <BadgeReveal
                  key={anim.id}
                  icon={anim.props.icon as string}
                  title={anim.props.title as string}
                  rarity={anim.props.rarity as string}
                  onComplete={() => removeAnimation(anim.id)}
                />
              );
            case 'levelUp':
              return (
                <LevelUpOverlay
                  key={anim.id}
                  newLevel={anim.props.newLevel as number}
                  onComplete={() => removeAnimation(anim.id)}
                />
              );
            default:
              return null;
          }
        })}
      </AnimatePresence>
    );
  }, [animations, removeAnimation]);

  return {
    triggerConfetti,
    triggerCoinBurst,
    triggerBadgeReveal,
    triggerLevelUp,
    RewardAnimations,
  };
}
