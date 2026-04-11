'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Sparkline } from '@/components/ui/Sparkline';

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

/* ------------------------------------------------------------------ */
/*  Floating stock ticker cards                                        */
/* ------------------------------------------------------------------ */

const tickers = [
  { symbol: 'AAPL', change: '+2.3%', color: '#00ff88', x: '8%', y: '18%', delay: 0 },
  { symbol: 'BTC', change: '-1.2%', color: '#ff3366', x: '82%', y: '22%', delay: 0.5 },
  { symbol: 'SPY', change: '+0.5%', color: '#00ff88', x: '75%', y: '68%', delay: 1.0 },
  { symbol: 'TSLA', change: '+4.1%', color: '#00ff88', x: '5%', y: '72%', delay: 1.5 },
  { symbol: 'NVDA', change: '+3.7%', color: '#00ff88', x: '88%', y: '45%', delay: 0.8 },
];

function FloatingTickers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block">
      {tickers.map((t) => (
        <motion.div
          key={t.symbol}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -12, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: t.delay, ease: 'easeOut' as const },
            y: { duration: 4, delay: t.delay, repeat: Infinity, ease: 'easeInOut' as const },
          }}
          className="absolute rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-2"
          style={{ left: t.x, top: t.y }}
        >
          <span className="text-xs font-bold text-white/80">{t.symbol}</span>
          <span className="ml-2 text-xs font-semibold" style={{ color: t.color }}>
            {t.change}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Feature cards data                                                 */
/* ------------------------------------------------------------------ */

const features: {
  icon: string;
  title: string;
  desc: string;
  glow: 'cyan' | 'green' | 'purple' | 'gold' | 'red';
}[] = [
  {
    icon: '\u{1F4CA}',
    title: 'Real Market Data',
    desc: 'Trade 5,000+ stocks, ETFs, crypto, and commodities with live prices from Yahoo Finance.',
    glow: 'cyan',
  },
  {
    icon: '\u{1F3AF}',
    title: 'Historical Scenarios',
    desc: 'Relive the 2008 crash, COVID crash, dot-com bubble. 15+ real historical events.',
    glow: 'red',
  },
  {
    icon: '\u{1F989}',
    title: 'AI Coach Vestor',
    desc: 'Your personal owl coach guides every trade with tips, warnings, and celebrations.',
    glow: 'purple',
  },
  {
    icon: '\u{26A1}',
    title: 'Level Up System',
    desc: 'Earn XP, unlock achievements, climb leagues. 25 levels from Beginner to Wall Street Legend.',
    glow: 'gold',
  },
  {
    icon: '\u{1F4F1}',
    title: 'Trade Anywhere',
    desc: 'Mobile-first design. Install as an app. Works offline.',
    glow: 'green',
  },
  {
    icon: '\u{1F3C6}',
    title: 'Compete & Learn',
    desc: 'Weekly leagues, 1v1 duels, team tournaments. Beat your friends.',
    glow: 'cyan',
  },
];

/* ------------------------------------------------------------------ */
/*  Mini dashboard preview data                                        */
/* ------------------------------------------------------------------ */

const positions = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    value: '$47,230',
    change: '+8.2%',
    color: '#00ff88',
    sparkData: [140, 142, 138, 145, 148, 146, 150, 153, 151, 155],
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    value: '$52,180',
    change: '+22.1%',
    color: '#00ff88',
    sparkData: [420, 435, 440, 438, 455, 470, 465, 480, 495, 510],
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    value: '$28,040',
    change: '-3.4%',
    color: '#ff3366',
    sparkData: [68000, 67500, 66000, 65500, 66200, 65000, 64800, 65200, 64500, 63800],
  },
];

/* ------------------------------------------------------------------ */
/*  How it works steps                                                 */
/* ------------------------------------------------------------------ */

