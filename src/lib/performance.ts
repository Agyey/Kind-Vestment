// E12-S05: Performance Optimization — Web Vitals reporting and lazy loading helpers

import { lazy, Suspense, type ComponentType, createElement } from 'react';

interface WebVitalMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

/**
 * Report Core Web Vitals.
 * Compatible with web-vitals library format; also works with Next.js reportWebVitals.
 */
export function reportWebVitals(metric: WebVitalMetric): void {
  const { name, value, rating } = metric;

  if (process.env.NODE_ENV === 'development') {
    const color =
      rating === 'good'
        ? '#00ff88'
        : rating === 'needs-improvement'
          ? '#f59e0b'
          : '#ef4444';

    console.log(
      `%c[WebVitals] ${name}: ${Math.round(value)}ms (${rating})`,
      `color: ${color}; font-weight: bold;`,
    );
  }

  // Production: send to analytics endpoint
  // navigator.sendBeacon('/api/vitals', JSON.stringify(metric));
}

/**
 * Performance thresholds for Core Web Vitals (in ms unless noted).
 */
export const WEB_VITALS_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 }, // unitless
  TTFB: { good: 800, poor: 1800 },
  INP: { good: 200, poor: 500 },
} as const;

/**
 * Wrapper around React.lazy with a Suspense fallback.
 * Usage: const MyComponent = lazyComponent(() => import('./MyComponent'))
 */
export function lazyComponent<P extends Record<string, unknown>>(
  importFn: () => Promise<{ default: ComponentType<P> }>,
  fallback?: React.ReactNode,
): React.FC<P> {
  const LazyComp = lazy(importFn);

  const Wrapper: React.FC<P> = (props) =>
    createElement(
      Suspense,
      {
        fallback: fallback ?? createElement('div', {
          className: 'flex items-center justify-center p-8',
          children: createElement('div', {
            className: 'h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent',
          }),
        }),
      },
      createElement(LazyComp as unknown as ComponentType<P>, props),
    );

  Wrapper.displayName = `Lazy(${importFn.toString().slice(0, 50)})`;
  return Wrapper;
}

/**
 * Measure a named performance mark.
 */
export function measurePerformance(name: string): () => void {
  if (typeof performance === 'undefined') return () => {};
  const startMark = `${name}-start`;
  performance.mark(startMark);
  return () => {
    const endMark = `${name}-end`;
    performance.mark(endMark);
    try {
      performance.measure(name, startMark, endMark);
      const entries = performance.getEntriesByName(name);
      const latest = entries[entries.length - 1];
      if (latest && process.env.NODE_ENV === 'development') {
        console.log(`[Perf] ${name}: ${latest.duration.toFixed(1)}ms`);
      }
    } catch {
      // Measurement may fail if marks are cleared
    }
  };
}
