import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'dark' | 'light' | 'cyberpunk';
export type ChartTheme = 'default' | 'midnight' | 'neon' | 'classic';

interface ThemeState {
  theme: ThemeMode;
  accentColor: string;
  chartTheme: ChartTheme;
  fontSize: number;
  colorBlindMode: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
  setTheme: (theme: ThemeMode) => void;
  setAccentColor: (color: string) => void;
  setChartTheme: (theme: ChartTheme) => void;
  setFontSize: (size: number) => void;
  setColorBlindMode: (v: boolean) => void;
  setHighContrast: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setScreenReaderMode: (v: boolean) => void;
}

function applyTheme(theme: ThemeMode, accentColor: string, fontSize: number, highContrast: boolean, reducedMotion: boolean) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'light', 'cyberpunk');
  root.classList.add(theme);
  root.style.setProperty('--accent-color', accentColor);
  root.style.fontSize = `${fontSize}px`;

  if (highContrast) root.classList.add('high-contrast');
  else root.classList.remove('high-contrast');

  if (reducedMotion) root.classList.add('reduce-motion');
  else root.classList.remove('reduce-motion');
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      accentColor: '#00f0ff',
      chartTheme: 'default',
      fontSize: 16,
      colorBlindMode: false,
      highContrast: false,
      reducedMotion: false,
      screenReaderMode: false,

      setTheme: (theme) => {
        set({ theme });
        const s = get();
        applyTheme(theme, s.accentColor, s.fontSize, s.highContrast, s.reducedMotion);
      },

      setAccentColor: (accentColor) => {
        set({ accentColor });
        if (typeof document !== 'undefined') document.documentElement.style.setProperty('--accent-color', accentColor);
      },

      setChartTheme: (chartTheme) => set({ chartTheme }),

      setFontSize: (fontSize) => {
        set({ fontSize });
        if (typeof document !== 'undefined') document.documentElement.style.fontSize = `${fontSize}px`;
      },

      setColorBlindMode: (colorBlindMode) => set({ colorBlindMode }),

      setHighContrast: (highContrast) => {
        set({ highContrast });
        if (typeof document !== 'undefined') {
          if (highContrast) document.documentElement.classList.add('high-contrast');
          else document.documentElement.classList.remove('high-contrast');
        }
      },

      setReducedMotion: (reducedMotion) => {
        set({ reducedMotion });
        if (typeof document !== 'undefined') {
          if (reducedMotion) document.documentElement.classList.add('reduce-motion');
          else document.documentElement.classList.remove('reduce-motion');
        }
      },

      setScreenReaderMode: (screenReaderMode) => set({ screenReaderMode }),
    }),
    {
      name: 'kindvest-theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme, state.accentColor, state.fontSize, state.highContrast, state.reducedMotion);
        }
      },
    },
  ),
);
