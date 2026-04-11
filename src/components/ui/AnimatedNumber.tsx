'use client';

import { useEffect, useRef } from 'react';
import { useMotionValue, useTransform, animate, motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  decimals?: number;
}

function formatNumber(n: number, decimals: number): string {
  const fixed = n.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined ? `${withCommas}.${decPart}` : withCommas;
}

export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  duration = 0.8,
  className,
  decimals = 0,
}: AnimatedNumberProps) {
  const motionValue = useMotionValue(0);
  const displayed = useTransform(motionValue, (v) =>
    `${prefix}${formatNumber(v, decimals)}${suffix}`,
  );
  const ref = useRef<HTMLSpanElement>(null);
  const prevValue = useRef(0);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: 'easeOut' as const,
    });
    prevValue.current = value;
    return controls.stop;
  }, [value, duration, motionValue]);

  // Subscribe to displayed changes to update the DOM
  useEffect(() => {
    const unsubscribe = displayed.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = v;
      }
    });
    return unsubscribe;
  }, [displayed]);

  return (
    <motion.span ref={ref} className={cn('tabular-nums', className)}>
      {`${prefix}${formatNumber(0, decimals)}${suffix}`}
    </motion.span>
  );
}
