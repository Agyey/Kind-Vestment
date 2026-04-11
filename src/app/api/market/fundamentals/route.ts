import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import type { StockFundamentals, MarketCapCategory } from '@/types';
import { rateLimit } from '../../middleware-helpers';

const cache = new Map<string, { data: StockFundamentals; expiresAt: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

function categorizeMarketCap(cap: number | null): MarketCapCategory | null {
  if (!cap) return null;
  if (cap < 300_000_000) return 'Micro';
  if (cap < 2_000_000_000) return 'Small';
  if (cap < 10_000_000_000) return 'Mid';
  if (cap < 200_000_000_000) return 'Large';
  return 'Mega';
}

export async function GET(request: Request) {
  const rateLimitResult = rateLimit(request, 'fundamentals', 20, 60_000);
  if (rateLimitResult) return rateLimitResult;

  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return NextResponse.json({ error: 'Missing symbol parameter' }, { status: 400 });
  }

  const SYMBOL_REGEX = /^[A-Z0-9.\-=^]{1,12}$/;
  if (!SYMBOL_REGEX.test(symbol.toUpperCase())) {
    return NextResponse.json({ error: 'Invalid symbol format' }, { status: 400 });
  }

  const upper = symbol.toUpperCase();
  const now = Date.now();
  const cached = cache.get(upper);
  if (cached && cached.expiresAt > now) {
    return NextResponse.json(cached.data);
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = await yahooFinance.quoteSummary(upper, {
      modules: ['summaryDetail', 'financialData', 'defaultKeyStatistics', 'assetProfile'],
    });

    const sd = result?.summaryDetail ?? {};
    const fd = result?.financialData ?? {};
    const ks = result?.defaultKeyStatistics ?? {};
    const ap = result?.assetProfile ?? {};

    const marketCap = sd.marketCap ?? ks.marketCap ?? null;

    const fundamentals: StockFundamentals = {
      symbol: upper,
      peRatio: sd.trailingPE ?? ks.trailingPE ?? null,
      forwardPE: sd.forwardPE ?? ks.forwardPE ?? null,
      eps: ks.trailingEps ?? null,
      marketCap,
      marketCapCategory: categorizeMarketCap(marketCap),
      dividendYield: sd.dividendYield ?? null,
      fiftyTwoWeekHigh: sd.fiftyTwoWeekHigh ?? null,
      fiftyTwoWeekLow: sd.fiftyTwoWeekLow ?? null,
      beta: sd.beta ?? ks.beta ?? null,
      sector: ap.sector ?? null,
      industry: ap.industry ?? null,
      revenueGrowth: fd.revenueGrowth ?? null,
      profitMargin: fd.profitMargins ?? null,
      debtToEquity: fd.debtToEquity ?? null,
      returnOnEquity: fd.returnOnEquity ?? null,
    };

    cache.set(upper, { data: fundamentals, expiresAt: now + CACHE_TTL_MS });
    if (cache.size > 500) {
      const firstKey = cache.keys().next().value;
      if (firstKey) cache.delete(firstKey);
    }

    const response = NextResponse.json(fundamentals);
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response;
  } catch (err) {
    console.error(`Fundamentals fetch failed for ${symbol}:`, err);
    return NextResponse.json({ error: `Failed to fetch fundamentals for ${symbol}` }, { status: 500 });
  }
}
