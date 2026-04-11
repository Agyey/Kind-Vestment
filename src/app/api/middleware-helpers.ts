// E12-S08: Rate Limiting Hardening — shared middleware helpers for API routes

import { RateLimiter } from '@/lib/rate-limiter';

// ── Per-route rate limiters ──
const limiters = new Map<string, RateLimiter>();

/**
 * Get or create a rate limiter for the given key.
 */
function getLimiter(limiterKey: string, max: number, windowMs: number): RateLimiter {
  let limiter = limiters.get(limiterKey);
  if (!limiter) {
    limiter = new RateLimiter(max, windowMs);
    limiters.set(limiterKey, limiter);
  }
  return limiter;
}

/**
 * Extract client IP from request headers.
 */
export function getClientIP(req: Request): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  );
}

/**
 * Apply rate limiting to an API request.
 *
 * @param req - The incoming Request object
 * @param limiterKey - Unique key for this limiter (e.g., 'api-market', 'api-trade')
 * @param max - Maximum requests allowed in the window
 * @param windowMs - Window duration in milliseconds
 * @returns Response if rate limited (429), or null if allowed
 *
 * @example
 * ```ts
 * export async function GET(request: Request) {
 *   const limited = rateLimit(request, 'market-data', 60, 60_000);
 *   if (limited) return limited;
 *   // ... handle request
 * }
 * ```
 */
export function rateLimit(
  req: Request,
  limiterKey: string,
  max: number = 60,
  windowMs: number = 60_000,
): Response | null {
  const ip = getClientIP(req);
  const compositeKey = `${limiterKey}:${ip}`;
  const limiter = getLimiter(limiterKey, max, windowMs);
  const result = limiter.check(compositeKey);

  if (!result.allowed) {
    const retryAfter = Math.ceil((result.resetAt - Date.now()) / 1000);
    return Response.json(
      {
        error: 'Rate limit exceeded',
        retryAfter,
        resetAt: result.resetAt,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(max),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(result.resetAt),
        },
      },
    );
  }

  return null;
}

/**
 * Standard CORS headers for API responses.
 */
export function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

/**
 * Create a JSON response with standard headers.
 */
export function jsonResponse(
  data: unknown,
  status: number = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}
