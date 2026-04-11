import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';
import { rateLimit } from '../../middleware-helpers';

interface ValidateRequest {
  symbol: string;
  side: 'buy' | 'sell';
  type: 'market' | 'limit' | 'stop' | 'stop_limit';
  quantity: number;
  limitPrice?: number;
  currentPrice: number;
}

interface ValidateResponse {
  valid: boolean;
  serverPrice: number;
  reason?: string;
}

const PRICE_TOLERANCE = 0.02; // 2%

export async function POST(request: Request) {
  const rateLimitResult = rateLimit(request, 'trade', 30, 60_000);
  if (rateLimitResult) return rateLimitResult;

  try {
    const body = (await request.json()) as ValidateRequest;
    const { symbol, side, type, quantity, limitPrice, currentPrice } = body;

    // Basic validations
    if (!symbol || typeof symbol !== 'string') {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Missing or invalid symbol' },
        { status: 400 },
      );
    }

    if (!['buy', 'sell'].includes(side)) {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Invalid order side' },
        { status: 400 },
      );
    }

    if (!['market', 'limit', 'stop', 'stop_limit'].includes(type)) {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Invalid order type' },
        { status: 400 },
      );
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Quantity must be greater than 0' },
        { status: 400 },
      );
    }

    if (typeof currentPrice !== 'number' || currentPrice <= 0) {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Invalid client price' },
        { status: 400 },
      );
    }

    // Fetch live price from yahoo-finance2
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let quote: any;
    try {
      quote = await yahooFinance.quote(symbol.toUpperCase());
    } catch {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: `Unable to fetch live price for ${symbol}` },
        { status: 422 },
      );
    }

    const serverPrice: number = quote?.regularMarketPrice ?? 0;
    if (serverPrice <= 0) {
      return NextResponse.json<ValidateResponse>(
        { valid: false, serverPrice: 0, reason: 'Server could not determine live price' },
        { status: 422 },
      );
    }

    // Price deviation check
    const deviation = Math.abs(currentPrice - serverPrice) / serverPrice;
    if (deviation > PRICE_TOLERANCE) {
      return NextResponse.json<ValidateResponse>({
        valid: false,
        serverPrice,
        reason: `Price deviation too large: client=${currentPrice.toFixed(2)}, server=${serverPrice.toFixed(2)} (${(deviation * 100).toFixed(1)}% > ${PRICE_TOLERANCE * 100}% tolerance)`,
      });
    }

    return NextResponse.json<ValidateResponse>({
      valid: true,
      serverPrice,
    });
  } catch (err) {
    console.error('Trade validation error:', err);
    return NextResponse.json<ValidateResponse>(
      { valid: false, serverPrice: 0, reason: 'Internal validation error' },
      { status: 500 },
    );
  }
}

/**
 * Client-side helper to call the validation endpoint.
 * Usage: const result = await validateTrade({ symbol: 'AAPL', ... });
 */
export async function validateTrade(params: ValidateRequest): Promise<ValidateResponse> {
  const res = await fetch('/api/trade/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return res.json();
}
