/**
 * Icon Registry
 * SVG path data for all icons used in Kind-Vest.
 * Each entry maps a name to a 24x24 viewBox SVG path string.
 */

export const iconPaths: Record<string, string> = {
  // ── Navigation ──
  home: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z',
  'chart-line':
    'M3 17l4-4 4 4 4-8 6 6',
  target:
    'M12 2a10 10 0 110 20 10 10 0 010-20zm0 4a6 6 0 100 12 6 6 0 000-12zm0 4a2 2 0 110 4 2 2 0 010-4z',
  trophy:
    'M6 9H3a1 1 0 00-1 1v1a4 4 0 003.5 3.97M18 9h3a1 1 0 011 1v1a4 4 0 01-3.5 3.97M6 9V5a1 1 0 011-1h10a1 1 0 011 1v4m-12 0a6 6 0 006 6 6 6 0 006-6M9 21h6m-3-6v6',
  star: 'M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z',
  user: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  settings:
    'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  search:
    'M21 21l-4.35-4.35M11 19a8 8 0 110-16 8 8 0 010 16z',
  bell: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  menu: 'M4 6h16M4 12h16M4 18h16',

  // ── Trading ──
  'arrow-up': 'M5 15l7-7 7 7',
  'arrow-down': 'M19 9l-7 7-7-7',
  'trending-up': 'M2 17l6-6 4 4 8-8m0 0h-6m6 0v6',
  'trending-down': 'M2 7l6 6 4-4 8 8m0 0h-6m6 0v-6',
  'dollar-sign':
    'M12 2v20m5-17a4.5 4.5 0 00-4.5-1H11a4 4 0 000 8h2a4 4 0 010 8h-.5A4.5 4.5 0 017 19',
  percent:
    'M19 5L5 19M6.5 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm11 11a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  briefcase:
    'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2',

  // ── Actions ──
  plus: 'M12 5v14m-7-7h14',
  minus: 'M5 12h14',
  'x-close': 'M6 18L18 6M6 6l12 12',
  check: 'M5 13l4 4L19 7',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 5l7 7-7 7',
  'chevron-left': 'M15 19l-7-7 7-7',
  'external-link':
    'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6m4-3h6v6m-11 5L21 3',

  // ── Misc ──
  'info-circle':
    'M12 22a10 10 0 110-20 10 10 0 010 20zm0-14v.01M12 16v-4',
  'warning-triangle':
    'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4m0 4h.01',
  lightning:
    'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  clock:
    'M12 22a10 10 0 110-20 10 10 0 010 20zm0-14v4l3 3',
  calendar:
    'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z',
  filter:
    'M3 4h18l-7 8.5V18l-4 2v-7.5L3 4z',
  download:
    'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m4-5l5 5 5-5m-5 5V3',
  share:
    'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8m-4-6l-4-4-4 4m4-4v13',
} as const;

export type IconName = keyof typeof iconPaths;
