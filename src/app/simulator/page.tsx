'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { GlowCard } from '@/components/ui/GlowCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { usePortfolioStore } from '@/stores/usePortfolioStore';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';

const principalOptions = [10_000, 50_000, 100_000, 500_000, 1_000_000];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function SimulatorSetupPage() {
  return (
    <Suspense>
      <SimulatorSetupContent />
    </Suspense>
  );
}

function SimulatorSetupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const createSession = usePortfolioStore((s) => s.createSession);
  const existingSession = usePortfolioStore((s) => s.session);

  const [fundName, setFundName] = useState('');
  const [principal, setPrincipal] = useState<number>(100_000);

  // Quick Start: auto-create session and redirect when ?quickstart=true
  useEffect(() => {
    if (searchParams.get('quickstart') === 'true') {
      createSession('My Portfolio', 'freeplay', 100_000);
      router.replace('/simulator/trade');
    }
  }, [searchParams, createSession, router]);

  function handleQuickStart() {
    createSession('My Portfolio', 'freeplay', 100_000);
    router.push('/simulator/trade');
  }

  function handleStart() {
    const name = fundName.trim() || 'My Fund';
    createSession(name, 'freeplay', principal);
    router.push('/simulator/portfolio');
  }

  return (
    <AppShell>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-3xl px-4 py-12"
      >
        {/* Heading */}
        <motion.div variants={fadeUp} className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Create Your Fund
          </h1>
          <p className="mt-3 text-gray-500">
            Choose a name and starting capital to begin free play trading.
          </p>
        </motion.div>

        {/* Quick Start — prominent CTA */}
        <motion.div variants={fadeUp} className="mb-10">
          <GlowCard
            glow="cyan"
            className="flex flex-col items-center py-8 px-6 text-center"
          >
            <span className="mb-3 text-4xl">{'\u{26A1}'}</span>
            <h2 className="text-2xl font-bold text-white mb-2">Quick Start</h2>
            <p className="text-sm text-gray-400 mb-6 max-w-md">
              Jump straight into trading with $100,000 in virtual cash.
              No setup needed.
            </p>
            <NeonButton
              variant="primary"
              size="lg"
              onClick={handleQuickStart}
              className="min-w-[240px] text-lg"
            >
              Start Trading Now
            </NeonButton>
          </GlowCard>
        </motion.div>

        {/* Divider */}
        <motion.div variants={fadeUp} className="mb-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#1a1a2e]" />
          <span className="text-xs uppercase tracking-wider text-gray-600">
            or customize your fund
          </span>
          <div className="h-px flex-1 bg-[#1a1a2e]" />
        </motion.div>

        {/* Existing session notice */}
        {existingSession && (
          <motion.div
            variants={fadeUp}
            className="mb-8 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-amber-400"
          >
            You have an active session ({existingSession.fundName}). Starting a
            new session will replace it.
          </motion.div>
        )}

        {/* Fund name input */}
        <motion.div variants={fadeUp} className="mb-8">
          <label
            htmlFor="fund-name"
            className="mb-2 block text-sm font-medium text-gray-400"
          >
            Fund Name
          </label>
          <input
            id="fund-name"
            type="text"
            value={fundName}
            onChange={(e) => setFundName(e.target.value)}
            placeholder="e.g. Apex Capital"
            maxLength={40}
            className={cn(
              'w-full rounded-lg border border-[#1a1a2e] bg-[#0d0d1a] px-4 py-3',
              'text-white placeholder-gray-600',
              'outline-none transition-all duration-200',
              'focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20',
            )}
          />
        </motion.div>

        {/* Principal selection */}
        <motion.div variants={fadeUp} className="mb-10">
          <label className="mb-3 block text-sm font-medium text-gray-400">
            Starting Principal
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {principalOptions.map((amount) => (
              <GlowCard
                key={amount}
                glow={principal === amount ? 'cyan' : 'none'}
                onClick={() => setPrincipal(amount)}
                className={cn(
                  'flex flex-col items-center justify-center py-4 transition-all',
                  principal === amount
                    ? 'border-cyan-500/50 bg-cyan-500/5'
                    : 'hover:bg-white/[0.02]',
                )}
              >
                <span
                  className={cn(
                    'text-lg font-bold tabular-nums',
                    principal === amount ? 'text-cyan-400' : 'text-gray-300',
                  )}
                >
                  {formatCurrency(amount, true)}
                </span>
              </GlowCard>
            ))}
          </div>
        </motion.div>

        {/* Start button */}
        <motion.div variants={fadeUp} className="flex justify-center">
          <NeonButton
            variant="primary"
            size="lg"
            onClick={handleStart}
            className="min-w-[200px] text-base"
          >
            Start Trading
          </NeonButton>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
