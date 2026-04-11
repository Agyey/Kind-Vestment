'use client';

import { cn } from '@/lib/cn';

/* ── Base shimmer ────────────────────────────────────── */

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

function shimmerClasses() {
  return 'bg-[#1a1a2e] skeleton-shimmer';
}

export function Skeleton({ className, width, height }: SkeletonProps) {
  return (
    <div
      className={cn('rounded-md', shimmerClasses(), className)}
      style={{ width, height }}
    />
  );
}

/* ── Variant: text lines ──────────────────────────────── */

interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

export function SkeletonText({ lines = 3, className }: SkeletonTextProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-3 rounded"
          width={i === lines - 1 ? '60%' : '100%'}
        />
      ))}
    </div>
  );
}

/* ── Variant: circle ──────────────────────────────────── */

interface SkeletonCircleProps {
  size?: number;
  className?: string;
}

export function SkeletonCircle({ size = 40, className }: SkeletonCircleProps) {
  return (
    <Skeleton
      className={cn('rounded-full', className)}
      width={size}
      height={size}
    />
  );
}

/* ── Variant: rect ────────────────────────────────────── */

export function SkeletonRect({ width, height, className }: SkeletonProps) {
  return (
    <Skeleton
      className={cn('rounded-lg', className)}
      width={width ?? '100%'}
      height={height ?? 120}
    />
  );
}

/* ── Preset: Card ─────────────────────────────────────── */

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#1a1a2e] bg-[#0f0f1a] p-5',
        className,
      )}
    >
      <Skeleton className="mb-4 h-4 w-2/5 rounded" />
      <SkeletonText lines={3} />
    </div>
  );
}

/* ── Preset: Chart ────────────────────────────────────── */

export function SkeletonChart({ className }: { className?: string }) {
  return (
    <SkeletonRect
      width="100%"
      height={280}
      className={cn('rounded-xl', className)}
    />
  );
}

/* ── Preset: Table ────────────────────────────────────── */

export function SkeletonTable({
  rows = 5,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-3 rounded" width="25%" />
          <Skeleton className="h-3 rounded" width="40%" />
          <Skeleton className="h-3 rounded" width="20%" />
          <Skeleton className="h-3 rounded" width="15%" />
        </div>
      ))}
    </div>
  );
}
