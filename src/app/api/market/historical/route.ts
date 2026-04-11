import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import { OHLCVBar } from '@/types';

// Aggressive cache for historical data - 24 hours
const cache = new Map<string, { data: OHLCVBar[]; expiresAt: number }>();
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const interval = (searchParams.get('interval') ?? '1d') as
    | '1d'
    | '1wk'
    | '1mo'
    | '5m'
    | '15m'
    | '1h';

  if (!symbol) {
    return NextResponse.json(
      { error: 'Missing required query parameter: symbol' },
      { status: 400 },
    );
  }

  if (!from) {
    return NextResponse.json(
      { error: 'Missing required query parameter: from' },
      { status: 400 },
    );
  }

  const fromDate = from;
  const toDate = to ?? new Date().toISOString().split('T')[0];

  const cacheKey = `${symbol.toUpperCase()}:${fromDate}:${toDate}:${interval}`;
  const now = Date.now();

  // Check cache
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return NextResponse.json(cached.data);
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = await yahooFinance.chart(symbol.toUpperCase(), {
      period1: fromDate,
      period2: toDate,
      interval,
    });

    const quotes = result?.quotes ?? result?.indicators?.quote?.[0] ?? [];
    const timestamps = result?.timestamp ?? [];

    let bars: OHLCVBar[];
    if (Array.isArray(quotes) && quotes.length > 0 && quotes[0]?.date) {
      bars = quotes.map((q: Record<string, unknown>) => ({
        date:
          q.date instanceof Date
            ? q.date.toISOString().split('T')[0]
            : String(q.date),
        open: Number(q.open ?? 0),
        high: Number(q.high ?? 0),
        low: Number(q.low ?? 0),
        close: Number(q.close ?? 0),
        volume: Number(q.volume ?? 0),
      }));
    } else if (timestamps.length > 0) {
      bars = timestamps.map((ts: number, i: number) => ({
        date: new Date(ts * 1000).toISOString().split('T')[0],
        open: Number(quotes?.open?.[i] ?? 0),
        high: Number(quotes?.high?.[i] ?? 0),
        low: Number(quotes?.low?.[i] ?? 0),
        close: Number(quotes?.close?.[i] ?? 0),
        volume: Number(quotes?.volume?.[i] ?? 0),
      }));
    } else {
      bars = [];
    }

    cache.set(cacheKey, { data: bars, expiresAt: now + CACHE_TTL_MS });

    return NextResponse.json(bars);
  } catch (err) {
    console.error(`Historical data fetch failed for ${symbol}:`, err);
    return NextResponse.json(
      { error: `Failed to fetch historical data for ${symbol}` },
      { status: 500 },
    );
  }
}
