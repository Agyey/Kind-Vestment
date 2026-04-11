import { NextResponse } from 'next/server';
import { SCENARIOS } from '@/data/scenarios';

export async function GET() {
  return NextResponse.json(SCENARIOS);
}
