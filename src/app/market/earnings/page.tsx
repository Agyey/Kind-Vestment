'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

interface EarningsEvent {
  symbol: string;
  name: string;
  date: string;
  timing: 'BMO' | 'AMC';
  estimatedEPS: number;
}

function generateEarnings(): EarningsEvent[] {
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() - start.getDay() + 1);

  const companies = [
    { symbol: 'AAPL', name: 'Apple', estimatedEPS: 1.58 },
    { symbol: 'MSFT', name: 'Microsoft', estimatedEPS: 2.82 },
    { symbol: 'GOOGL', name: 'Alphabet', estimatedEPS: 1.51 },
    { symbol: 'AMZN', name: 'Amazon', estimatedEPS: 0.83 },
    { symbol: 'META', name: 'Meta', estimatedEPS: 4.71 },
    { symbol: 'NVDA', name: 'NVIDIA', estimatedEPS: 5.59 },
    { symbol: 'TSLA', name: 'Tesla', estimatedEPS: 0.73 },
    { symbol: 'JPM', name: 'JPMorgan', estimatedEPS: 4.11 },
    { symbol: 'V', name: 'Visa', estimatedEPS: 2.44 },
    { symbol: 'JNJ', name: 'J&J', estimatedEPS: 2.56 },
    { symbol: 'PG', name: 'P&G', estimatedEPS: 1.63 },
    { symbol: 'UNH', name: 'UnitedHealth', estimatedEPS: 6.61 },
    { symbol: 'HD', name: 'Home Depot', estimatedEPS: 3.76 },
    { symbol: 'XOM', name: 'Exxon', estimatedEPS: 2.32 },
    { symbol: 'DIS', name: 'Disney', estimatedEPS: 1.22 },
    { symbol: 'NFLX', name: 'Netflix', estimatedEPS: 4.52 },
    { symbol: 'CRM', name: 'Salesforce', estimatedEPS: 2.26 },
    { symbol: 'AMD', name: 'AMD', estimatedEPS: 0.77 },
    { symbol: 'BA', name: 'Boeing', estimatedEPS: -0.28 },
    { symbol: 'GS', name: 'Goldman Sachs', estimatedEPS: 8.56 },
  ];

  const events: EarningsEvent[] = [];
  companies.forEach((c, i) => {
    const dayOffset = i % 10;
    const weekOffset = Math.floor(i / 10);
    const date = new Date(start);
    date.setDate(date.getDate() + dayOffset + weekOffset * 7);
    if (date.getDay() === 0) date.setDate(date.getDate() + 1);
    if (date.getDay() === 6) date.setDate(date.getDate() + 2);
    events.push({
      ...c,
      date: date.toISOString().split('T')[0],
      timing: i % 2 === 0 ? 'BMO' : 'AMC',
    });
  });

  return events.sort((a, b) => a.date.localeCompare(b.date));
}

const EARNINGS = generateEarnings();
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function EarningsCalendarPage() {
  const [weekOffset, setWeekOffset] = useState(0);

  const weekDates = useMemo(() => {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - start.getDay() + 1 + weekOffset * 7);
    return Array.from({ length: 5 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return d.toISOString().split('T')[0];
    });
  }, [weekOffset]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, EarningsEvent[]> = {};
    weekDates.forEach((d) => { map[d] = []; });
    EARNINGS.forEach((e) => { if (map[e.date]) map[e.date].push(e); });
    return map;
  }, [weekDates]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <h1 className="text-2xl font-bold text-white">Earnings Calendar</h1>
          <p className="text-sm text-gray-400 mt-1">Upcoming earnings reports for popular stocks</p>
        </motion.div>

        <div className="flex items-center justify-between">
          <button onClick={() => setWeekOffset((w) => w - 1)} className="px-3 py-1.5 text-xs text-gray-400 hover:text-gray-200 transition-colors">&larr; Prev Week</button>
          <span className="text-sm text-gray-300">{weekDates[0]} to {weekDates[4]}</span>
          <button onClick={() => setWeekOffset((w) => w + 1)} className="px-3 py-1.5 text-xs text-gray-400 hover:text-gray-200 transition-colors">Next Week &rarr;</button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {weekDates.map((date, i) => (
            <div key={date}>
              <div className="text-center mb-2">
                <p className="text-xs font-semibold text-gray-400">{DAYS[i]}</p>
                <p className="text-[10px] text-gray-500">{new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
              </div>
              <div className="space-y-1 min-h-[100px]">
                {eventsByDate[date]?.map((e) => (
                  <Link key={e.symbol} href={`/stocks/${e.symbol}`}>
                    <Card variant="interactive" size="sm" className="!p-2">
                      <p className="text-xs font-semibold text-white">{e.symbol}</p>
                      <p className="text-[10px] text-gray-500">{e.timing === 'BMO' ? 'Before Open' : 'After Close'}</p>
                      <p className="text-[10px] text-cyan-400">Est: ${e.estimatedEPS.toFixed(2)}</p>
                    </Card>
                  </Link>
                ))}
                {(eventsByDate[date]?.length ?? 0) === 0 && (
                  <p className="text-[10px] text-gray-600 text-center pt-4">No reports</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
