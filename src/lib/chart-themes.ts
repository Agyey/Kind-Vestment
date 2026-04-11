// E2-S08: Chart color theme presets
// Used to configure lightweight-charts and Recharts consistently

export interface ChartTheme {
  name: string;
  upColor: string;
  downColor: string;
  backgroundColor: string;
  gridColor: string;
  textColor: string;
  crosshairColor: string;
  volumeUpColor: string;
  volumeDownColor: string;
}

export const chartThemes = {
  cyberpunk: {
    name: 'Cyberpunk',
    upColor: '#00ff88',
    downColor: '#ff3366',
    backgroundColor: '#0a0a0f',
    gridColor: '#1a1a2e',
    textColor: '#9ca3af',
    crosshairColor: '#00f0ff40',
    volumeUpColor: '#00ff8830',
    volumeDownColor: '#ff336630',
  },
  classic: {
    name: 'Classic',
    upColor: '#22c55e',
    downColor: '#ef4444',
    backgroundColor: '#0f172a',
    gridColor: '#1e293b',
    textColor: '#94a3b8',
    crosshairColor: '#3b82f640',
    volumeUpColor: '#22c55e30',
    volumeDownColor: '#ef444430',
  },
  monochrome: {
    name: 'Monochrome',
    upColor: '#e2e8f0',
    downColor: '#64748b',
    backgroundColor: '#020617',
    gridColor: '#0f172a',
    textColor: '#94a3b8',
    crosshairColor: '#e2e8f040',
    volumeUpColor: '#e2e8f020',
    volumeDownColor: '#64748b20',
  },
} as const satisfies Record<string, ChartTheme>;

export type ChartThemeName = keyof typeof chartThemes;

/** Comparison chart color palette */
export const COMPARISON_PALETTE = [
  '#00f0ff', // cyan
  '#00ff88', // green
  '#a855f7', // purple
  '#f59e0b', // amber
  '#f43f5e', // rose
  '#3b82f6', // blue
  '#ec4899', // pink
  '#14b8a6', // teal
] as const;

/** Get lightweight-charts options from a theme */
export function getLightweightChartOptions(theme: ChartTheme) {
  return {
    layout: {
      background: { color: theme.backgroundColor },
      textColor: theme.textColor,
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      fontSize: 11,
    },
    grid: {
      vertLines: { color: theme.gridColor },
      horzLines: { color: theme.gridColor },
    },
    crosshair: {
      mode: 0,
      vertLine: {
        color: theme.crosshairColor,
        width: 1 as const,
        style: 2,
        labelBackgroundColor: theme.backgroundColor,
      },
      horzLine: {
        color: theme.crosshairColor,
        width: 1 as const,
        style: 2,
        labelBackgroundColor: theme.backgroundColor,
      },
    },
    rightPriceScale: {
      borderColor: theme.gridColor,
    },
    timeScale: {
      borderColor: theme.gridColor,
    },
  };
}

/** Get Recharts-compatible theme config */
export function getRechartsTheme(theme: ChartTheme) {
  return {
    backgroundColor: theme.backgroundColor,
    gridStroke: theme.gridColor,
    textFill: theme.textColor,
    upColor: theme.upColor,
    downColor: theme.downColor,
    crosshairStroke: theme.crosshairColor,
  };
}
