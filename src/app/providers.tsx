'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { ToastContainer } from '@/components/ui/Toast';
import { VestorWidget } from '@/components/mascot/VestorWidget';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';
import { OfflineIndicator } from '@/components/pwa/OfflineIndicator';
import { FeedbackWidget } from '@/components/feedback/FeedbackWidget';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { initErrorTracking } from '@/lib/error-tracking';
import { pruneOldData } from '@/lib/storage-monitor';
import { useKeyboardShortcuts } from '@/lib/keyboard-shortcuts';
import { useRewardAnimations } from '@/components/gamification/RewardAnimation';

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
