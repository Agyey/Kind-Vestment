import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import { AssetQuote, AssetType } from '@/types';
import { rateLimit } from '../../middleware-helpers';
import { yahooCircuitBreaker } from '@/lib/circuit-breaker';
import { FALLBACK_QUOTES } from '@/data/fallback-quotes';

// Simple in-memory cache with TTL
const cache = new Map<string, { data: AssetQuote; expiresAt: number }>();
const CACHE_TTL_MS = 15 * 1000; // 15 seconds

const KNOWN_ETFS = new Set([
  'SPY', 'QQQ', 'VTI', 'TLT', 'BND', 'AGG', 'GLD', 'XLF', 'EEM', 'FXI',
]);

function detectAssetType(symbol: string): AssetType {
  if (symbol.endsWith('-USD')) return 'crypto';
  if (KNOWN_ETFS.has(symbol.toUpperCase())) return 'etf';
  if (symbol.includes('=F')) return 'commodity';
  return 'stock';
}

export async function GET(request: Request) {
  const rateLimitResult = rateLimit(request, 'quote', 60, 60_000);
  if (rateLimitResult) return rateLimitResult;

  const { searchParams } = new URL(request.url);
  const symbolsParam = searchParams.get('symbols');

  if (!symbolsParam) {
    return NextResponse.json(
      { error: 'Missing required query parameter: symbols' },
      { status: 400 },
    );
  }

  const SYMBOL_REGEX = /^[A-Z0-9.\-=^]{1,12}$/;
  const symbols = symbolsParam
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .filter((s) => SYMBOL_REGEX.test(s));

  if (symbols.length === 0) {
    return NextResponse.json(
      { error: 'No valid symbols provided' },
      { status: 400 },
    );
  }

  const now = Date.now();
  const results: AssetQuote[] = [];
  const symbolsToFetch: string[] = [];

  // Check cache first
  for (const symbol of symbols) {
    const cached = cache.get(symbol);
    if (cached && cached.expiresAt > now) {
      results.push(cached.data);
    } else {
      symbolsToFetch.push(symbol);
    }
  }

  // Fetch uncached symbols individually to allow partial results
  for (const symbol of symbolsToFetch) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const quote: any = await yahooCircuitBreaker.execute(
        () => yahooFinance.quote(symbol),
        () => {
          const fb = FALLBACK_QUOTES[symbol];
          if (!fb) throw new Error(`No fallback for ${symbol}`);
          return {
            symbol,
            shortName: fb.name,
            regularMarketPrice: fb.price,
            regularMarketPreviousClose: fb.price,
            regularMarketChange: fb.change,
            regularMarketChangePercent: fb.changePercent,
            regularMarketVolume: 0,
            marketCap: undefined,
            regularMarketTime: undefined,
            _fallback: true,
          };
        },
      );

      const assetQuote: AssetQuote = {
        symbol: quote.symbol ?? symbol,
        name: quote.shortName ?? quote.longName ?? symbol,
        assetType: detectAssetType(symbol),
        price: quote.regularMarketPrice ?? 0,
        previousClose: quote.regularMarketPreviousClose ?? 0,
        change: quote.regularMarketChange ?? 0,
        changePercent: quote.regularMarketChangePercent ?? 0,
        volume: quote.regularMarketVolume ?? 0,
        marketCap: quote.marketCap ?? undefined,
        timestamp: quote.regularMarketTime
          ? new Date(quote.regularMarketTime).getTime()
          : now,
      };

      cache.set(symbol, { data: assetQuote, expiresAt: now + CACHE_TTL_MS });
      if (cache.size > 500) {
        const firstKey = cache.keys().next().value;
        if (firstKey) cache.delete(firstKey);
      }
      results.push(assetQuote);
    } catch (err) {
      console.error(`Failed to fetch quote for ${symbol}:`, err);
      // Skip failed symbols - return partial results
    }
  }

  const response = NextResponse.json(results);
  response.headers.set('Cache-Control', 'public, s-maxage=15, stale-while-revalidate=30');
  return response;
}