const steps = [
  {
    num: '1',
    title: 'Pick your starting cash',
    desc: '$10K to $1M of virtual money',
    icon: '\u{1F4B0}',
  },
  {
    num: '2',
    title: 'Trade real stocks',
    desc: 'Buy Apple, short Tesla, trade Bitcoin \u2014 all risk-free',
    icon: '\u{1F4C8}',
  },
  {
    num: '3',
    title: 'Level up & compete',
    desc: 'Earn XP, climb leagues, unlock achievements',
    icon: '\u{1F680}',
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* ============================================================ */}
      {/*  SECTION 1 — HERO                                            */}
      {/* ============================================================ */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6">
        {/* Background grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]" />
        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[900px] rounded-full bg-cyan-500/8 blur-[160px]" />
        <div className="absolute top-2/3 left-1/3 h-[400px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />

        <FloatingTickers />

        {/* Hero content — immediately visible */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.15)]"
          >
            <span className="text-base">{'\u{1F3AE}'}</span>
            Free Investment Simulator &bull; No Real Money Required
          </motion.div>

          {/* Title — no fade, immediately visible */}
          <h1 className="text-6xl font-black tracking-tight sm:text-7xl lg:text-8xl leading-[1.05]">
            <span className="block text-[#f0f0f5]">Learn to Invest.</span>
            <span
              className="block text-[#00f0ff]"
              style={{
                textShadow:
                  '0 0 20px rgba(0,240,255,0.5), 0 0 60px rgba(0,240,255,0.3), 0 0 100px rgba(0,240,255,0.15)',
              }}
            >
              Risk Nothing.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-lg text-gray-300 leading-relaxed sm:text-xl">
            Trade real stocks with fake money. Master the markets through
            historical scenarios, AI coaching, and competitive leagues.
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
          >
            <Link href="/simulator">
              <Button
                variant="primary"
                size="2xl"
                className="!bg-cyan-500/20 !border-cyan-400/50 !text-cyan-100 shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(0,240,255,0.5)] hover:!bg-cyan-500/30 text-base sm:text-lg px-8"
              >
                Start Trading &mdash; It&apos;s Free
              </Button>
            </Link>
            <Link href="/scenarios">
              <Button
                variant="outline"
                size="2xl"
                className="text-base sm:text-lg px-8"
              >
                Try a Scenario
              </Button>
            </Link>
          </motion.div>

          {/* Social proof */}
          <p className="mt-8 text-sm text-gray-500">
            Join <span className="text-gray-400 font-semibold">0</span> investors
            already learning
          </p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1, ease: 'easeOut' as const }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
            className="h-10 w-6 rounded-full border-2 border-gray-600 flex items-start justify-center pt-2"
          >
            <div className="h-2 w-1 rounded-full bg-gray-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 2 — FEATURES                                        */}
      {/* ============================================================ */}
      <section className="relative py-24 px-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Everything you need to{' '}
              <span className="text-[#00f0ff]">master the markets</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((f) => (
              <motion.div key={f.title} variants={fadeUp}>
                <Card
                  variant="glow"
                  glow={f.glow}
                  size="lg"
                  className="h-full"
                >
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {f.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 3 — APP PREVIEW                                     */}
      {/* ============================================================ */}
      <section className="relative py-24 px-6 sm:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />
        <div className="relative mx-auto max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              See it in <span className="text-[#00f0ff]">action</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Card
              variant="glow"
              glow="cyan"
              size="lg"
              className="!p-6 sm:!p-8"
            >
              {/* Portfolio header */}
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total Portfolio Value</p>
                  <p className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    $127,450
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-400">
                    {'\u2191'} 12.4%
                  </span>
                  <span className="text-xs text-gray-500">all time</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 mb-6" />

              {/* Positions */}
              <div className="space-y-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Top Positions
                </p>
                {positions.map((p) => (
                  <div
                    key={p.symbol}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-sm font-bold text-white shrink-0">
                        {p.symbol.slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {p.symbol}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {p.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <Sparkline
                        data={p.sparkData}
                        width={80}
                        height={28}
                        color={p.color}
                        type="area"
                        className="hidden sm:inline-block"
                      />
                      <div className="text-right">
                        <p className="text-sm font-semibold text-white">
                          {p.value}
                        </p>
                        <p
                          className="text-xs font-semibold"
                          style={{ color: p.color }}
                        >
                          {p.change}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-gray-600">
                  Simulated portfolio &bull; Not real money
                </span>
                <span className="text-xs text-gray-600">
                  Level 12 &bull; Market Analyst
                </span>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 4 — HOW IT WORKS                                    */}
      {/* ============================================================ */}
      <section className="relative py-24 px-6 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              How it <span className="text-[#00f0ff]">works</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-8 sm:grid-cols-3"
          >
            {steps.map((s) => (
              <motion.div
                key={s.num}
                variants={fadeUp}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-3xl">
                  {s.icon}
                </div>
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#00f0ff]/10 text-sm font-bold text-[#00f0ff]">
                  {s.num}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 5 — CTA FOOTER                                     */}
      {/* ============================================================ */}
      <section className="relative py-24 px-6 sm:px-8">
        {/* Glow backdrop */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-[400px] w-[600px] rounded-full bg-cyan-500/5 blur-[150px]" />
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto max-w-2xl text-center"
        >
          <p className="text-5xl mb-4">{'\u{1F989}'}</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl mb-6">
            Ready to <span className="text-[#00f0ff]">start?</span>
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            No sign-up required. Pick your cash, build your portfolio, and
            become a market legend.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5">
            <Link href="/simulator">
              <Button
                variant="primary"
                size="2xl"
                className="!bg-cyan-500/20 !border-cyan-400/50 !text-cyan-100 shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(0,240,255,0.5)] hover:!bg-cyan-500/30 text-base sm:text-lg px-8"
              >
                Start Trading &mdash; It&apos;s Free
              </Button>
            </Link>
            <Link href="/scenarios">
              <Button
                variant="outline"
                size="2xl"
                className="text-base sm:text-lg px-8"
              >
                Try a Scenario
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Footer nav */}
        <div className="relative mt-20 flex items-center justify-center gap-6 text-xs text-gray-600">
          <Link
            href="/leaderboard"
            className="transition-colors hover:text-cyan-400"
          >
            Leaderboard
          </Link>
          <span>&bull;</span>
          <Link
            href="/achievements"
            className="transition-colors hover:text-cyan-400"
          >
            Achievements
          </Link>
          <span>&bull;</span>
          <Link
            href="/education"
            className="transition-colors hover:text-cyan-400"
          >
            Education
          </Link>
          <span>&bull;</span>
          <Link
            href="/profile"
            className="transition-colors hover:text-cyan-400"
          >
            Profile
          </Link>
        </div>
      </section>
    </div>
  );
}
