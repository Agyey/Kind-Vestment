// E12-S06: Security Headers — CSP and other security headers for Next.js config

/**
 * Content Security Policy directive.
 * Allows inline styles (Tailwind) and self-hosted scripts, plus specific CDNs.
 */
export const CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline'",  // Next.js requires unsafe-eval in dev
  "style-src 'self' 'unsafe-inline'",                  // Tailwind uses inline styles
  "img-src 'self' data: blob: https:",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://query1.finance.yahoo.com https://query2.finance.yahoo.com https://*.yahoo.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/**
 * All security headers to be applied via Next.js config.
 */
export const SECURITY_HEADERS = [
  {
    key: 'Content-Security-Policy',
    value: CSP_HEADER,
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
];
