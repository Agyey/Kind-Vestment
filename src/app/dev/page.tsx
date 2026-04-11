'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { NeonButton } from '@/components/ui/NeonButton';
import { Card } from '@/components/ui/Card';
import { GlowCard } from '@/components/ui/GlowCard';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Modal } from '@/components/ui/Modal';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Skeleton } from '@/components/ui/Skeleton';
import { CyberpunkBadge } from '@/components/ui/CyberpunkBadge';
import { useToastStore } from '@/stores/useToastStore';
import { colors } from '@/lib/tokens';
import { cn } from '@/lib/cn';

const SPACING_SCALE = [1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-cyan-400 border-b border-white/10 pb-2">{title}</h2>
      {children}
    </div>
  );
}

export default function DevToolsPage() {
  const [showModal, setShowModal] = useState(false);
  const addToast = useToastStore((s) => s.add);

  return (
    <div className="min-h-screen bg-background p-6 space-y-12 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Developer Tools</h1>
        <p className="text-white/50 text-sm">Component gallery, tokens, and design system reference.</p>
      </div>

      {/* Color Palette */}
      <Section title="Color Palette">
        <div className="space-y-4">
          {Object.entries(colors).map(([name, shades]) => (
            <div key={name}>
              <p className="text-sm text-white/60 mb-2 capitalize">{name}</p>
              <div className="flex gap-1 flex-wrap">
                {typeof shades === 'object' &&
                  Object.entries(shades).map(([shade, hex]) => (
                    <div key={shade} className="text-center">
                      <div
                        className="w-12 h-12 rounded-lg border border-white/10"
                        style={{ backgroundColor: hex as string }}
                      />
                      <p className="text-[10px] text-white/40 mt-1">{shade}</p>
                      <p className="text-[9px] text-white/30 font-mono">{hex as string}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography Scale */}
      <Section title="Typography Scale">
        <div className="space-y-3">
          {[
            { cls: 'text-4xl font-bold', label: '4xl Bold' },
            { cls: 'text-3xl font-bold', label: '3xl Bold' },
            { cls: 'text-2xl font-semibold', label: '2xl Semibold' },
            { cls: 'text-xl font-semibold', label: 'xl Semibold' },
            { cls: 'text-lg font-medium', label: 'lg Medium' },
            { cls: 'text-base', label: 'Base' },
            { cls: 'text-sm', label: 'Small' },
            { cls: 'text-xs', label: 'Extra Small' },
            { cls: 'text-[10px]', label: '10px' },
          ].map(({ cls, label }) => (
            <div key={label} className="flex items-baseline gap-4">
              <span className="text-xs text-white/30 w-28 shrink-0 font-mono">{label}</span>
              <span className={cn('text-white', cls)}>The quick brown fox jumps over the lazy dog</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Spacing Scale */}
      <Section title="Spacing Scale">
        <div className="flex flex-wrap gap-3 items-end">
          {SPACING_SCALE.map((s) => (
            <div key={s} className="text-center">
              <div
                className="bg-cyan-500/30 border border-cyan-500/50 rounded"
                style={{ width: `${s * 4}px`, height: `${s * 4}px` }}
              />
              <p className="text-[10px] text-white/40 mt-1">{s}</p>
              <p className="text-[9px] text-white/30">{s * 4}px</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Button Variants */}
      <Section title="Button Variants">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" size="sm">Primary SM</Button>
          <Button variant="primary" size="md">Primary MD</Button>
          <Button variant="primary" size="lg">Primary LG</Button>
          <Button variant="secondary" size="md">Secondary</Button>
          <Button variant="ghost" size="md">Ghost</Button>
          <Button variant="danger" size="md">Danger</Button>
          <Button variant="primary" size="md" disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap gap-3 mt-3">
          <NeonButton>Neon Primary</NeonButton>
          <NeonButton variant="success">Neon Success</NeonButton>
          <NeonButton variant="danger">Neon Danger</NeonButton>
          <NeonButton variant="ghost">Neon Ghost</NeonButton>
        </div>
      </Section>

      {/* Card Variants */}
      <Section title="Card Variants">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-white mb-1">Default Card</h3>
            <p className="text-xs text-white/50">Standard card with glass effect.</p>
          </Card>
          <GlowCard className="p-4">
            <h3 className="text-sm font-semibold text-white mb-1">Glow Card</h3>
            <p className="text-xs text-white/50">Card with neon glow effect.</p>
          </GlowCard>
          <Card className="p-4 border-cyan-500/30">
            <h3 className="text-sm font-semibold text-cyan-400 mb-1">Accent Card</h3>
            <p className="text-xs text-white/50">Card with accent border.</p>
          </Card>
        </div>
      </Section>

      {/* Input States */}
      <Section title="Input States">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <Input label="Default" placeholder="Enter text..." />
          <Input label="With Value" value="Hello World" readOnly />
          <Input label="Disabled" placeholder="Disabled" disabled />
          <Input label="Error" placeholder="Invalid" errorMessage="This field is required" />
          <Select label="Select" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
          <Textarea label="Textarea" placeholder="Write something..." />
        </div>
      </Section>

      {/* Progress & Loading */}
      <Section title="Progress & Loading">
        <div className="space-y-4 max-w-md">
          <ProgressBar value={0.25} label="25%" showPercent />
          <ProgressBar value={0.5} color="green" label="50%" showPercent />
          <ProgressBar value={0.75} color="gold" label="75%" showPercent />
          <ProgressBar value={1.0} color="purple" label="100%" showPercent />
          <div className="flex gap-4 items-center">
            <LoadingSpinner />
            <span className="text-sm text-white/50">Loading Spinner</span>
          </div>
          <div className="flex gap-4">
            <Skeleton className="w-24 h-4" />
            <Skeleton className="w-32 h-4" />
            <Skeleton className="w-16 h-4" />
          </div>
        </div>
      </Section>

      {/* Badges */}
      <Section title="Badges">
        <div className="flex flex-wrap gap-3">
          <CyberpunkBadge label="Common" variant="common" />
          <CyberpunkBadge label="Rare" variant="rare" />
          <CyberpunkBadge label="Epic" variant="epic" />
          <CyberpunkBadge label="Legendary" variant="legendary" />
          <CyberpunkBadge label="Profit" variant="profit" />
          <CyberpunkBadge label="Loss" variant="loss" />
        </div>
      </Section>

      {/* Toast Triggers */}
      <Section title="Toast Triggers">
        <div className="flex flex-wrap gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={() => addToast({ type: 'success', title: 'Trade executed successfully!', duration: 3000 })}
          >
            Success Toast
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => addToast({ type: 'info', title: 'Market opens in 30 minutes.', duration: 3000 })}
          >
            Info Toast
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => addToast({ type: 'warning', title: 'Position approaching stop loss.', duration: 3000 })}
          >
            Warning Toast
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => addToast({ type: 'error', title: 'Insufficient funds for this trade.', duration: 5000 })}
          >
            Error Toast
          </Button>
        </div>
      </Section>

      {/* Modal Demo */}
      <Section title="Modal Demo">
        <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
          Open Modal
        </Button>
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <div className="space-y-4 p-6">
            <h2 className="text-lg font-semibold text-white">Example Modal</h2>
            <p className="text-sm text-white/60">
              This is an example modal dialog. It supports keyboard navigation (Esc to close)
              and click-outside-to-dismiss.
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => setShowModal(false)}>Confirm</Button>
            </div>
          </div>
        </Modal>
      </Section>

      {/* Animation Demo */}
      <Section title="Framer Motion Animations">
        <div className="flex gap-4">
          {['Scale', 'Slide', 'Fade'].map((name, i) => (
            <motion.div
              key={name}
              className="w-20 h-20 rounded-lg bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center text-xs text-white/60"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, ease: 'easeOut' as const }}
              whileHover={{ scale: 1.1 }}
            >
              {name}
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}
