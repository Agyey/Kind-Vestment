import { describe, it, expect } from 'vitest';
import { sanitizeText, sanitizeUrl, sanitizeDisplayName } from '../sanitize';

describe('sanitizeText', () => {
  it('strips HTML tags', () => {
    expect(sanitizeText('<script>alert("xss")</script>')).toBe('alert(&quot;xss&quot;)');
  });

  it('encodes ampersands', () => {
    expect(sanitizeText('AT&T')).toBe('AT&amp;T');
  });

  it('strips content that looks like HTML tags', () => {
    // '<b>' is treated as an HTML tag and stripped
    expect(sanitizeText('a<b>c')).toBe('ac');
    // '< b >' is also treated as a tag
    expect(sanitizeText('a < b > c')).toBe('a  c');
  });

  it('encodes quotes', () => {
    expect(sanitizeText('"hello" & \'world\'')).toBe('&quot;hello&quot; &amp; &#x27;world&#x27;');
  });

  it('handles nested tags', () => {
    expect(sanitizeText('<div><b>bold</b></div>')).toBe('bold');
  });

  it('returns empty string for empty input', () => {
    expect(sanitizeText('')).toBe('');
  });

  it('preserves normal text', () => {
    expect(sanitizeText('Hello World 123')).toBe('Hello World 123');
  });
});

describe('sanitizeUrl', () => {
  it('allows valid http URLs', () => {
    expect(sanitizeUrl('https://example.com')).toBe('https://example.com/');
  });

  it('allows mailto URLs', () => {
    expect(sanitizeUrl('mailto:test@example.com')).toBe('mailto:test@example.com');
  });

  it('blocks javascript: scheme', () => {
    expect(sanitizeUrl('javascript:alert(1)')).toBe('');
  });

  it('blocks javascript: with mixed case', () => {
    expect(sanitizeUrl('JavaScript:alert(1)')).toBe('');
  });

  it('blocks data: scheme', () => {
    expect(sanitizeUrl('data:text/html,<h1>hi</h1>')).toBe('');
  });

  it('blocks ftp: scheme', () => {
    expect(sanitizeUrl('ftp://files.example.com')).toBe('');
  });

  it('returns empty string for empty input', () => {
    expect(sanitizeUrl('')).toBe('');
    expect(sanitizeUrl('   ')).toBe('');
  });

  it('encodes relative paths', () => {
    expect(sanitizeUrl('/path/to/page')).toBe('/path/to/page');
  });
});

describe('sanitizeDisplayName', () => {
  it('strips special characters', () => {
    expect(sanitizeDisplayName('Hello<World>')).toBe('HelloWorld');
  });

  it('allows alphanumeric and common characters', () => {
    expect(sanitizeDisplayName("John O'Brien-Smith")).toBe("John O'Brien-Smith");
  });

  it('enforces max length of 30', () => {
    const longName = 'A'.repeat(50);
    expect(sanitizeDisplayName(longName).length).toBe(30);
  });

  it('trims whitespace', () => {
    expect(sanitizeDisplayName('  hello  ')).toBe('hello');
  });
});
