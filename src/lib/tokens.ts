/**
 * Kind-Vest Design Tokens
 * TypeScript constants for programmatic access (charts, dynamic styles, etc.)
 * These mirror the CSS custom properties in globals.css.
 */

// ── Color Palette ──

export const colors = {
  primary: {
    50: '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#00f0ff',
    600: '#00b8d4',
    700: '#0891b2',
    800: '#155e75',
    900: '#164e63',
    950: '#083344',
  },
  success: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#00ff88',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
    950: '#022c22',
  },
  danger: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#ff3366',
    600: '#e11d48',
    700: '#be123c',
    800: '#9f1239',
    900: '#881337',
    950: '#4c0519',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#ffaa00',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
  gold: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#ffd700',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
    950: '#422006',
  },
  neutral: {
    50: '#f8f9fa',
    100: '#f1f3f5',
    200: '#e9ecef',
    300: '#dee2e6',
    400: '#adb5bd',
    500: '#6c757d',
    600: '#495057',
    700: '#343a40',
    800: '#1a1a2e',
    900: '#141423',
    950: '#0a0a0f',
  },
} as const;

// ── Semantic Color Aliases ──

export const semantic = {
  cyan: colors.primary[500],
  profit: colors.success[500],
  loss: colors.danger[500],
  warning: colors.warning[500],
  gold: colors.gold[500],
  background: colors.neutral[950],
  card: '#14142380',
  cardBorder: colors.neutral[800],
  elevated: colors.neutral[800],
  foreground: '#e0e0e8',
  foregroundMuted: colors.neutral[500],
} as const;

// ── Chart Colors (useful for Recharts / Lightweight Charts) ──

export const chartColors = {
  cyan: colors.primary[500],
  cyanLight: colors.primary[300],
  profit: colors.success[500],
  profitLight: colors.success[300],
  loss: colors.danger[500],
  lossLight: colors.danger[300],
  gold: colors.gold[500],
  goldLight: colors.gold[300],
  purple: '#a855f7',
  purpleLight: '#c084fc',
  amber: colors.warning[500],
  grid: 'rgba(26, 26, 46, 0.5)',
  crosshair: 'rgba(255, 255, 255, 0.2)',
  text: '#adb5bd',
  textMuted: '#495057',
} as const;

// ── Color-blind safe alternatives ──

export const colorBlindSafe = {
  profit: '#2563eb',
  loss: '#f97316',
  profitLight: '#3b82f6',
  lossLight: '#fb923c',
} as const;

// ── Surface Colors ──

export const surfaces = {
  background: '#0a0a0f',
  card: '#14142380',
  elevated: '#1a1a2e',
  overlay: 'rgba(10, 10, 15, 0.85)',
} as const;

// ── Typography ──

export const fontSize = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
} as const;

export const lineHeight = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const;

export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0em',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

export const fontWeight = {
  thin: 100,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

// ── Spacing (4px base) ──

export const spacing = {
  '0.5': '2px',
  '1': '4px',
  '1.5': '6px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
  '20': '80px',
  '24': '96px',
} as const;

// ── Border Radius ──

export const radius = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  full: '9999px',
} as const;

// ── Shadows / Elevation ──

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
  md: '0 4px 6px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.5), 0 4px 6px rgba(0, 0, 0, 0.3)',
  xl: '0 20px 25px rgba(0, 0, 0, 0.6), 0 8px 10px rgba(0, 0, 0, 0.4)',
  glowCyan: '0 0 20px rgba(0, 240, 255, 0.15), 0 0 40px rgba(0, 240, 255, 0.05)',
  glowPurple: '0 0 20px rgba(168, 85, 247, 0.15), 0 0 40px rgba(168, 85, 247, 0.05)',
  glowGreen: '0 0 20px rgba(0, 255, 136, 0.15), 0 0 40px rgba(0, 255, 136, 0.05)',
  glowRed: '0 0 20px rgba(255, 51, 102, 0.15), 0 0 40px rgba(255, 51, 102, 0.05)',
  glowGold: '0 0 20px rgba(255, 215, 0, 0.15), 0 0 40px rgba(255, 215, 0, 0.05)',
} as const;

// ── Z-Index Scale ──

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
  toast: 600,
} as const;

// ── Transitions ──

export const transitions = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
} as const;

// ── Framer Motion presets ──

export const motion = {
  hover: { scale: 1.02 },
  tap: { scale: 0.97 },
  springTransition: { type: 'spring' as const, stiffness: 300, damping: 20 },
  easeOut: { ease: 'easeOut' as const },
} as const;
