'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ToastContainer } from '@/components/ui/Toast';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { initErrorTracking } from '@/lib/error-tracking';
import { pruneOldData } from '@/lib/storage-monitor';
import { useKeyboardShortcuts } from '@/lib/keyboard-shortcuts';
import { useRewardAnimations } from '@/components/gamification/RewardAnimation';

// Lazy-load non-critical widgets to reduce initial bundle size
const VestorWidget = dynamic(() => import('@/components/mascot/VestorWidget').then(m => ({ default: m.VestorWidget })), { ssr: false });
const CommandPalette = dynamic(() => import('@/components/ui/CommandPalette').then(m => ({ default: m.CommandPalette })), { ssr: false });
const FeedbackWidget = dynamic(() => import('@/components/feedback/FeedbackWidget').then(m => ({ default: m.FeedbackWidget })), { ssr: false });
const InstallPrompt = dynamic(() => import('@/components/pwa/InstallPrompt').then(m => ({ default: m.InstallPrompt })), { ssr: false });
const OfflineIndicator = dynamic(() => import('@/components/pwa/OfflineIndicator').then(m => ({ default: m.OfflineIndicator })), { ssr: false });

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
          },
        },
      }),
  );

  useKeyboardShortcuts();
  const { RewardAnimations } = useRewardAnimations();

  useEffect(() => {
    initErrorTracking();
    pruneOldData();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        {children}
        <RewardAnimations />
        <ToastContainer />
        <VestorWidget />
        <CommandPalette />
        <InstallPrompt />
        <OfflineIndicator />
        <FeedbackWidget />
      </ErrorBoundary>
    </QueryClientProvider>
  );
}
