'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

const navItems = [
  { href: '/', label: 'Home', icon: '\u2302' },
  { href: '/simulator', label: 'Free Play', icon: '\u2191' },
  { href: '/scenarios', label: 'Scenarios', icon: '\u25CE' },
  { href: '/leaderboard', label: 'Leaderboard', icon: '\u2655' },
  { href: '/achievements', label: 'Achievements', icon: '\u2605' },
  { href: '/profile', label: 'Profile', icon: '\u263A' },
] as const;

const COLLAPSED_WIDTH = 72;
const EXPANDED_WIDTH = 240;

export function Sidebar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ width: hovered ? EXPANDED_WIDTH : COLLAPSED_WIDTH }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={cn(
        'fixed left-0 top-0 z-50 h-screen',
        'flex flex-col',
        'bg-[#0a0a0f]/80 backdrop-blur-xl',
        'border-r border-[#1a1a2e]',
      )}
    >
      {/* Logo area */}
      <div className="flex h-14 items-center gap-3 overflow-hidden px-5">
        <span className="text-xl text-cyan-400 text-glow-cyan">&#x25C8;</span>
        <motion.span
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="whitespace-nowrap text-sm font-bold tracking-widest text-cyan-400"
        >
          KIND VEST
        </motion.span>
      </div>

      {/* Separator */}
      <div className="mx-4 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      {/* Navigation */}
      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  'group relative flex h-11 items-center gap-3 rounded-lg px-3 transition-colors duration-200',
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-400'
                    : 'text-gray-500 hover:bg-white/5 hover:text-gray-300',
                )}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                <span className="flex w-6 shrink-0 items-center justify-center text-lg">
                  {item.icon}
                </span>

                <motion.span
                  animate={{ opacity: hovered ? 1 : 0 }}
                  transition={{ duration: 0.15 }}
                  className="whitespace-nowrap text-sm font-medium"
                >
                  {item.label}
                </motion.span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom version tag */}
      <div className="px-5 pb-4">
        <motion.span
          animate={{ opacity: hovered ? 0.4 : 0 }}
          transition={{ duration: 0.15 }}
          className="whitespace-nowrap text-[10px] text-gray-600"
        >
          v0.1.0 alpha
        </motion.span>
      </div>
    </motion.aside>
  );
}
