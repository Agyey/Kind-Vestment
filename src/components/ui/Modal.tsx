'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

/* ─── Size map ─────────────────────────────────────────── */
const modalSizes = {
  sm: 'max-w-[400px]',
  md: 'max-w-[500px]',
  lg: 'max-w-[640px]',
  xl: 'max-w-[800px]',
  full: 'max-w-full mx-4',
} as const;

/* ─── Context ──────────────────────────────────────────── */
interface ModalContextValue {
  onClose: () => void;
}
const ModalContext = createContext<ModalContextValue | null>(null);
function useModalContext() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('Modal sub-components must be used within <Modal>');
  return ctx;
}

/* ─── Backdrop animation ───────────────────────────────── */
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
} as const;

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0 },
} as const;

/* ─── Root Modal ───────────────────────────────────────── */
interface ModalRootProps {
  isOpen: boolean;
  onClose: () => void;
  size?: keyof typeof modalSizes;
  children: ReactNode;
  className?: string;
}

function ModalRoot({ isOpen, onClose, size = 'md', children, className }: ModalRootProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  /* Escape key */
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  /* Focus trap */
  useEffect(() => {
    if (!isOpen) return;
    const el = contentRef.current;
    if (!el) return;

    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    function trapFocus(e: KeyboardEvent) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }

    document.addEventListener('keydown', trapFocus);
    return () => document.removeEventListener('keydown', trapFocus);
  }, [isOpen]);

  /* Lock body scroll */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  /* Portal target */
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <ModalContext.Provider value={{ onClose }}>
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* Content */}
            <motion.div
              ref={contentRef}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.2, ease: 'easeOut' as const }}
              className={cn(
                'w-full rounded-xl border border-gray-700/60 bg-[#0e0e1c] shadow-2xl flex flex-col max-h-[85vh]',
                modalSizes[size],
                className,
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {children}
            </motion.div>
          </motion.div>
        </ModalContext.Provider>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ─── Header ───────────────────────────────────────────── */
interface ModalHeaderProps {
  children: ReactNode;
  className?: string;
}

function ModalHeader({ children, className }: ModalHeaderProps) {
  const { onClose } = useModalContext();
  return (
    <div
      className={cn(
        'flex items-center justify-between px-6 py-4 border-b border-gray-700/60 flex-shrink-0',
        className,
      )}
    >
      <h2 className="text-lg font-semibold text-white">{children}</h2>
      <button
        type="button"
        onClick={onClose}
        className="text-gray-500 hover:text-gray-300 transition-colors p-1 rounded-md hover:bg-white/5"
        aria-label="Close"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

/* ─── Body ─────────────────────────────────────────────── */
interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

function ModalBody({ children, className }: ModalBodyProps) {
  return (
    <div className={cn('flex-1 overflow-y-auto px-6 py-4', className)}>
      {children}
    </div>
  );
}

/* ─── Footer ───────────────────────────────────────────── */
interface ModalFooterProps {
  children: ReactNode;
  className?: string;
}

function ModalFooter({ children, className }: ModalFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-700/60 flex-shrink-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ─── Confirmation Dialog ──────────────────────────────── */
interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
}: ConfirmationDialogProps) {
  const handleConfirm = useCallback(() => {
    onConfirm();
    onClose();
  }, [onConfirm, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <Modal.Header>{title}</Modal.Header>
      {description && (
        <Modal.Body>
          <p className="text-sm text-gray-400">{description}</p>
        </Modal.Body>
      )}
      <Modal.Footer>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200',
            danger
              ? 'bg-red-500/10 text-red-400 border-red-500/40 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(255,50,50,0.2)]'
              : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]',
          )}
        >
          {confirmLabel}
        </button>
      </Modal.Footer>
    </Modal>
  );
}

/* ─── Compound export ──────────────────────────────────── */
export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});
