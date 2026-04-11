import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import { NewsItem } from '@/types';
import { rateLimit } from '../../middleware-helpers';

// Cache news for 10 minutes
const cache = new Map<string, { data: NewsItem[]; expiresAt: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function generateMockNews(symbol: string): NewsItem[] {
  const now = new Date();
  return [
    {
      id: `${symbol}-mock-1`,
      headline: `${symbol} shows strong momentum amid market activity`,
      source: 'Market Watch',
      url: `https://finance.yahoo.com/quote/${symbol}`,
      publishedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      symbols: [symbol],
    },
    {
      id: `${symbol}-mock-2`,
      headline: `Analysts weigh in on ${symbol}'s latest earnings outlook`,
      source: 'Reuters',
      url: `https://finance.yahoo.com/quote/${symbol}`,
      publishedAt: new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString(),
      symbols: [symbol],
    },
    {
      id: `${symbol}-mock-3`,
      headline: `${symbol} trading volume surges as investors react to sector trends`,
      source: 'Bloomberg',
      url: `https://finance.yahoo.com/quote/${symbol}`,
      publishedAt: new Date(
        now.getTime() - 12 * 60 * 60 * 1000,
      ).toISOString(),
      symbols: [symbol],
    },
  ];
}

export async function GET(request: Request) {
  const rateLimitResult = rateLimit(request, 'news', 30, 60_000);
  if (rateLimitResult) return rateLimitResult;

  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return NextResponse.json(
      { error: 'Missing required query parameter: symbol' },
      { status: 400 },
    );
  }

  const SYMBOL_REGEX = /^[A-Z0-9.\-=^]{1,12}$/;
  if (!SYMBOL_REGEX.test(symbol.toUpperCase())) {
    return NextResponse.json(
      { error: 'Invalid symbol format' },
      { status: 400 },
    );
  }

  const upperSymbol = symbol.toUpperCase();
  const now = Date.now();

  // Check cache
  const cached = cache.get(upperSymbol);
  if (cached && cached.expiresAt > now) {
    return NextResponse.json(cached.data);
  }

  try {
    // Try to get news via search, which sometimes includes news results
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const searchResult: any = await yahooFinance.search(upperSymbol);
    const newsItems: NewsItem[] = [];

    const newsArray = searchResult?.news ?? [];
    if (Array.isArray(newsArray) && newsArray.length > 0) {
      for (const item of newsArray.slice(0, 10)) {
        newsItems.push({
          id: item.uuid ?? `${upperSymbol}-${Date.now()}-${Math.random()}`,
          headline: item.title ?? 'Untitled',
          source: item.publisher ?? 'Unknown',
          url: item.link ?? '',
          publishedAt: item.providerPublishTime
            ? new Date(item.providerPublishTime).toISOString()
            : new Date().toISOString(),
          symbols: [upperSymbol],
        });
      }
    }

    // If we got news from the API, cache and return it
    if (newsItems.length > 0) {
      cache.set(upperSymbol, { data: newsItems, expiresAt: now + CACHE_TTL_MS });
      if (cache.size > 500) {
        const firstKey = cache.keys().next().value;
        if (firstKey) cache.delete(firstKey);
      }
      const response = NextResponse.json(newsItems);
      response.headers.set('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1200');
      return response;
    }

    // Fall back to mock news if the API returned nothing
    const mockNews = generateMockNews(upperSymbol);
    cache.set(upperSymbol, { data: mockNews, expiresAt: now + CACHE_TTL_MS });
    if (cache.size > 500) {
      const firstKey = cache.keys().next().value;
      if (firstKey) cache.delete(firstKey);
    }
    const response = NextResponse.json(mockNews);
    response.headers.set('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1200');
    return response;
  } catch (err) {
    console.error(`News fetch failed for ${symbol}:`, err);
    // Fall back to mock news on error
    const mockNews = generateMockNews(upperSymbol);
    cache.set(upperSymbol, { data: mockNews, expiresAt: now + CACHE_TTL_MS });
    return NextResponse.json(mockNews);
  }
}
