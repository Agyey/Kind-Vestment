// SEC-06: Rate Limiter — simple in-memory rate limiting for API routes

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

/**
 * Simple in-memory rate limiter.
 *
 * Usage in API routes:
 * ```ts
 * const limiter = new RateLimiter(60, 60000); // 60 requests per minute
 *
 * export async function GET(request: Request) {
 *   const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
 *   const result = limiter.check(ip);
 *   if (!result.allowed) {
 *     return Response.json(
 *       { error: 'Rate limit exceeded', resetAt: result.resetAt },
 *       { status: 429, headers: { 'Retry-After': String(Math.ceil((result.resetAt - Date.now()) / 1000)) } },
 *     );
 *   }
 *   // ... handle request
 * }
 * ```
 */
export class RateLimiter {
  private maxRequests: number;
  private windowMs: number;
  private records: Map<string, RateLimitRecord>;
  private cleanupInterval: ReturnType<typeof setInterval> | null = null;

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.records = new Map();

    // Periodically clean up expired entries to prevent memory leaks
    if (typeof setInterval !== 'undefined') {
      this.cleanupInterval = setInterval(() => {
        this.cleanup();
      }, windowMs * 2);

      // Allow the interval to be garbage collected in Node.js
      if (this.cleanupInterval && typeof this.cleanupInterval === 'object' && 'unref' in this.cleanupInterval) {
        (this.cleanupInterval as NodeJS.Timeout).unref();
      }
    }
  }

  /**
   * Check if a request is allowed for the given key.
   * Returns whether the request is allowed, remaining quota, and window reset time.
   */
  check(key: string): { allowed: boolean; remaining: number; resetAt: number } {
    const now = Date.now();
    const record = this.records.get(key);

    // No record or expired window — create new
    if (!record || now >= record.resetAt) {
      const resetAt = now + this.windowMs;
      this.records.set(key, { count: 1, resetAt });
      return {
        allowed: true,
        remaining: this.maxRequests - 1,
        resetAt,
      };
    }

    // Window still active
    if (record.count < this.maxRequests) {
      record.count++;
      return {
        allowed: true,
        remaining: this.maxRequests - record.count,
        resetAt: record.resetAt,
      };
    }

    // Rate limited
    return {
      allowed: false,
      remaining: 0,
      resetAt: record.resetAt,
    };
  }

  /**
   * Reset the limiter for a specific key (e.g., after authentication).
   */
  reset(key: string): void {
    this.records.delete(key);
  }

  /**
   * Remove expired entries from memory.
   */
  private cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.records) {
      if (now >= record.resetAt) {
        this.records.delete(key);
      }
    }
  }

  /**
   * Stop the cleanup interval (call on shutdown).
   */
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }

  /**
   * Get current stats for monitoring.
   */
  getStats(): { trackedKeys: number; maxRequests: number; windowMs: number } {
    return {
      trackedKeys: this.records.size,
      maxRequests: this.maxRequests,
      windowMs: this.windowMs,
    };
  }
}

// ── Pre-configured limiters for common use cases ──

/** General API rate limiter: 60 requests per minute */
export const apiLimiter = new RateLimiter(60, 60_000);

/** Strict limiter for sensitive endpoints: 10 requests per minute */
export const strictLimiter = new RateLimiter(10, 60_000);

/** Generous limiter for read-only endpoints: 120 requests per minute */
export const readLimiter = new RateLimiter(120, 60_000);
