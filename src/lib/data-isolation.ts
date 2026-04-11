/**
 * Client-side data isolation utilities.
 * Validates that trade/portfolio operations only affect the current user's data.
 * These guards run client-side as an extra safety layer on top of RLS.
 */

// ---- Session/User ID management ----

const SESSION_KEY = 'kindvest-session-id';

/**
 * Get the current session ID from localStorage.
 * Creates one if it doesn't exist.
 */
export function getSessionId(): string {
  if (typeof window === 'undefined') return '';

  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

/**
 * Validate that a given sessionId matches the current user's session.
 * This prevents operations from accidentally affecting another user's data.
 */
export function validateOwnership(sessionId: string, userId: string): boolean {
  if (!sessionId || !userId) return false;
  return sessionId === userId;
}

// ---- Trade validation ----

interface TradeValidationContext {
  sessionId: string;
  userId: string;
  portfolioOwnerId: string;
}

/**
 * Validate that a trade operation is authorized for the current user.
 * Returns an error message if validation fails, null if valid.
 */
export function validateTradeOperation(ctx: TradeValidationContext): string | null {
  if (!ctx.sessionId) {
    return 'No active session. Please refresh the page.';
  }

  if (!ctx.userId) {
    return 'User not authenticated.';
  }

  if (!validateOwnership(ctx.sessionId, ctx.userId)) {
    return 'Session mismatch. This operation is not authorized.';
  }

  if (ctx.portfolioOwnerId !== ctx.userId) {
    return 'You cannot modify another user\'s portfolio.';
  }

  return null;
}

// ---- Portfolio isolation ----

interface PortfolioValidationContext {
  requestedPortfolioId: string;
  userPortfolioIds: string[];
  userId: string;
}

/**
 * Validate that the user has access to the requested portfolio.
 */
export function validatePortfolioAccess(ctx: PortfolioValidationContext): boolean {
  if (!ctx.userId || !ctx.requestedPortfolioId) return false;
  return ctx.userPortfolioIds.includes(ctx.requestedPortfolioId);
}

// ---- Data boundary enforcement ----

/**
 * Filter an array of records to only include those owned by the specified user.
 * Generic utility for enforcing data boundaries on any resource.
 */
export function filterOwnedRecords<T extends Record<string, unknown>>(
  records: T[],
  userId: string,
  ownerField: keyof T = 'userId' as keyof T,
): T[] {
  return records.filter((record) => record[ownerField] === userId);
}

/**
 * Assert that a single record belongs to the specified user.
 * Throws if the record is not owned by the user.
 */
export function assertOwnership<T extends Record<string, unknown>>(
  record: T,
  userId: string,
  ownerField: keyof T = 'userId' as keyof T,
): void {
  if (record[ownerField] !== userId) {
    throw new Error('Access denied: record does not belong to the current user.');
  }
}
