'use client';

import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative min-h-screen bg-grid">
      {/* Desktop sidebar (hidden on mobile via Sidebar's own lg:flex) */}
      <Sidebar />

      <TopBar />

      {/* Main content: desktop gets left padding for sidebar, mobile gets bottom padding for tab bar */}
      <main className="pt-14 lg:pl-[72px] pb-16 lg:pb-0">
        <div className="min-h-[calc(100vh-3.5rem)]">
          {children}
        </div>
      </main>

      {/* Mobile bottom tab bar (hidden on desktop via BottomNav's own lg:hidden) */}
      <BottomNav />
    </div>
  );
}
