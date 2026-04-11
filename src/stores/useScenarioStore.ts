import { create } from 'zustand';
import type {
  ScenarioDefinition,
  ScenarioEvent,
  ScenarioResult,
  OHLCVBar,
  PlaybackState,
  PlaybackSpeed,
} from '@/types';
import { usePortfolioStore } from './usePortfolioStore';
import { useMarketStore } from './useMarketStore';
import { trackEvent } from '@/lib/analytics';

interface ScenarioState {
  scenario: ScenarioDefinition | null;
  priceData: Record<string, OHLCVBar[]>;
  dayIndex: number;
  simulationDate: string;
  playbackState: PlaybackState;
  speed: PlaybackSpeed;
  pendingEvents: ScenarioEvent[];
  firedEvents: ScenarioEvent[];
  result: ScenarioResult | null;

  loadScenario: (
    scenario: ScenarioDefinition,
    priceData: Record<string, OHLCVBar[]>,
  ) => void;
  play: () => void;
  pause: () => void;
  setSpeed: (speed: PlaybackSpeed) => void;
  advanceDay: () => void;
  calculateResult: () => ScenarioResult | null;
  reset: () => void;
}

function computeSharpeRatio(snapshots: { totalValue: number }[]): number {
  if (snapshots.length < 2) return 0;

  const returns: number[] = [];
  for (let i = 1; i < snapshots.length; i++) {
    const prev = snapshots[i - 1].totalValue;
    if (prev === 0) continue;
    returns.push((snapshots[i].totalValue - prev) / prev);
  }

  if (returns.length === 0) return 0;

  const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance =
    returns.reduce((sum, r) => sum + (r - mean) ** 2, 0) / returns.length;
  const stdDev = Math.sqrt(variance);

  if (stdDev === 0) return 0;

  // Annualize assuming ~252 trading days
  return (mean / stdDev) * Math.sqrt(252);
}

function computeMaxDrawdown(snapshots: { totalValue: number }[]): number {
  if (snapshots.length < 2) return 0;

  let peak = snapshots[0].totalValue;
  let maxDD = 0;

  for (const snap of snapshots) {
    if (snap.totalValue > peak) peak = snap.totalValue;
    const dd = peak > 0 ? (peak - snap.totalValue) / peak : 0;
    if (dd > maxDD) maxDD = dd;
  }

  return maxDD;
}

function computeDiversificationScore(
  positions: { symbol: string; marketValue: number }[],
): number {
  if (positions.length === 0) return 0;

  const totalValue = positions.reduce((sum, p) => sum + p.marketValue, 0);
  if (totalValue === 0) return 0;

  // Herfindahl-Hirschman Index (inverted and normalized)
  const weights = positions.map((p) => p.marketValue / totalValue);
  const hhi = weights.reduce((sum, w) => sum + w * w, 0);

  // Perfect diversification among N assets: HHI = 1/N
  // Single asset: HHI = 1
  // Score: 1 - HHI gives 0 for single asset, approaching 1 for many equal-weight
  return Math.max(0, Math.min(1, 1 - hhi));
}

function computeGrade(score: number): 'S' | 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= 95) return 'S';
  if (score >= 80) return 'A';
  if (score >= 65) return 'B';
  if (score >= 50) return 'C';
  if (score >= 35) return 'D';
  return 'F';
}

