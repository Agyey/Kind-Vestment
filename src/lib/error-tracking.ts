// E12-S03: Error Monitoring — tracking, storage, and reporting

const MAX_STORED_ERRORS = 50;
const STORAGE_KEY = 'kv-error-log';

export interface TrackedError {
  message: string;
  stack?: string;
  context?: string;
  page?: string;
  timestamp: number;
  userAction?: string;
}

function getStoredErrors(): TrackedError[] {
  if (typeof sessionStorage === 'undefined') return [];
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function storeError(entry: TrackedError): void {
  if (typeof sessionStorage === 'undefined') return;
  const errors = getStoredErrors();
  errors.push(entry);
  // Keep only the last N errors
  const trimmed = errors.slice(-MAX_STORED_ERRORS);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

/**
 * Track an error with optional context.
 */
export function trackError(error: unknown, context?: string): void {
  const entry: TrackedError = {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    context,
    page: typeof window !== 'undefined' ? window.location.pathname : undefined,
    timestamp: Date.now(),
  };

  if (process.env.NODE_ENV === 'development') {
    console.error('[ErrorTracking]', entry.message, entry);
  }

  storeError(entry);
}

/**
 * Get all stored errors for debugging.
 */
export function getTrackedErrors(): TrackedError[] {
  return getStoredErrors();
}

/**
 * Clear stored errors.
 */
export function clearTrackedErrors(): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

/**
 * Initialize global error handlers.
 * Call once at app startup (e.g., in layout or providers).
 */
export function initErrorTracking(): void {
  if (typeof window === 'undefined') return;

  window.onerror = (message, source, lineno, colno, error) => {
    trackError(error ?? message, `Global error at ${source}:${lineno}:${colno}`);
  };

  window.addEventListener('unhandledrejection', (event) => {
    trackError(event.reason, 'Unhandled Promise rejection');
  });
}
