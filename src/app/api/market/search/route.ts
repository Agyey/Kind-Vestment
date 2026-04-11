import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import { SearchResult } from '@/types';
import { rateLimit } from '../../middleware-helpers';

// Cache search results for 5 minutes
const cache = new Map<string, { data: SearchResult[]; expiresAt: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export async function GET(request: Request) {
  const rateLimitResult = rateLimit(request, 'search', 30, 60_000);
  if (rateLimitResult) return rateLimitResult;

  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query || query.trim().length === 0) {
    return NextResponse.json(
      { error: 'Missing required query parameter: q' },
      { status: 400 },
    );
  }

  const QUERY_REGEX = /^[A-Za-z0-9.\-= ^]{1,50}$/;
  if (!QUERY_REGEX.test(query.trim())) {
    return NextResponse.json(
      { error: 'Invalid search query' },
      { status: 400 },
    );
  }

  const cacheKey = query.trim().toLowerCase();
  const now = Date.now();

  // Check cache
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return NextResponse.json(cached.data);
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const searchResult: any = await yahooFinance.search(query);

    const results: SearchResult[] = (searchResult.quotes ?? [])
      .slice(0, 10)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((item: any) => ({
        symbol: String(item.symbol ?? ''),
        name: String(item.shortname ?? item.longname ?? item.symbol ?? ''),
        type: String(item.typeDisp ?? item.quoteType ?? 'Equity'),
        exchange: String(item.exchange ?? ''),
      }))
      .filter((r: SearchResult) => r.symbol);

    cache.set(cacheKey, { data: results, expiresAt: now + CACHE_TTL_MS });
    if (cache.size > 500) {
      const firstKey = cache.keys().next().value;
      if (firstKey) cache.delete(firstKey);
    }

    return NextResponse.json(results);
  } catch (err) {
    console.error('Search failed:', err);
    return NextResponse.json(
      { error: 'Failed to search for symbols' },
      { status: 500 },
    );
  }
}
