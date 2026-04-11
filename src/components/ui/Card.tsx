'use client';

import { createContext, useContext, useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

// ── Glow color styles ──

const glowColorStyles = {
  cyan: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-cyan-500/30 hover:shadow-[0_0_25px_rgba(0,240,255,0.25)]',
  green: 'shadow-[0_0_15px_rgba(0,255,136,0.15)] border-emerald-500/30 hover:shadow-[0_0_25px_rgba(0,255,136,0.25)]',
  red: 'shadow-[0_0_15px_rgba(255,51,102,0.15)] border-rose-500/30 hover:shadow-[0_0_25px_rgba(255,51,102,0.25)]',
  purple: 'shadow-[0_0_15px_rgba(168,85,247,0.15)] border-purple-500/30 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]',
  gold: 'shadow-[0_0_15px_rgba(250,204,21,0.15)] border-yellow-500/30 hover:shadow-[0_0_25px_rgba(250,204,21,0.25)]',
  amber: 'shadow-[0_0_15px_rgba(255,170,0,0.15)] border-amber-500/30 hover:shadow-[0_0_25px_rgba(255,170,0,0.25)]',
  none: '',
} as const;

// ── Variant styles ──

const variantBase = {
  default: 'bg-[#14142380] border-[#1a1a2e] backdrop-blur-md',
  glow: 'bg-[#14142380] backdrop-blur-md',
  glass: 'glass',
  elevated: 'bg-[#1a1a2e] border-[#252542] shadow-lg',
  outline: 'bg-transparent border-[#1a1a2e]',
  interactive: 'bg-[#14142380] border-[#1a1a2e] backdrop-blur-md hover:bg-[#1a1a2e90] hover:border-[#252542] transition-colors duration-200',
} as const;

// ── Size styles ──

const sizeStyles = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
  xl: 'p-8',
} as const;

// ── Types ──

export type CardVariant = keyof typeof variantBase;
export type CardGlowColor = keyof typeof glowColorStyles;
export type CardSize = keyof typeof sizeStyles;

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: CardVariant;
  glow?: CardGlowColor;
  size?: CardSize;
  header?: React.ReactNode;
  onClick?: () => void;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  isLoading?: boolean;
}

// ── Context for collapse state ──

const CardCollapseContext = createContext<{
  isCollapsed: boolean;
  toggle: () => void;
} | null>(null);

// ── Main Card ──

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className,
      variant = 'default',
      glow = 'none',
      size = 'md',
      header,
      onClick,
      collapsible = false,
      defaultCollapsed = false,
      isLoading = false,
    },
    ref,
  ) => {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
    const toggle = () => setIsCollapsed((v) => !v);

    const isInteractive = !!onClick || variant === 'interactive';
    const shouldAnimate = isInteractive && !isLoading;

    const content = (
      <motion.div
        ref={ref}
        layout
        onClick={onClick}
        whileHover={shouldAnimate ? { scale: 1.02 } : undefined}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={cn(
          'relative rounded-xl border transition-shadow duration-300',
          variantBase[variant],
          variant === 'glow' && glowColorStyles[glow],
          variant === 'default' && glow !== 'none' && glowColorStyles[glow],
          sizeStyles[size],
          isInteractive && 'cursor-pointer',
          className,
        )}
      >
        {/* Loading skeleton overlay */}
        {isLoading && (
          <div className="absolute inset-0 rounded-xl skeleton-shimmer z-10" />
        )}

        {/* Header */}
        {(header || collapsible) && (
          <div
            className={cn(
              'flex items-center justify-between',
              children && !isCollapsed && 'mb-3',
            )}
            onClick={
              collapsible
                ? (e) => {
                    e.stopPropagation();
                    toggle();
                  }
                : undefined
            }
          >
            {header && <div className="flex-1 min-w-0">{header}</div>}
            {collapsible && (
              <button
                type="button"
                className="ml-2 p-1 text-gray-400 hover:text-gray-200 transition-colors"
                aria-label={isCollapsed ? 'Expand' : 'Collapse'}
              >
                <motion.svg
                  animate={{ rotate: isCollapsed ? -90 : 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <CardCollapseContext.Provider value={{ isCollapsed, toggle }}>
          {collapsible ? (
            <AnimatePresence initial={false}>
              {!isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  {children}
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            children
          )}
        </CardCollapseContext.Provider>
      </motion.div>
    );

    return content;
  },
);

Card.displayName = 'Card';

// ── Compound sub-components ──

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'pb-3 mb-3 border-b border-[#1a1a2e]',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'pt-3 mt-3 border-t border-[#1a1a2e]',
        className,
      )}
    >
      {children}
    </div>
  );
}

// ── Backward-compatible GlowCard alias ──

export interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'cyan' | 'green' | 'red' | 'purple' | 'gold' | 'none';
  onClick?: () => void;
}

export function GlowCard({
  children,
  className,
  glow = 'none',
  onClick,
}: GlowCardProps) {
  return (
    <Card
      variant={glow !== 'none' ? 'glow' : 'default'}
      glow={glow}
      onClick={onClick}
      className={className}
    >
      {children}
    </Card>
  );
}
