'use client';

import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';

interface ComingSoonProps {
  title: string;
  description?: string;
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <AppShell>
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/5">
            <span className="text-4xl">&#x1F512;</span>
          </div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-sm text-gray-400">
            {description ?? 'This feature is coming in v2.0'}
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-6 py-2 text-sm font-medium text-cyan-400 transition-colors hover:bg-cyan-500/20"
          >
            Go Home
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
