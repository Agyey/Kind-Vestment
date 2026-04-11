// E12-S04: Analytics — event tracking, ready for PostHog/Mixpanel integration

import { useEffect } from 'react';

type EventProperties = Record<string, string | number | boolean | null | undefined>;

const isDev = process.env.NODE_ENV === 'development';

/**
 * Track a named event with optional properties.
 * In development: logs to console.
 * In production: no-op (swap in PostHog/Mixpanel/Amplitude here).
 */
export function trackEvent(name: string, properties?: EventProperties): void {
  if (isDev) {
    console.log(
      `%c[Analytics] ${name}`,
      'color: #22d3ee; font-weight: bold;',
      properties ?? '',
    );
  }
  // Production integration point:
  // posthog.capture(name, properties);
  // mixpanel.track(name, properties);
}

// ---- Pre-defined event helpers ----

export function trackPageView(path: string): void {
  trackEvent('page_view', { path });
}

export function trackTrade(symbol: string, side: string, quantity: number, price: number): void {
  trackEvent('trade_executed', { symbol, side, quantity, price });
}

export function trackScenarioStarted(scenarioId: string, difficulty: string): void {
  trackEvent('scenario_started', { scenarioId, difficulty });
}

export function trackScenarioCompleted(scenarioId: string, grade: string, pnl: number): void {
  trackEvent('scenario_completed', { scenarioId, grade, pnl });
}

export function trackLessonCompleted(lessonId: string): void {
  trackEvent('lesson_completed', { lessonId });
}

export function trackAchievementUnlocked(achievementId: string, name: string): void {
  trackEvent('achievement_unlocked', { achievementId, name });
}

export function trackLevelUp(newLevel: number, totalXP: number): void {
  trackEvent('level_up', { newLevel, totalXP });
}

export function trackDuelStarted(opponentId: string): void {
  trackEvent('duel_started', { opponentId });
}

export function trackLeagueJoined(leagueId: string): void {
  trackEvent('league_joined', { leagueId });
}

/**
 * Hook to track page views on route change.
 * Uses the current pathname.
 */
export function usePageView(): void {
  useEffect(() => {
    trackPageView(window.location.pathname);
  }, []);
}
