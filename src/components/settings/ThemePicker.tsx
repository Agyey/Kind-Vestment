'use client';

import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useThemeStore, type ThemeMode } from '@/stores/useThemeStore';

const THEMES: { mode: ThemeMode; label: string; description: string; bg: string; text: string; accent: string }[] = [
  { mode: 'dark', label: 'Dark', description: 'Default dark theme', bg: '#0a0a0f', text: '#e2e8f0', accent: '#00f0ff' },
  { mode: 'light', label: 'Light', description: 'Light background', bg: '#f8f9fa', text: '#1a1a2e', accent: '#0066cc' },
  { mode: 'cyberpunk', label: 'Cyberpunk', description: 'Neon-heavy aesthetic', bg: '#0d0d1a', text: '#ff00ff', accent: '#ff00ff' },
];

const ACCENT_COLORS = [
  { color: '#00f0ff', name: 'Cyan' },
  { color: '#ff00ff', name: 'Magenta' },
  { color: '#00ff88', name: 'Green' },
  { color: '#ff6b6b', name: 'Red' },
  { color: '#ffd700', name: 'Gold' },
  { color: '#a855f7', name: 'Purple' },
  { color: '#3b82f6', name: 'Blue' },
  { color: '#f97316', name: 'Orange' },
];

export function ThemePicker() {
  const { theme, accentColor, setTheme, setAccentColor } = useThemeStore();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">Theme</h3>
        <div className="grid grid-cols-3 gap-3">
          {THEMES.map((t) => (
            <button key={t.mode} onClick={() => setTheme(t.mode)} className="text-left">
              <div
                className={cn(
                  'rounded-lg border-2 p-3 transition-all',
                  theme === t.mode ? 'border-cyan-500 shadow-[0_0_15px_rgba(0,240,255,0.2)]' : 'border-[#1a1a2e] hover:border-[#252542]',
                )}
                style={{ backgroundColor: t.bg }}
              >
                <div className="h-12 rounded flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: t.accent }} />
                    <div className="w-8 h-3 rounded" style={{ backgroundColor: t.text, opacity: 0.3 }} />
                  </div>
                </div>
              </div>
              <p className="text-xs font-semibold text-gray-300 mt-2">{t.label}</p>
              <p className="text-[10px] text-gray-500">{t.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">Accent Color</h3>
        <div className="flex gap-2 flex-wrap">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.color}
              onClick={() => setAccentColor(c.color)}
              className={cn(
                'w-10 h-10 rounded-full border-2 transition-transform',
                accentColor === c.color ? 'scale-110 border-white' : 'border-transparent hover:scale-105',
              )}
              style={{ backgroundColor: c.color }}
              title={c.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
