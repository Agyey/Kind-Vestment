'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Vestor } from './Vestor';
import { useVestorStore } from '@/stores/useVestorStore';
import { usePlayerStore } from '@/stores/usePlayerStore';

// ---- Accessory definitions ----
export interface AccessoryDef {
  id: string;
  label: string;
  icon: string;
  requiredLevel?: number;
  requiredAchievement?: string;
}

export const ACCESSORIES: AccessoryDef[] = [
  { id: 'visor', label: 'Visor', icon: '\uD83D\uDD76\uFE0F' },
  { id: 'top-hat', label: 'Top Hat', icon: '\uD83C\uDFA9', requiredLevel: 5 },
  { id: 'crown', label: 'Crown', icon: '\uD83D\uDC51', requiredLevel: 15 },
  { id: 'headphones', label: 'Headphones', icon: '\uD83C\uDFA7', requiredLevel: 3 },
  { id: 'santa-hat', label: 'Santa Hat', icon: '\uD83C\uDF85', requiredAchievement: 'streak-30' },
  { id: 'sunglasses', label: 'Sunglasses', icon: '\uD83D\uDE0E', requiredLevel: 8 },
  { id: 'wizard-hat', label: 'Wizard Hat', icon: '\uD83E\uDDD9', requiredLevel: 20 },
  { id: 'pirate-hat', label: 'Pirate Hat', icon: '\uD83C\uDFF4\u200D\u2620\uFE0F', requiredLevel: 12 },
];

// ---- Color theme definitions ----
export interface ColorThemeDef {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  cssClass: string;
}

export const COLOR_THEMES: ColorThemeDef[] = [
  { id: 'default', label: 'Default Purple', primary: '#6B42C2', secondary: '#2D1B69', cssClass: 'bg-purple-600' },
  { id: 'midnight', label: 'Midnight Blue', primary: '#1E3A5F', secondary: '#0F1F3B', cssClass: 'bg-blue-900' },
  { id: 'emerald', label: 'Emerald Green', primary: '#10B981', secondary: '#065F46', cssClass: 'bg-emerald-600' },
  { id: 'sunset', label: 'Sunset Orange', primary: '#F97316', secondary: '#9A3412', cssClass: 'bg-orange-500' },
  { id: 'cosmic', label: 'Cosmic Pink', primary: '#EC4899', secondary: '#831843', cssClass: 'bg-pink-500' },
];

function isAccessoryUnlocked(
  accessory: AccessoryDef,
  playerLevel: number,
  achievements: string[],
): boolean {
  if (accessory.requiredLevel && playerLevel < accessory.requiredLevel) return false;
  if (accessory.requiredAchievement && !achievements.includes(accessory.requiredAchievement)) return false;
  return true;
}

export function VestorCustomizer({ className }: { className?: string }) {
  const { activeAccessory, colorTheme, setActiveAccessory, setColorTheme } = useVestorStore();
  const profile = usePlayerStore((s) => s.profile);
  const unlockedAchievementIds = profile.achievements.map((a) => a.achievementId);

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {/* Preview */}
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-300">Preview</h3>
        <div className="flex h-32 w-32 items-center justify-center rounded-xl border border-[#1a1a2e] bg-[#0a0a14]">
          <Vestor size="lg" emotion="happy" />
        </div>
      </div>

      {/* Accessories grid */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-300">Accessories</h3>
        <div className="grid grid-cols-4 gap-2">
          {ACCESSORIES.map((acc) => {
            const unlocked = isAccessoryUnlocked(acc, profile.level, unlockedAchievementIds);
            const selected = activeAccessory === acc.id;

            return (
              <motion.button
                key={acc.id}
                onClick={() => unlocked && setActiveAccessory(acc.id)}
                className={cn(
                  'relative flex flex-col items-center gap-1 rounded-lg border p-2 text-xs transition-colors',
                  selected
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
                    : unlocked
                      ? 'border-[#1a1a2e] bg-[#0a0a14] text-gray-400 hover:border-gray-600'
                      : 'cursor-not-allowed border-[#1a1a2e] bg-[#0a0a14]/50 text-gray-600',
                )}
                whileTap={unlocked ? { scale: 0.95 } : undefined}
              >
                <span className="text-lg">{acc.icon}</span>
                <span className="truncate">{acc.label}</span>
                {!unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/60">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-gray-500"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span className="sr-only">
                      {acc.requiredLevel
                        ? `Unlock at Level ${acc.requiredLevel}`
                        : 'Locked'}
                    </span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Color themes grid */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-300">Color Theme</h3>
        <div className="grid grid-cols-5 gap-2">
          {COLOR_THEMES.map((theme) => {
            const selected = colorTheme === theme.id;
            return (
              <motion.button
                key={theme.id}
                onClick={() => setColorTheme(theme.id)}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg border p-2 text-xs transition-colors',
                  selected
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
                    : 'border-[#1a1a2e] bg-[#0a0a14] text-gray-400 hover:border-gray-600',
                )}
                whileTap={{ scale: 0.95 }}
              >
                <div
                  className="h-6 w-6 rounded-full border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
                />
                <span className="truncate">{theme.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
