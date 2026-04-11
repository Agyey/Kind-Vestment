'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';

interface NavTab {
  href: string;
  label: string;
  /** Outline icon (inactive) */
  icon: string;
  /** Filled icon (active) */
  iconActive: string;
}

const tabs: NavTab[] = [
  { href: '/', label: 'Home', icon: '\u2302', iconActive: '\u2302' },
  { href: '/simulator', label: 'Trade', icon: '\u2191', iconActive: '\u2191' },
  { href: '/scenarios', label: 'Scenarios', icon: '\u25CE', iconActive: '\u25C9' },
  { href: '/leaderboard', label: 'Social', icon: '\u2655', iconActive: '\u2655' },
  { href: '/profile', label: 'Profile', icon: '\u263A', iconActive: '\u263B' },
];

interface BadgeMap {
  [href: string]: number;
}

interface BottomNavProps {
  badges?: BadgeMap;
}

export function BottomNav({ badges = {} }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50',
        'flex items-end justify-around',
        'h-16 pb-[env(safe-area-inset-bottom)]',
        'bg-[#0a0a0f]/95 backdrop-blur-xl',
        'border-t border-[#1a1a2e]',
        'lg:hidden',
      )}
    >
      {tabs.map((tab) => {
        const isActive =
          tab.href === '/'
            ? pathname === '/'
            : pathname.startsWith(tab.href);

        const badge = badges[tab.href];

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2',
              isActive ? 'text-cyan-400' : 'text-gray-500',
            )}
          >
            <span className="text-2xl leading-none">
              {isActive ? tab.iconActive : tab.icon}
            </span>
            <span className="text-[10px] leading-tight font-medium">
              {tab.label}
            </span>

            {/* Badge */}
            {badge != null && badge > 0 && (
              <span
                className={cn(
                  'absolute top-1 right-1/4',
                  'flex h-4 min-w-4 items-center justify-center rounded-full',
                  'bg-red-500 px-1 text-[9px] font-bold text-white',
                )}
              >
                {badge > 99 ? '99+' : badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
