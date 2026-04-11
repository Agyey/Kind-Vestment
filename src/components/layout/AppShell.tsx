'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';
import { cn } from '@/lib/cn';

interface AppShellProps {
  children: React.ReactNode;
}

/** Breakpoint matching Tailwind lg (1024px) */
const LG_BREAKPOINT = 1024;

export function AppShell({ children }: AppShellProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function check() {
      setIsMobile(window.innerWidth < LG_BREAKPOINT);
    }
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="relative min-h-screen bg-grid">
      {/* Desktop sidebar (hidden on mobile via Sidebar's own lg:flex) */}
      <Sidebar />

      <TopBar />

      {/* Main content: desktop gets left padding for sidebar, mobile gets bottom padding for tab bar */}
      <main
        className={cn(
          'pt-14 transition-[padding] duration-300',
          isMobile
            ? 'pb-[calc(4rem+env(safe-area-inset-bottom))] pl-0'
            : 'lg:pl-[72px] pb-0',
        )}
      >
        <div className="min-h-[calc(100vh-3.5rem)]">
          {children}
        </div>
      </main>

      {/* Mobile bottom tab bar (hidden on desktop via BottomNav's own lg:hidden) */}
      <BottomNav />
    </div>
  );
}
