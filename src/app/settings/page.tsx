'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { ThemePicker } from '@/components/settings/ThemePicker';
import { AccessibilitySettings } from '@/components/settings/AccessibilitySettings';
import { AccountManager } from '@/components/settings/AccountManager';
import { useNotificationStore, type NotificationType } from '@/stores/useNotificationStore';
import { exportAllData } from '@/lib/data-export';

type Section = 'account' | 'appearance' | 'notifications' | 'privacy' | 'accessibility' | 'sound' | 'data';

const SECTIONS: { id: Section; label: string; icon: string }[] = [
  { id: 'account', label: 'Account', icon: '\u263A' },
  { id: 'appearance', label: 'Appearance', icon: '\u2600' },
  { id: 'notifications', label: 'Notifications', icon: '\u266A' },
  { id: 'accessibility', label: 'Accessibility', icon: '\u2691' },
  { id: 'data', label: 'Data', icon: '\u21E9' },
];

const NOTIF_TYPES: { type: NotificationType; label: string; description: string }[] = [
  { type: 'trade', label: 'Trades', description: 'Order fills and trade confirmations' },
  { type: 'social', label: 'Social', description: 'Follows, likes, and mentions' },
  { type: 'achievement', label: 'Achievements', description: 'Badge unlocks and milestones' },
  { type: 'alert', label: 'Price Alerts', description: 'Price target notifications' },
  { type: 'education', label: 'Education', description: 'Learning reminders and tips' },
  { type: 'system', label: 'System', description: 'App updates and maintenance' },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn('w-11 h-6 rounded-full transition-colors relative shrink-0', checked ? 'bg-cyan-500/40' : 'bg-gray-700')}
    >
      <div className={cn('w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform', checked ? 'translate-x-[22px]' : 'translate-x-0.5')} />
    </button>
  );
}

export default function SettingsPage() {
  const [expanded, setExpanded] = useState<Section | null>('account');
  const { preferences, setPreference } = useNotificationStore();

  const toggle = (section: Section) => setExpanded(expanded === section ? null : section);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
        </motion.div>

        {SECTIONS.map((section) => (
          <Card key={section.id} size="sm">
            <button
              onClick={() => toggle(section.id)}
              className="w-full flex items-center justify-between py-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{section.icon}</span>
                <span className="text-sm font-semibold text-white">{section.label}</span>
              </div>
              <motion.span
                animate={{ rotate: expanded === section.id ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-gray-500"
              >
                &#9662;
              </motion.span>
            </button>

            <AnimatePresence>
              {expanded === section.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' as const }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-[#1a1a2e] mt-3">
                    {section.id === 'account' && <AccountManager />}
                    {section.id === 'appearance' && <ThemePicker />}
                    {section.id === 'notifications' && (
                      <div className="space-y-1">
                        {NOTIF_TYPES.map((nt) => (
                          <div key={nt.type} className="flex items-center justify-between py-2">
                            <div>
                              <p className="text-sm text-gray-200">{nt.label}</p>
                              <p className="text-xs text-gray-500">{nt.description}</p>
                            </div>
                            <Toggle checked={preferences[nt.type]} onChange={(v) => setPreference(nt.type, v)} />
                          </div>
                        ))}
                      </div>
                    )}
                    {section.id === 'accessibility' && <AccessibilitySettings />}
                    {section.id === 'data' && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-xs font-semibold text-gray-400 uppercase mb-2">Export Data</h3>
                          <p className="text-xs text-gray-500 mb-3">Download all your Kind Vest data as a JSON file including profile, portfolios, trades, achievements, and settings.</p>
                          <Button variant="primary" size="sm" onClick={exportAllData}>Export All Data</Button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>
    </div>
  );
}
