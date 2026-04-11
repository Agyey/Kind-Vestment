'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { getTrackedErrors } from '@/lib/error-tracking';
import { BUNDLE_BUDGETS } from '@/lib/bundle-budget';

// All known routes in the app
const APP_ROUTES = [
  { path: '/', label: 'Dashboard' },
  { path: '/simulator', label: 'Simulator' },
  { path: '/market', label: 'Market' },
  { path: '/stocks/[symbol]', label: 'Stock Detail' },
  { path: '/scenarios', label: 'Scenarios' },
  { path: '/watchlists', label: 'Watchlists' },
  { path: '/leaderboard', label: 'Leaderboard' },
  { path: '/achievements', label: 'Achievements' },
  { path: '/profile', label: 'Profile' },
  { path: '/settings', label: 'Settings' },
  { path: '/social', label: 'Social' },
  { path: '/screener', label: 'Screener' },
  { path: '/tools', label: 'Tools' },
  { path: '/alerts', label: 'Alerts' },
  { path: '/notifications', label: 'Notifications' },
  { path: '/replay', label: 'Replay' },
  { path: '/dev', label: 'Dev Tools' },
  { path: '/dev/health', label: 'Health Dashboard' },
  { path: '/api/market/[endpoint]', label: 'Market API' },
  { path: '/api/scenarios/[endpoint]', label: 'Scenarios API' },
  { path: '/api/trade/[endpoint]', label: 'Trade API' },
];

// Zustand store keys in localStorage
const STORE_KEYS = [
  'kind-invest-portfolio',
  'kind-invest-player',
  'kind-invest-watchlist',
  'kind-invest-education',
  'kind-invest-theme',
  'kind-invest-alerts',
  'kind-invest-notifications',
  'kind-invest-coach',
  'kind-invest-social',
  'kind-invest-league',
];

interface StoreInfo {
  key: string;
  sizeBytes: number;
  exists: boolean;
}

function getStoreSizes(): StoreInfo[] {
  if (typeof localStorage === 'undefined') return [];
  return STORE_KEYS.map((key) => {
    const data = localStorage.getItem(key);
    return {
      key,
      sizeBytes: data ? new Blob([data]).size : 0,
      exists: data !== null,
    };
  });
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function StatusDot({ status }: { status: 'ok' | 'warn' | 'error' }) {
  return (
    <span
      className={cn(
        'inline-block h-2 w-2 rounded-full',
        status === 'ok' && 'bg-green-500',
        status === 'warn' && 'bg-yellow-500',
        status === 'error' && 'bg-red-500',
      )}
    />
  );
}

export default function HealthDashboard() {
  const [stores, setStores] = useState<StoreInfo[]>([]);
  const [errors, setErrors] = useState<ReturnType<typeof getTrackedErrors>>([]);
  const [totalStorage, setTotalStorage] = useState(0);

  useEffect(() => {
    const storeData = getStoreSizes();
    setStores(storeData);
    setTotalStorage(storeData.reduce((sum, s) => sum + s.sizeBytes, 0));
    setErrors(getTrackedErrors());
  }, []);

  const buildInfo = {
    version: process.env.npm_package_version ?? '0.1.0',
    nodeEnv: process.env.NODE_ENV ?? 'unknown',
    buildDate: new Date().toISOString().slice(0, 10),
    nextVersion: '16.2.3',
    reactVersion: '19.2.4',
  };

  return (
    <div className="min-h-screen bg-background p-6 space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">App Health Dashboard</h1>
        <p className="text-white/50 text-sm">System status, storage, and diagnostics.</p>
      </div>

      {/* Build Info */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">Build Info</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(buildInfo).map(([key, value]) => (
            <div key={key}>
              <p className="text-[10px] text-white/30 uppercase tracking-wider">{key}</p>
              <p className="text-sm text-white font-mono">{value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Route List */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">
          Routes ({APP_ROUTES.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {APP_ROUTES.map((route) => (
            <div
              key={route.path}
              className="flex items-center gap-2 rounded-lg px-3 py-2 bg-white/5"
            >
              <StatusDot status="ok" />
              <span className="text-xs font-mono text-white/70">{route.path}</span>
              <span className="text-[10px] text-white/30 ml-auto">{route.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Store Sizes */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">
          LocalStorage Usage ({formatBytes(totalStorage)} total)
        </h2>
        <div className="space-y-2">
          {stores.map((store) => (
            <div
              key={store.key}
              className="flex items-center gap-3 rounded-lg px-3 py-2 bg-white/5"
            >
              <StatusDot status={store.exists ? (store.sizeBytes > 500_000 ? 'warn' : 'ok') : 'error'} />
              <span className="text-xs font-mono text-white/70 flex-1">{store.key}</span>
              <span className="text-xs text-white/40">
                {store.exists ? formatBytes(store.sizeBytes) : 'empty'}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Bundle Budgets */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">Bundle Budgets</h2>
        <div className="space-y-2">
          {BUNDLE_BUDGETS.map((budget) => (
            <div
              key={budget.label}
              className="flex items-center gap-3 rounded-lg px-3 py-2 bg-white/5"
            >
              <StatusDot status="ok" />
              <span className="text-xs text-white/70 flex-1">{budget.label}</span>
              <span className="text-xs text-white/40 font-mono">{budget.maxHuman}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance Metrics */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">Performance Metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['LCP', 'FID', 'CLS', 'TTFB', 'INP'].map((metric) => (
            <div key={metric} className="text-center p-3 rounded-lg bg-white/5">
              <p className="text-xs text-white/30 uppercase">{metric}</p>
              <p className="text-lg font-mono text-white/50 mt-1">--</p>
              <p className="text-[10px] text-white/20">awaiting data</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-white/20 mt-3">
          Metrics populate after web-vitals reports. Check console for live values.
        </p>
      </Card>

      {/* Error Log */}
      <Card className="p-6">
        <h2 className="text-sm font-semibold text-cyan-400 mb-4">
          Error Log ({errors.length} errors this session)
        </h2>
        {errors.length === 0 ? (
          <p className="text-sm text-white/30">No errors recorded this session.</p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {errors.map((err, i) => (
              <div key={i} className="rounded-lg bg-red-500/5 border border-red-500/10 p-3">
                <p className="text-xs text-red-400 font-mono">{err.message}</p>
                <p className="text-[10px] text-white/30 mt-1">
                  {new Date(err.timestamp).toLocaleTimeString()} | {err.page ?? 'unknown page'}
                  {err.context && ` | ${err.context}`}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
