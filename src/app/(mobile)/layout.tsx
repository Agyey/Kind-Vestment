'use client';

import { BottomNav } from '@/components/layout/BottomNav';

interface MobileLayoutProps {
  children: React.ReactNode;
}

/**
 * Mobile-optimized layout variant.
 * - No sidebar, relies on BottomNav for navigation
 * - Proper safe area handling for notch devices
 * - Status bar color integration via meta tag (set in root layout)
 */
export default function MobileLayout({ children }: MobileLayoutProps) {
  return (
    <div className="relative min-h-screen bg-grid">
      {/* Main content with safe area padding */}
      <main
        className="pb-[calc(4rem+env(safe-area-inset-bottom))]"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          paddingLeft: 'env(safe-area-inset-left, 0px)',
          paddingRight: 'env(safe-area-inset-right, 0px)',
        }}
      >
        <div className="min-h-[100dvh]">{children}</div>
      </main>

      {/* Mobile bottom navigation */}
      <BottomNav />
    </div>
  );
}
