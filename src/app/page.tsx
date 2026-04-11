'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { usePlayerStore } from '@/stores/usePlayerStore';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { ProgressBar } from '@/components/ui/ProgressBar';

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const } },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0, 0, 0.2, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Floating Particles (pure CSS driven)                               */
/* ------------------------------------------------------------------ */

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="absolute block rounded-full bg-cyan-400/20"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.1,
            animation: `float-particle ${Math.random() * 20 + 15}s linear infinite`,
            animationDelay: `${Math.random() * -20}s`,
          }}
        />
      ))}

      {/* CSS keyframes injected inline */}
      <style>{`
        @keyframes float-particle {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? '' : '-'}40px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scan-line overlay for extra cyberpunk feel                         */
/* ------------------------------------------------------------------ */

function ScanLines() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background:
          'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  const profile = usePlayerStore((s) => s.profile);
  const hasProgress = profile.xp > 0 || profile.totalTradesExecuted > 0;

  const xpProgress =
    profile.xpToNextLevel > 0
      ? (profile.xp % profile.xpToNextLevel) / profile.xpToNextLevel
      : 0;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0f]">
      {/* Animated background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <Particles />
      <ScanLines />

      {/* Radial glow behind the hero */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="absolute top-1/2 left-1/3 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[100px]" />

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-20 flex flex-col items-center gap-8 px-6 text-center"
      >
        {/* Eyebrow */}
        <motion.div variants={fadeUp} className="flex items-center gap-2">
          <span className="h-px w-8 bg-cyan-500/40" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-500/60">
            Paper Trading Simulator
          </span>
          <span className="h-px w-8 bg-cyan-500/40" />
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={fadeUp}
          className="text-6xl font-black tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          <span className="text-glow-cyan text-[#00f0ff]">KIND</span>{' '}
          <span className="text-white">VEST</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="max-w-md text-lg text-gray-400 sm:text-xl"
        >
          Master the Markets. Risk Nothing.
        </motion.p>

        {/* CTA Cards */}
        <motion.div
          variants={fadeUp}
          className="mt-4 grid w-full max-w-2xl gap-6 sm:grid-cols-2"
        >
          {/* Free Play card */}
          <Link href="/simulator" className="group">
            <GlowCard glow="green" className="flex flex-col gap-4 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-xl text-emerald-400">
                  &#x2191;
                </span>
                <h2 className="text-lg font-bold text-white">Free Play</h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                Start paper trading with real-time market data. Build your
                portfolio, track P&amp;L, and climb the leaderboard.
              </p>
              <NeonButton variant="success" size="sm" className="mt-auto w-full">
                Start Trading
              </NeonButton>
            </GlowCard>
          </Link>

          {/* Scenarios card */}
          <Link href="/scenarios" className="group">
            <GlowCard glow="cyan" className="flex flex-col gap-4 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-xl text-cyan-400">
                  &#x25CE;
                </span>
                <h2 className="text-lg font-bold text-white">Scenarios</h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                Relive historic market events. Navigate crashes, bubbles, and
                rallies to earn XP and unlock achievements.
              </p>
              <NeonButton variant="primary" size="sm" className="mt-auto w-full">
                View Challenges
              </NeonButton>
            </GlowCard>
          </Link>
        </motion.div>

        {/* Player progress (if any) */}
        {hasProgress && (
          <motion.div
            variants={scaleFade}
            className="mt-6 w-full max-w-sm"
          >
            <GlowCard glow="gold" className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-yellow-400/40 bg-yellow-400/10 text-sm font-bold text-yellow-400 shadow-[0_0_10px_rgba(255,215,0,0.2)]">
                    {profile.level}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-white">
                      {profile.displayName}
                    </p>
                    <p className="text-[10px] text-gray-500">{profile.title}</p>
                  </div>
                </div>
                <span className="shimmer-gold text-xs font-bold">
                  {profile.xp} XP
                </span>
              </div>
              <ProgressBar value={xpProgress} color="gold" />
            </GlowCard>
          </motion.div>
        )}

        {/* Secondary links */}
        <motion.div
          variants={fadeUp}
          className="mt-2 flex items-center gap-4 text-xs text-gray-600"
        >
          <Link
            href="/leaderboard"
            className="transition-colors hover:text-cyan-400"
          >
            Leaderboard
          </Link>
          <span>&#x2022;</span>
          <Link
            href="/achievements"
            className="transition-colors hover:text-cyan-400"
          >
            Achievements
          </Link>
          <span>&#x2022;</span>
          <Link
            href="/profile"
            className="transition-colors hover:text-cyan-400"
          >
            Profile
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
