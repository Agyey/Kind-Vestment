'use client';

import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { LoadingSpinner } from './LoadingSpinner';

// ── Variant styles ──

const variantStyles = {
  primary: [
    'bg-cyan-500/10 text-cyan-400 border-cyan-500/40',
    'hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]',
  ].join(' '),
  secondary: [
    'bg-gray-500/10 text-gray-300 border-gray-500/30',
    'hover:bg-gray-500/20 hover:text-gray-100',
  ].join(' '),
  success: [
    'bg-emerald-500/10 text-emerald-400 border-emerald-500/40',
    'hover:bg-emerald-500/20 hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]',
  ].join(' '),
  danger: [
    'bg-rose-500/10 text-rose-400 border-rose-500/40',
    'hover:bg-rose-500/20 hover:shadow-[0_0_20px_rgba(255,51,102,0.3)]',
  ].join(' '),
  warning: [
    'bg-amber-500/10 text-amber-400 border-amber-500/40',
    'hover:bg-amber-500/20 hover:shadow-[0_0_20px_rgba(255,170,0,0.3)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-gray-400 border-transparent',
    'hover:bg-white/5 hover:text-gray-200',
  ].join(' '),
  outline: [
    'bg-transparent text-gray-300 border-gray-500/50',
    'hover:bg-white/5 hover:border-gray-400/60 hover:text-gray-100',
  ].join(' '),
} as const;

// ── Size styles ──

const sizeStyles = {
  xs: 'h-6 px-2 text-[10px] gap-1 rounded-md',
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-md',
  md: 'h-10 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-12 px-6 text-base gap-2 rounded-lg',
  xl: 'h-14 px-8 text-base gap-2.5 rounded-xl',
  '2xl': 'h-16 px-10 text-lg gap-3 rounded-xl',
} as const;

// ── Spinner sizes mapped to button sizes ──

const spinnerSizeMap: Record<ButtonSize, 'sm' | 'md' | 'lg'> = {
  xs: 'sm',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'md',
  '2xl': 'lg',
};

// ── Types ──

export type ButtonVariant = keyof typeof variantStyles;
export type ButtonSize = keyof typeof sizeStyles;

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

// ── Component ──

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      isLoading = false,
      fullWidth = false,
      disabled = false,
      className,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    // We use motion.button but need to pass the ref through.
    // Framer Motion's motion.button accepts React refs.
    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        whileHover={isDisabled ? undefined : { scale: 1.02 }}
        whileTap={isDisabled ? undefined : { scale: 0.97 }}
        transition={{ ease: 'easeOut' as const, duration: 0.15 }}
        className={cn(
          'inline-flex items-center justify-center border font-medium transition-all',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent',
          'select-none whitespace-nowrap',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          isDisabled && 'opacity-50 pointer-events-none',
          /* Button group support: first/last child rounding */
          'group-[]/btn-group:rounded-none group-[]/btn-group:first:rounded-l-lg group-[]/btn-group:last:rounded-r-lg',
          className,
        )}
        {...(rest as HTMLMotionProps<'button'>)}
      >
        {isLoading ? (
          <LoadingSpinner size={spinnerSizeMap[size]} />
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';

// ── Button Group ──

export function ButtonGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('group/btn-group inline-flex', className)}>
      {children}
    </div>
  );
}

// ── Backward-compatible alias ──
// NeonButton matches the old API: children, variant, size, onClick, disabled, className, type

export interface NeonButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function NeonButton({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className,
  type = 'button',
}: NeonButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      className={className}
      type={type}
    >
      {children}
    </Button>
  );
}
