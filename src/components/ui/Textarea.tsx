'use client';

import { forwardRef, useState, useRef, useEffect, useCallback, type TextareaHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

/* ─── Props ────────────────────────────────────────────── */
export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'children'> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  showCount?: boolean;
  autoResize?: boolean;
  minRows?: number;
  maxRows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      showCount = false,
      autoResize = false,
      minRows = 3,
      maxRows = 10,
      className,
      disabled,
      readOnly,
      maxLength,
      value,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const internalRef = useRef<HTMLTextAreaElement | null>(null);
    const isError = !!errorMessage;

    const charCount = typeof value === 'string' ? value.length : 0;

    /* ─── Auto-resize ────────────────────────────────── */
    const resize = useCallback(() => {
      const el = internalRef.current;
      if (!el || !autoResize) return;

      el.style.height = 'auto';
      const lineHeight = parseInt(getComputedStyle(el).lineHeight) || 20;
      const minHeight = lineHeight * minRows;
      const maxHeight = lineHeight * maxRows;
      const scrollHeight = el.scrollHeight;

      el.style.height = `${Math.min(Math.max(scrollHeight, minHeight), maxHeight)}px`;
    }, [autoResize, minRows, maxRows]);

    useEffect(() => {
      resize();
    }, [value, resize]);

    /* ─── Ref merge ──────────────────────────────────── */
    function setRefs(el: HTMLTextAreaElement | null) {
      internalRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = el;
    }

    return (
      <div className={cn('flex flex-col gap-1.5 w-full', className)}>
        {/* Label */}
        {label && (
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {label}
          </label>
        )}

        {/* Textarea */}
        <textarea
          ref={setRefs}
          value={value}
          onChange={(e) => {
            onChange?.(e);
            resize();
          }}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          rows={autoResize ? minRows : rest.rows ?? minRows}
          onFocus={(e) => {
            setIsFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            rest.onBlur?.(e);
          }}
          className={cn(
            'w-full rounded-lg border bg-[#0a0a14] border-gray-700 text-white placeholder-gray-600 px-3 py-2.5 text-sm outline-none resize-none transition-all duration-200',
            isFocused && !isError && 'border-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.15)]',
            isError && 'border-red-500 shadow-[0_0_10px_rgba(255,50,50,0.15)]',
            disabled && 'opacity-40 cursor-not-allowed',
            readOnly && 'opacity-70',
            autoResize && 'overflow-hidden',
          )}
          {...rest}
        />

        {/* Footer row: error/helper + count */}
        <div className="flex items-start justify-between gap-2">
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
            ) : (
              <span />
            )}
          </AnimatePresence>

          {showCount && (
            <span
              className={cn(
                'text-xs tabular-nums flex-shrink-0',
                maxLength && charCount >= maxLength ? 'text-red-400' : 'text-gray-500',
              )}
            >
              {charCount}
              {maxLength ? `/${maxLength}` : ''}
            </span>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
