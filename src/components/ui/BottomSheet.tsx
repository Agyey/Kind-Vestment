'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useDragControls, type PanInfo } from 'framer-motion';
import { cn } from '@/lib/cn';

type SnapPoint = 'peek' | 'half' | 'full';

const snapHeights: Record<SnapPoint, number> = {
  peek: 0.3,
  half: 0.5,
  full: 0.9,
};

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  snapPoint?: SnapPoint;
  title?: string;
  children: React.ReactNode;
}

const DISMISS_THRESHOLD = 0.3;

export function BottomSheet({
  isOpen,
  onClose,
  snapPoint = 'half',
  title,
  children,
}: BottomSheetProps) {
  const dragControls = useDragControls();
  const sheetRef = useRef<HTMLDivElement>(null);

  const heightFraction = snapHeights[snapPoint];

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const viewportHeight = window.innerHeight;
      const sheetHeight = viewportHeight * heightFraction;
      const dragDistance = info.offset.y;

      if (dragDistance > sheetHeight * DISMISS_THRESHOLD) {
        onClose();
      }
    },
    [heightFraction, onClose],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            className="fixed inset-0 z-[60] bg-black/60 lg:hidden"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            ref={sheetRef}
            role="dialog"
            aria-modal={true}
            aria-label={title ?? 'Bottom sheet'}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
            drag="y"
            dragControls={dragControls}
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            style={{ height: `${heightFraction * 100}vh` }}
            className={cn(
              'fixed bottom-0 left-0 right-0 z-[61]',
              'flex flex-col',
              'rounded-t-2xl',
              'bg-[#0f0f1a] border-t border-[#1a1a2e]',
              'lg:hidden',
            )}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="h-1 w-8 rounded-full bg-gray-600" />
            </div>

            {/* Title */}
            {title && (
              <div className="px-5 pb-3">
                <h2 className="text-sm font-semibold text-white">{title}</h2>
              </div>
            )}

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
