'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { ToastContainer } from '@/components/ui/Toast';
import { VestorWidget } from '@/components/mascot/VestorWidget';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';
import { OfflineIndicator } from '@/components/pwa/OfflineIndicator';
import { FeedbackWidget } from '@/components/feedback/FeedbackWidget';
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

  return (
    <QueryClientProvider client={queryClient}>
      <>
        {children}
        <RewardAnimations />
        <ToastContainer />
        <VestorWidget />
        <CommandPalette />
        <InstallPrompt />
        <OfflineIndicator />
        <FeedbackWidget />
      </>
    </QueryClientProvider>
  );
}