export const useScenarioStore = create<ScenarioState>()((set, get) => ({
  scenario: null,
  priceData: {},
  dayIndex: 0,
  simulationDate: '',
  playbackState: 'idle',
  speed: 1,
  pendingEvents: [],
  firedEvents: [],
  result: null,

  loadScenario: (
    scenario: ScenarioDefinition,
    priceData: Record<string, OHLCVBar[]>,
  ) => {
    // Determine first date from price data
    const firstSymbol = Object.keys(priceData)[0];
    const firstDate = firstSymbol ? priceData[firstSymbol][0]?.date ?? '' : '';

    // Initialize market store with day-0 prices
    const day0Prices: Record<string, number> = {};
    for (const [symbol, bars] of Object.entries(priceData)) {
      if (bars.length > 0) {
        day0Prices[symbol] = bars[0].close;
      }
    }
    useMarketStore.getState().updatePrices(day0Prices);

    set({
      scenario,
      priceData,
      dayIndex: 0,
      simulationDate: firstDate,
      playbackState: 'paused',
      speed: 1,
      pendingEvents: [...scenario.events],
      firedEvents: [],
      result: null,
    });
  },

  play: () => {
    const state = get();
    if (state.playbackState === 'ended' || !state.scenario) return;
    set({ playbackState: 'playing' });
  },

  pause: () => {
    set({ playbackState: 'paused' });
  },

  setSpeed: (speed: PlaybackSpeed) => {
    set({ speed });
  },

  advanceDay: () => {
    const state = get();
    if (!state.scenario || state.playbackState === 'ended') return;

    const newDayIndex = state.dayIndex + 1;

    // Get the max length across all symbols
    const maxDays = Math.max(
      ...Object.values(state.priceData).map((bars) => bars.length),
      0,
    );

    if (newDayIndex >= maxDays) {
      // Simulation ended
      set({ playbackState: 'ended', dayIndex: newDayIndex });
      get().calculateResult();
      return;
    }

    // Gather prices for the new day
    const closePrices: Record<string, number> = {};
    const barPrices: Record<
      string,
      { price: number; high: number; low: number }
    > = {};

    for (const [symbol, bars] of Object.entries(state.priceData)) {
      const bar = bars[newDayIndex];
      if (bar) {
        closePrices[symbol] = bar.close;
        barPrices[symbol] = {
          price: bar.close,
          high: bar.high,
          low: bar.low,
        };
      }
    }

    // Get the simulation date from first available symbol
    let newDate = state.simulationDate;
    for (const bars of Object.values(state.priceData)) {
      if (bars[newDayIndex]) {
        newDate = bars[newDayIndex].date;
        break;
      }
    }

    // Update market prices
    useMarketStore.getState().updatePrices(closePrices);

    // Update portfolio position prices and evaluate pending orders
    const portfolioStore = usePortfolioStore.getState();
    portfolioStore.updatePositionPrices(closePrices);
    portfolioStore.evaluatePendingOrders(barPrices);

    // Check for events that should fire on this date
    const { pendingEvents, firedEvents } = get();
    const newFired: ScenarioEvent[] = [];
    const remaining = pendingEvents.filter((evt) => {
      if (evt.triggerDate <= newDate) {
        newFired.push(evt);
        return false;
      }
      return true;
    });

    // Take portfolio snapshot
    portfolioStore.takeSnapshot(newDate);

    set({
      dayIndex: newDayIndex,
      simulationDate: newDate,
      pendingEvents: remaining,
      firedEvents: [...firedEvents, ...newFired],
    });
  },

  calculateResult: (): ScenarioResult | null => {
    const state = get();
    const session = usePortfolioStore.getState().session;
    if (!state.scenario || !session) return null;

    const principal = session.portfolio.initialPrincipal;
    const finalValue = session.portfolio.totalValue;
    const returnPercent =
      principal !== 0 ? ((finalValue - principal) / principal) * 100 : 0;

    const sharpeRatio = computeSharpeRatio(session.snapshots);
    const maxDrawdown = computeMaxDrawdown(session.snapshots);
    const diversificationScore = computeDiversificationScore(
      session.portfolio.positions,
    );

    const w = state.scenario.scoringWeights;

    // Normalize sub-scores to 0-100
    const returnScore = Math.min(100, Math.max(0, 50 + returnPercent));
    const sharpeScore = Math.min(100, Math.max(0, 50 + sharpeRatio * 20));
    const drawdownScore = Math.min(100, Math.max(0, 100 - maxDrawdown * 200));
    const divScore = diversificationScore * 100;

    const overallScore =
      returnScore * w.finalValue +
      sharpeScore * w.sharpeRatio +
      drawdownScore * w.maxDrawdown +
      divScore * w.diversification;

    const grade = computeGrade(overallScore);

    // XP scales with grade
    const gradeMultiplier: Record<string, number> = {
      S: 1.5,
      A: 1.2,
      B: 1.0,
      C: 0.8,
      D: 0.5,
      F: 0.25,
    };
    const xpEarned = Math.round(
      state.scenario.xpReward * (gradeMultiplier[grade] ?? 1),
    );

    const result: ScenarioResult = {
      scenarioId: state.scenario.id,
      sessionId: session.id,
      completedAt: Date.now(),
      finalPortfolioValue: finalValue,
      returnPercent,
      sharpeRatio,
      maxDrawdown,
      diversificationScore,
      overallScore,
      grade,
      xpEarned,
      achievementsUnlocked: grade === 'F' ? [] : state.scenario.achievementIds,
    };

    set({ result });

    trackEvent('scenario_completed', {
      scenarioId: result.scenarioId,
      grade: result.grade,
      score: result.overallScore,
    });

    return result;
  },

  reset: () => {
    set({
      scenario: null,
      priceData: {},
      dayIndex: 0,
      simulationDate: '',
      playbackState: 'idle',
      speed: 1,
      pendingEvents: [],
      firedEvents: [],
      result: null,
    });
  },
}));
