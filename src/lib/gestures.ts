import { useEffect, useRef, useCallback, useState } from 'react';

// ---- usePinchZoom ----
interface PinchZoomState {
  scale: number;
  origin: { x: number; y: number };
}

/**
 * Pinch-to-zoom gesture handler for chart elements.
 * Attaches touch listeners to the provided ref.
 * Returns current scale and origin.
 */
export function usePinchZoom(ref: React.RefObject<HTMLElement | null>): PinchZoomState {
  const [state, setState] = useState<PinchZoomState>({
    scale: 1,
    origin: { x: 0, y: 0 },
  });
  const initialDistanceRef = useRef<number | null>(null);
  const initialScaleRef = useRef(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function getDistance(touches: TouchList): number {
      const [a, b] = [touches[0], touches[1]];
      return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }

    function getMidpoint(touches: TouchList): { x: number; y: number } {
      const [a, b] = [touches[0], touches[1]];
      return {
        x: (a.clientX + b.clientX) / 2,
        y: (a.clientY + b.clientY) / 2,
      };
    }

    function handleTouchStart(e: TouchEvent) {
      if (e.touches.length === 2) {
        e.preventDefault();
        initialDistanceRef.current = getDistance(e.touches);
        initialScaleRef.current = state.scale;
      }
    }

    function handleTouchMove(e: TouchEvent) {
      if (e.touches.length === 2 && initialDistanceRef.current !== null) {
        e.preventDefault();
        const currentDistance = getDistance(e.touches);
        const scaleFactor = currentDistance / initialDistanceRef.current;
        const newScale = Math.min(5, Math.max(0.5, initialScaleRef.current * scaleFactor));
        const mid = getMidpoint(e.touches);
        const rect = el!.getBoundingClientRect();
        setState({
          scale: newScale,
          origin: {
            x: mid.x - rect.left,
            y: mid.y - rect.top,
          },
        });
      }
    }

    function handleTouchEnd() {
      initialDistanceRef.current = null;
    }

    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd);
    el.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [ref, state.scale]);

  return state;
}

// ---- useSwipeNavigation ----
interface SwipeOptions {
  threshold?: number; // minimum px to trigger, default 50
  maxVerticalRatio?: number; // max vertical/horizontal ratio, default 0.75
}

/**
 * Swipe left/right gesture for navigating between tabs or screens.
 */
export function useSwipeNavigation(
  onLeft: () => void,
  onRight: () => void,
  options: SwipeOptions = {},
): void {
  const { threshold = 50, maxVerticalRatio = 0.75 } = options;
  const startRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    function handleTouchStart(e: TouchEvent) {
      if (e.touches.length === 1) {
        startRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    }

    function handleTouchEnd(e: TouchEvent) {
      if (!startRef.current || e.changedTouches.length === 0) return;

      const end = e.changedTouches[0];
      const dx = end.clientX - startRef.current.x;
      const dy = end.clientY - startRef.current.y;

      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      // Must be primarily horizontal
      if (absDx >= threshold && absDy / absDx <= maxVerticalRatio) {
        if (dx < 0) {
          onLeft();
        } else {
          onRight();
        }
      }

      startRef.current = null;
    }

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onLeft, onRight, threshold, maxVerticalRatio]);
}

// ---- useLongPress ----
interface LongPressResult {
  isLongPressing: boolean;
  pressPosition: { x: number; y: number } | null;
}

/**
 * Long-press gesture for chart price crosshair.
 * Returns press state and position relative to the element.
 */
export function useLongPress(
  callback: (position: { x: number; y: number }) => void,
  delay: number = 500,
): LongPressResult {
  const [isLongPressing, setIsLongPressing] = useState(false);
  const [pressPosition, setPressPosition] = useState<{ x: number; y: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const positionRef = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      const touch = e.touches[0];
      positionRef.current = { x: touch.clientX, y: touch.clientY };

      timerRef.current = setTimeout(() => {
        setIsLongPressing(true);
        const pos = positionRef.current ?? { x: 0, y: 0 };
        setPressPosition(pos);
        callback(pos);
      }, delay);
    },
    [callback, delay],
  );

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isLongPressing) {
      // Cancel if moved too far before trigger
      const touch = e.touches[0];
      const start = positionRef.current;
      if (start) {
        const distance = Math.hypot(touch.clientX - start.x, touch.clientY - start.y);
        if (distance > 10) {
          if (timerRef.current) clearTimeout(timerRef.current);
        }
      }
    } else {
      // Update position during long press
      const touch = e.touches[0];
      const pos = { x: touch.clientX, y: touch.clientY };
      setPressPosition(pos);
      callback(pos);
    }
  }, [isLongPressing, callback]);

  const onTouchEnd = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLongPressing(false);
    setPressPosition(null);
    positionRef.current = null;
  }, []);

  // Expose via window-level handlers for non-React touch targets
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { isLongPressing, pressPosition };
}

// ---- usePullToRefresh ----
interface PullToRefreshState {
  isPulling: boolean;
  isRefreshing: boolean;
  pullDistance: number;
}

/**
 * Pull-to-refresh gesture for data updates.
 * Triggers callback when pulled past threshold.
 */
export function usePullToRefresh(
  onRefresh: () => Promise<void> | void,
  options: { threshold?: number; maxPull?: number } = {},
): PullToRefreshState {
  const { threshold = 80, maxPull = 150 } = options;
  const [state, setState] = useState<PullToRefreshState>({
    isPulling: false,
    isRefreshing: false,
    pullDistance: 0,
  });
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    function handleTouchStart(e: TouchEvent) {
      // Only activate when scrolled to top
      if (window.scrollY <= 0 && e.touches.length === 1) {
        startYRef.current = e.touches[0].clientY;
      }
    }

    function handleTouchMove(e: TouchEvent) {
      if (startYRef.current === null || state.isRefreshing) return;

      const dy = e.touches[0].clientY - startYRef.current;
      if (dy > 0) {
        e.preventDefault();
        const distance = Math.min(dy * 0.5, maxPull);
        setState((s) => ({ ...s, isPulling: true, pullDistance: distance }));
      }
    }

    async function handleTouchEnd() {
      if (startYRef.current === null) return;

      if (state.pullDistance >= threshold && !state.isRefreshing) {
        setState((s) => ({ ...s, isRefreshing: true, isPulling: false }));
        try {
          await onRefresh();
        } finally {
          setState({ isPulling: false, isRefreshing: false, pullDistance: 0 });
        }
      } else {
        setState({ isPulling: false, isRefreshing: false, pullDistance: 0 });
      }

      startYRef.current = null;
    }

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onRefresh, threshold, maxPull, state.isRefreshing, state.pullDistance]);

  return state;
}
