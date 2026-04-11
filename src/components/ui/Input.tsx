'use client';

import { forwardRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

/* ─── Variants ─────────────────────────────────────────── */
const inputVariants = {
  default: 'bg-[#0a0a14] border-gray-700',
  filled: 'bg-[#141428] border-transparent',
  outline: 'bg-transparent border-gray-600',
  ghost: 'bg-transparent border-transparent',
} as const;

/* ─── Sizes ────────────────────────────────────────────── */
const inputSizes = {
  sm: 'h-8 text-xs px-2.5',
  md: 'h-10 text-sm px-3',
  lg: 'h-12 text-base px-4',
} as const;

/* ─── Props ────────────────────────────────────────────── */
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  variant?: keyof typeof inputVariants;
  size?: keyof typeof inputSizes;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  prefix?: string;
  suffix?: string;
  monospace?: boolean;
  onClear?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'default',
      size = 'md',
      label,
      helperText,
      errorMessage,
      leftIcon,
      rightIcon,
      prefix,
      suffix,
      monospace = false,
      type = 'text',
      className,
      disabled,
      readOnly,
      onClear,
      ...rest
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const isError = !!errorMessage;
    const isPassword = type === 'password';
    const isSearch = type === 'search';
    const resolvedType = isPassword && showPassword ? 'text' : type;
    const hasValue = rest.value !== undefined && rest.value !== '';

    return (
      <div className={cn('flex flex-col gap-1.5 w-full', className)}>
        {/* Label */}
        {label && (
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div
          className={cn(
            'relative flex items-center rounded-lg border transition-all duration-200',
            inputVariants[variant],
            inputSizes[size],
            'text-white placeholder-gray-600',
            isFocused &&
              !isError &&
              'border-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.15)]',
            isError && 'border-red-500 shadow-[0_0_10px_rgba(255,50,50,0.15)]',
            disabled && 'opacity-40 cursor-not-allowed',
            readOnly && 'opacity-70',
          )}
        >
          {/* Left icon */}
          {leftIcon && (
            <span className="flex-shrink-0 text-gray-500 mr-2">{leftIcon}</span>
          )}

          {/* Prefix */}
          {prefix && (
            <span className="flex-shrink-0 text-gray-500 mr-1 text-sm select-none">
              {prefix}
            </span>
          )}

          <input
            ref={ref}
            type={resolvedType}
            disabled={disabled}
            readOnly={readOnly}
            onFocus={(e) => {
              setIsFocused(true);
              rest.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              rest.onBlur?.(e);
            }}
            className={cn(
              'flex-1 min-w-0 bg-transparent outline-none text-white placeholder-gray-600',
              monospace && 'font-mono tabular-nums',
              disabled && 'cursor-not-allowed',
            )}
            {...rest}
          />

          {/* Suffix */}
          {suffix && (
            <span className="flex-shrink-0 text-gray-500 ml-1 text-sm select-none">
              {suffix}
            </span>
          )}

          {/* Password toggle */}
          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((s) => !s)}
              className="flex-shrink-0 ml-2 text-gray-500 hover:text-gray-300 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          )}

          {/* Search clear */}
          {isSearch && hasValue && (
            <button
              type="button"
              tabIndex={-1}
              onClick={onClear}
              className="flex-shrink-0 ml-2 text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Clear search"
            >
              <XIcon />
            </button>
          )}

          {/* Right icon */}
          {rightIcon && !isPassword && !isSearch && (
            <span className="flex-shrink-0 text-gray-500 ml-2">{rightIcon}</span>
          )}
        </div>

        {/* Error / helper text */}
        <AnimatePresence mode="wait">
          {isError ? (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: 'easeOut' as const }}
              className="text-xs text-red-400"
            >
              {errorMessage}
            </motion.p>
          ) : helperText ? (
            <motion.p
              key="helper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' as const }}
              className="text-xs text-gray-500"
            >
              {helperText}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    );
  },
);

Input.displayName = 'Input';

/* ─── Inline SVG icons (small, no external dep) ─────── */
function EyeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
