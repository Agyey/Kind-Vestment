'use client';

import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useThemeStore } from '@/stores/useThemeStore';

function Toggle({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm text-gray-200">{label}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          'w-11 h-6 rounded-full transition-colors relative',
          checked ? 'bg-cyan-500/40' : 'bg-gray-700',
        )}
      >
        <div className={cn(
          'w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform',
          checked ? 'translate-x-[22px]' : 'translate-x-0.5',
        )} />
      </button>
    </div>
  );
}

export function AccessibilitySettings() {
  const {
    fontSize, colorBlindMode, highContrast, reducedMotion, screenReaderMode,
    setFontSize, setColorBlindMode, setHighContrast, setReducedMotion, setScreenReaderMode,
  } = useThemeStore();

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">Font Size</h3>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500">A</span>
          <input
            type="range"
            min={14}
            max={18}
            step={1}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="flex-1 accent-cyan-500"
          />
          <span className="text-lg text-gray-500">A</span>
          <span className="text-xs text-gray-400 w-8">{fontSize}px</span>
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-gray-600">
          <span>Small (14px)</span>
          <span>Default (16px)</span>
          <span>Large (18px)</span>
        </div>
      </div>

      <Card size="sm">
        <Toggle
          label="Color Blind Mode"
          description="Use patterns in addition to colors for data visualization"
          checked={colorBlindMode}
          onChange={setColorBlindMode}
        />
        <div className="border-t border-[#1a1a2e]" />
        <Toggle
          label="High Contrast"
          description="Increase contrast between text and backgrounds"
          checked={highContrast}
          onChange={setHighContrast}
        />
        <div className="border-t border-[#1a1a2e]" />
        <Toggle
          label="Reduced Motion"
          description="Minimize animations and transitions"
          checked={reducedMotion}
          onChange={setReducedMotion}
        />
        <div className="border-t border-[#1a1a2e]" />
        <Toggle
          label="Screen Reader Mode"
          description="Optimize layout and add extra ARIA labels"
          checked={screenReaderMode}
          onChange={setScreenReaderMode}
        />
      </Card>
    </div>
  );
}
