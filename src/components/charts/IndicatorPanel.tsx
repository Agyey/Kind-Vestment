'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/cn';
import type { IndicatorResult } from '@/lib/indicators';
import type { MACDResult } from '@/lib/indicators/macd';

interface IndicatorEntry {
  name: string;
  data: IndicatorResult;
}

interface IndicatorPanelProps {
  indicators: IndicatorEntry[];
  height?: number;
  className?: string;
}

function RSIPanel({ data, height }: { data: IndicatorResult; height: number }) {
  const { values } = data;
  if (values.length === 0) return null;

  const w = 600;
  const h = height;
  const padding = { top: 4, bottom: 4, left: 0, right: 0 };
  const plotW = w - padding.left - padding.right;
  const plotH = h - padding.top - padding.bottom;

  const toX = (i: number) => padding.left + (i / (values.length - 1)) * plotW;
  const toY = (v: number) => padding.top + ((100 - v) / 100) * plotH;

  const pathD = values
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(pt.value).toFixed(1)}`)
    .join(' ');

  return (
    <div className="relative w-full" style={{ height }}>
      <div className="absolute left-2 top-1 text-[9px] font-medium text-gray-500">RSI</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
        {/* Overbought zone */}
        <rect x={padding.left} y={toY(100)} width={plotW} height={toY(70) - toY(100)} fill="#ff336610" />
        {/* Oversold zone */}
        <rect x={padding.left} y={toY(30)} width={plotW} height={toY(0) - toY(30)} fill="#00ff8810" />
        {/* 30/70 lines */}
        <line x1={padding.left} y1={toY(70)} x2={w} y2={toY(70)} stroke="#ff336640" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={padding.left} y1={toY(30)} x2={w} y2={toY(30)} stroke="#00ff8840" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={padding.left} y1={toY(50)} x2={w} y2={toY(50)} stroke="#ffffff10" strokeWidth="1" />
        {/* RSI line */}
        <path d={pathD} fill="none" stroke={data.color} strokeWidth="1.5" />
      </svg>
      <div className="absolute right-2 top-1 text-[9px] text-gray-600">
        {values[values.length - 1]?.value.toFixed(1)}
      </div>
    </div>
  );
}

function MACDPanel({ data, height }: { data: MACDResult; height: number }) {
  const { macdLine, signalLine, histogram } = data;
  if (histogram.length === 0) return null;

  const w = 600;
  const h = height;
  const padding = { top: 4, bottom: 4, left: 0, right: 0 };
  const plotW = w - padding.left - padding.right;
  const plotH = h - padding.top - padding.bottom;

  const allValues = [
    ...macdLine.map((p) => p.value),
    ...signalLine.map((p) => p.value),
    ...histogram.map((p) => p.value),
  ];
  const minV = Math.min(...allValues);
  const maxV = Math.max(...allValues);
  const range = maxV - minV || 1;

  const toX = (i: number, len: number) => padding.left + (i / (len - 1)) * plotW;
  const toY = (v: number) => padding.top + ((maxV - v) / range) * plotH;

  const zeroY = toY(0);
  const barW = Math.max(1, plotW / histogram.length - 1);

  const macdPathD = macdLine
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${toX(i, macdLine.length).toFixed(1)},${toY(pt.value).toFixed(1)}`)
    .join(' ');

  const signalPathD = signalLine
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${toX(i, signalLine.length).toFixed(1)},${toY(pt.value).toFixed(1)}`)
    .join(' ');

  return (
    <div className="relative w-full" style={{ height }}>
      <div className="absolute left-2 top-1 text-[9px] font-medium text-gray-500">MACD</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
        {/* Zero line */}
        <line x1={padding.left} y1={zeroY} x2={w} y2={zeroY} stroke="#ffffff10" strokeWidth="1" />
        {/* Histogram bars */}
        {histogram.map((pt, i) => (
          <rect
            key={i}
            x={toX(i, histogram.length) - barW / 2}
            y={pt.value >= 0 ? toY(pt.value) : zeroY}
            width={barW}
            height={Math.abs(toY(pt.value) - zeroY)}
            fill={pt.value >= 0 ? '#00ff8860' : '#ff336660'}
          />
        ))}
        {/* MACD line */}
        <path d={macdPathD} fill="none" stroke="#3b82f6" strokeWidth="1.5" />
        {/* Signal line */}
        <path d={signalPathD} fill="none" stroke="#f59e0b" strokeWidth="1" />
      </svg>
    </div>
  );
}

function GenericPanel({ data, height, name }: { data: IndicatorResult; height: number; name: string }) {
  const { values, color } = data;
  if (values.length === 0) return null;

  const w = 600;
  const h = height;
  const padding = { top: 4, bottom: 4, left: 0, right: 0 };
  const plotW = w - padding.left - padding.right;
  const plotH = h - padding.top - padding.bottom;

  const min = Math.min(...values.map((v) => v.value));
  const max = Math.max(...values.map((v) => v.value));
  const range = max - min || 1;

  const toX = (i: number) => padding.left + (i / (values.length - 1)) * plotW;
  const toY = (v: number) => padding.top + ((max - v) / range) * plotH;

  const pathD = values
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(pt.value).toFixed(1)}`)
    .join(' ');

  return (
    <div className="relative w-full" style={{ height }}>
      <div className="absolute left-2 top-1 text-[9px] font-medium text-gray-500">{name}</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
        <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function IndicatorPanel({ indicators, height = 100, className }: IndicatorPanelProps) {
  const nonOverlayIndicators = useMemo(
    () => indicators.filter((ind) => !ind.data.overlayOnPrice),
    [indicators],
  );

  if (nonOverlayIndicators.length === 0) return null;

  return (
    <div className={cn('space-y-px', className)}>
      {nonOverlayIndicators.map((ind) => (
        <div
          key={ind.name}
          className="border-t border-[#1a1a2e] bg-[#0a0a0f]"
        >
          {ind.name === 'RSI' ? (
            <RSIPanel data={ind.data} height={height} />
          ) : ind.name === 'MACD' ? (
            <MACDPanel data={ind.data as MACDResult} height={height} />
          ) : (
            <GenericPanel data={ind.data} height={height} name={ind.name} />
          )}
        </div>
      ))}
    </div>
  );
}
