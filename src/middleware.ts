import { NextResponse, type NextRequest } from 'next/server';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'DELETE', 'PATCH']);

function isDev(): boolean {
  return process.env.NODE_ENV === 'development';
}

export function middleware(request: NextRequest) {
  const { method } = request;

  // Only check mutating requests
  if (!MUTATING_METHODS.has(method)) {
    return NextResponse.next();
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');

  // In development, allow localhost origins
  if (isDev()) {
    if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return NextResponse.next();
    }
  }

  // No origin header on a mutating request is suspicious — block it
  if (!origin) {
    return NextResponse.json(
      { error: 'Forbidden: missing Origin header' },
      { status: 403 },
    );
  }

  // Extract hostname from origin
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return NextResponse.json(
      { error: 'Forbidden: malformed Origin header' },
      { status: 403 },
    );
  }

  // Compare origin host with the request host
  if (host && originHost !== host) {
    return NextResponse.json(
      { error: 'Forbidden: cross-origin request blocked' },
      { status: 403 },
    );
  }

  return NextResponse.next();
}

export const config = {
  // Run on API routes and server actions, skip static assets
  matcher: ['/api/:path*', '/((?!_next/static|_next/image|favicon.ico).*)'],
};
