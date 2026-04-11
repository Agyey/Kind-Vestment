'use client';

import { useState, useRef, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

/* ─── Types ────────────────────────────────────────────── */
export interface SelectOption {
  value: string;
  label: string;
}

const selectSizes = {
  sm: 'h-8 text-xs px-2.5',
  md: 'h-10 text-sm px-3',
  lg: 'h-12 text-base px-4',
} as const;

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: keyof typeof selectSizes;
  label?: string;
  errorMessage?: string;
  disabled?: boolean;
  searchable?: boolean;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  size = 'md',
  label,
  errorMessage,
  disabled = false,
  searchable = false,
  className,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const isError = !!errorMessage;
  const selected = options.find((o) => o.value === value);

  const filtered = searchable && search
    ? options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase()),
      )
    : options;

  /* Close on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  /* Focus search on open */
  useEffect(() => {
    if (isOpen && searchable) {
      searchRef.current?.focus();
    }
  }, [isOpen, searchable]);

  /* Keyboard nav */
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setSearch('');
    }
    if (e.key === 'Enter' || e.key === ' ') {
      if (!isOpen) {
        e.preventDefault();
        setIsOpen(true);
      }
    }
  }

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)} ref={containerRef}>
      {label && (
        <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          {label}
        </label>
      )}

      {/* Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative flex items-center justify-between rounded-lg border bg-[#0a0a14] border-gray-700 transition-all duration-200 text-left',
          selectSizes[size],
          isOpen && !isError && 'border-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.15)]',
          isError && 'border-red-500',
          disabled && 'opacity-40 cursor-not-allowed',
        )}
      >
        <span className={cn(selected ? 'text-white' : 'text-gray-600')}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronIcon open={isOpen} />
      </button>

      {/* Dropdown */}
      <div className="relative">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.15, ease: 'easeOut' as const }}
              className="absolute z-50 top-1 left-0 right-0 rounded-lg border border-gray-700 bg-[#0c0c1a] shadow-xl max-h-60 overflow-hidden flex flex-col"
            >
              {/* Search */}
              {searchable && (
                <div className="p-2 border-b border-gray-700/60">
                  <input
                    ref={searchRef}
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="w-full bg-[#0a0a14] border border-gray-700 rounded px-2 py-1.5 text-xs text-white placeholder-gray-600 outline-none focus:border-cyan-500"
                  />
                </div>
              )}

              {/* Options */}
              <div className="overflow-y-auto max-h-52 py-1">
                {filtered.length === 0 ? (
                  <div className="px-3 py-2 text-xs text-gray-500">No options found</div>
                ) : (
                  filtered.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        onChange?.(option.value);
                        setIsOpen(false);
                        setSearch('');
                      }}
                      className={cn(
                        'w-full text-left px-3 py-2 text-sm transition-colors',
                        option.value === value
                          ? 'text-cyan-400 bg-cyan-500/10'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white',
                      )}
                    >
                      {option.label}
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Error */}
      <AnimatePresence>
        {isError && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' as const }}
            className="text-xs text-red-400"
          >
            {errorMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Chevron icon ─────────────────────────────────────── */
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-500 flex-shrink-0 ml-2"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' as const }}
    >
      <polyline points="6 9 12 15 18 9" />
    </motion.svg>
  );
}
