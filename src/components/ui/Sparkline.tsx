'use client';

import { cn } from '@/lib/cn';
import { useMemo, useId } from 'react';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  className?: string;
  /** Chart type: line (default), area (fill under line), bar (volume bars) */
  type?: 'line' | 'area' | 'bar';
  /** Show a dot at the last data point */
  showEndDot?: boolean;
  /** Animate line drawing on mount (SVG stroke-dashoffset) */
  animated?: boolean;
}

export function Sparkline({
  data,
  width = 80,
  height = 24,
  color = '#00f0ff',
  className,
  type = 'line',
  showEndDot = false,
  animated = false,
}: SparklineProps) {
  const uniqueId = useId();
  const gradientId = `sparkline-grad-${uniqueId}`;
  const animId = `sparkline-anim-${uniqueId}`;

  const computed = useMemo(() => {
    if (data.length < 2) return null;

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 1;

    const points = data.map((v, i) => ({
      x: padding + (i / (data.length - 1)) * (width - padding * 2),
      y: padding + (1 - (v - min) / range) * (height - padding * 2),
    }));

    const linePath = points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
      .join(' ');

    const areaPath = [
      linePath,
      `L${points[points.length - 1].x},${height}`,
      `L${points[0].x},${height}`,
      'Z',
    ].join(' ');

    const lastPoint = points[points.length - 1];

    // Approximate total path length for animation
    let pathLength = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i - 1].x;
      const dy = points[i].y - points[i - 1].y;
      pathLength += Math.sqrt(dx * dx + dy * dy);
    }

    // Bar chart data
    const barWidth = Math.max(1, (width - padding * 2) / data.length - 1);
    const bars = data.map((v, i) => {
      const barH = Math.max(1, ((v - min) / range) * (height - padding * 2));
      return {
        x: padding + (i / data.length) * (width - padding * 2),
        y: height - padding - barH,
        w: barWidth,
        h: barH,
      };
    });

    return { linePath, areaPath, lastPoint, pathLength, bars };
  }, [data, width, height]);

  if (!computed || data.length < 2) return null;

  // Bar chart mode
  if (type === 'bar') {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={cn('inline-block', className)}
      >
        {computed.bars.map((bar, i) => (
          <rect
            key={i}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            fill={color}
            opacity={0.7}
            rx={0.5}
          />
        ))}
      </svg>
    );
  }

  // Line and area modes
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('inline-block', className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={type === 'area' ? 0.4 : 0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Area fill (always for 'area', subtle for 'line') */}
      <path
        d={computed.areaPath}
        fill={`url(#${gradientId})`}
        opacity={type === 'area' ? 1 : 1}
      />

      {/* Line stroke */}
      <path
        d={computed.linePath}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(animated
          ? {
              strokeDasharray: computed.pathLength,
              strokeDashoffset: computed.pathLength,
            }
          : {})}
      >
        {animated && (
          <animate
            id={animId}
            attributeName="stroke-dashoffset"
            from={computed.pathLength}
            to={0}
            dur="1s"
            fill="freeze"
            calcMode="spline"
            keySplines="0.4 0 0.2 1"
            keyTimes="0;1"
          />
        )}
      </path>

      {/* End dot */}
      {showEndDot && computed.lastPoint && (
        <circle
          cx={computed.lastPoint.x}
          cy={computed.lastPoint.y}
          r={2}
          fill={color}
          opacity={animated ? 0 : 1}
        >
          {animated && (
            <animate
              attributeName="opacity"
              from="0"
              to="1"
              dur="0.2s"
              begin={`${animId}.end`}
              fill="freeze"
            />
          )}
        </circle>
      )}
    </svg>
  );
}
