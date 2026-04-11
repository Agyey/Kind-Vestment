'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';
import type { OHLCVBar } from '@/types';

interface OverlayIndicator {
  name: string;
  data: { time: string; value: number }[];
  color: string;
}

interface CandlestickChartProps {
  data: OHLCVBar[];
  height?: number;
  className?: string;
  overlayIndicators?: OverlayIndicator[];
}

export function CandlestickChart({
  data,
  height = 400,
  className,
  overlayIndicators,
}: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<typeof import('lightweight-charts').createChart> | null>(null);

  useEffect(() => {
    if (!containerRef.current || data.length === 0) return;

    let disposed = false;

    async function init() {
      const { createChart, CandlestickSeries, HistogramSeries, LineSeries } = await import(
        'lightweight-charts'
      );

      if (disposed || !containerRef.current) return;

      // Dispose previous chart if exists
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }

      const chart = createChart(containerRef.current, {
        width: containerRef.current.clientWidth,
        height,
        layout: {
          background: { color: '#0a0a0f' },
          textColor: '#9ca3af',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: 11,
        },
        grid: {
          vertLines: { color: '#1a1a2e' },
          horzLines: { color: '#1a1a2e' },
        },
        crosshair: {
          mode: 0, // Normal
          vertLine: {
            color: '#00f0ff40',
            width: 1,
            style: 2,
            labelBackgroundColor: '#0d0d1a',
          },
          horzLine: {
            color: '#00f0ff40',
            width: 1,
            style: 2,
            labelBackgroundColor: '#0d0d1a',
          },
        },
        rightPriceScale: {
          borderColor: '#1a1a2e',
          scaleMargins: {
            top: 0.05,
            bottom: 0.25,
          },
        },
        timeScale: {
          borderColor: '#1a1a2e',
          timeVisible: false,
        },
      });

      chartRef.current = chart;

      // Candlestick series
      const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#00ff88',
        downColor: '#ff3366',
        borderUpColor: '#00ff88',
        borderDownColor: '#ff3366',
        wickUpColor: '#00ff88',
        wickDownColor: '#ff3366',
      });

      const ohlcData = data.map((bar) => ({
        time: bar.date as string,
        open: bar.open,
        high: bar.high,
        low: bar.low,
        close: bar.close,
      }));
      candleSeries.setData(ohlcData);

      // Volume histogram series
      const volumeSeries = chart.addSeries(HistogramSeries, {
        priceFormat: { type: 'volume' as const },
        priceScaleId: 'volume',
      });

      chart.priceScale('volume').applyOptions({
        scaleMargins: {
          top: 0.8,
          bottom: 0,
        },
      });

      const volumeData = data.map((bar) => ({
        time: bar.date as string,
        value: bar.volume,
        color: bar.close >= bar.open ? '#00ff8830' : '#ff336630',
      }));
      volumeSeries.setData(volumeData);

      // Overlay indicators (SMA, EMA, Bollinger bands, etc.)
      if (overlayIndicators && overlayIndicators.length > 0) {
        for (const indicator of overlayIndicators) {
          if (indicator.data.length === 0) continue;
          const lineSeries = chart.addSeries(LineSeries, {
            color: indicator.color,
            lineWidth: 1,
            priceLineVisible: false,
            lastValueVisible: false,
            crosshairMarkerVisible: false,
          });
          lineSeries.setData(
            indicator.data.map((pt) => ({
              time: pt.time as string,
              value: pt.value,
            })),
          );
        }
      }

      chart.timeScale().fitContent();

      // ResizeObserver for responsiveness
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width } = entry.contentRect;
          if (width > 0) {
            chart.applyOptions({ width });
          }
        }
      });
      ro.observe(containerRef.current);

      // Store cleanup in the ref so we can call it later
      const currentContainer = containerRef.current;
      return () => {
        ro.disconnect();
        if (currentContainer) {
          ro.unobserve(currentContainer);
        }
      };
    }

    let roCleanup: (() => void) | undefined;
    init().then((cleanup) => {
      roCleanup = cleanup;
    });

    return () => {
      disposed = true;
      roCleanup?.();
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [data, height, overlayIndicators]);

  // Loading skeleton
  if (data.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-xl border border-[#1a1a2e] bg-[#0a0a0f]',
          className,
        )}
        style={{ height }}
      >
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#1a1a2e] bg-[#0d0d1a]">
            <svg
              className="h-5 w-5 animate-pulse text-cyan-500/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
              />
            </svg>
          </div>
          <p className="text-xs text-gray-600">Loading chart data...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn('overflow-hidden rounded-xl', className)}
      style={{ height }}
    />
  );
}
