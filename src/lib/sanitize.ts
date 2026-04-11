/**
 * XSS sanitization utilities for user-generated content.
 */

const HTML_ENTITY_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
};

const HTML_ENTITY_RE = /[&<>"']/g;

/**
 * Strip HTML tags and encode entities so the string is safe for rendering.
 */
export function sanitizeText(input: string): string {
  // Remove all HTML tags first
  const stripped = input.replace(/<[^>]*>/g, '');
  // Encode remaining dangerous characters
  return stripped.replace(HTML_ENTITY_RE, (ch) => HTML_ENTITY_MAP[ch] ?? ch);
}

/**
 * Validate and sanitise a URL string.
 * Blocks `javascript:` and `data:` schemes; returns empty string for invalid URLs.
 */
export function sanitizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';

  // Block dangerous schemes (case-insensitive)
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:')) {
    return '';
  }

  try {
    const url = new URL(trimmed);
    // Only allow http(s) and mailto
    if (!['http:', 'https:', 'mailto:'].includes(url.protocol)) {
      return '';
    }
    return url.toString();
  } catch {
    // If it fails URL parsing, treat as relative path — encode it
    return encodeURI(trimmed);
  }
}

const DISPLAY_NAME_RE = /[^a-zA-Z0-9 _\-.']/g;
const MAX_DISPLAY_NAME_LENGTH = 30;

/**
 * Sanitize a display name: allow alphanumeric plus a limited set of characters.
 * Enforces a maximum length of 30 characters.
 */
export function sanitizeDisplayName(input: string): string {
  return input.replace(DISPLAY_NAME_RE, '').trim().slice(0, MAX_DISPLAY_NAME_LENGTH);
}
