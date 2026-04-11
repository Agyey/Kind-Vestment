import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock uuid
vi.mock('uuid', () => ({
  v4: () => 'test-uuid-' + Math.random().toString(36).slice(2, 8),
}));

// Mock analytics
vi.mock('@/lib/analytics', () => ({
  trackEvent: vi.fn(),
  trackTrade: vi.fn(),
  trackAchievementUnlocked: vi.fn(),
}));

// Mock useMarketStore
vi.mock('../useMarketStore', () => ({
  useMarketStore: {
    getState: () => ({
      quotes: {},
      updatePrices: vi.fn(),
    }),
  },
}));

// Mock usePortfolioStore
const mockUpdatePositionPrices = vi.fn();
const mockEvaluatePendingOrders = vi.fn();
const mockTakeSnapshot = vi.fn();

vi.mock('../usePortfolioStore', () => ({
  usePortfolioStore: {
    getState: () => ({
      session: {
        id: 'test-session',
        portfolio: {
          initialPrincipal: 100_000,
          totalValue: 110_000,
          positions: [
            { symbol: 'AAPL', marketValue: 5000, assetType: 'stock' },
            { symbol: 'TSLA', marketValue: 5000, assetType: 'stock' },
          ],
        },
        snapshots: [
          { totalValue: 100_000 },
          { totalValue: 102_000 },
          { totalValue: 105_000 },
          { totalValue: 103_000 },
          { totalValue: 110_000 },
        ],
      },
      updatePositionPrices: mockUpdatePositionPrices,
      evaluatePendingOrders: mockEvaluatePendingOrders,
      takeSnapshot: mockTakeSnapshot,
    }),
  },
}));

import { useScenarioStore } from '../useScenarioStore';
import type { ScenarioDefinition, OHLCVBar } from '@/types';

function makeBar(date: string, close: number, high?: number, low?: number): OHLCVBar {
  return {
    date,
    open: close,
    high: high ?? close + 2,
    low: low ?? close - 2,
    close,
    volume: 1_000_000,
  };
}

function createTestScenario(): ScenarioDefinition {
  return {
    id: 'test-scenario',
    title: 'Test Scenario',
    description: 'A test scenario',
    difficulty: 'easy',
    category: 'tutorial',
    symbols: ['AAPL'],
    principal: 100_000,
    events: [
      {
        id: 'evt-1',
        triggerDate: '2024-01-03',
        title: 'Market Event',
        description: 'Something happened',
        impact: 'neutral',
      },
    ],
    scoringWeights: {
      finalValue: 0.4,
      sharpeRatio: 0.3,
      maxDrawdown: 0.2,
      diversification: 0.1,
    },
    xpReward: 200,
    achievementIds: ['first-scenario'],
    durationDays: 5,
    thumbnailUrl: '',
  };
}

function createTestPriceData(): Record<string, OHLCVBar[]> {
  return {
    AAPL: [
      makeBar('2024-01-01', 150),
      makeBar('2024-01-02', 152),
      makeBar('2024-01-03', 155),
      makeBar('2024-01-04', 148),
      makeBar('2024-01-05', 160),
    ],
  };
}

describe('useScenarioStore', () => {
  beforeEach(() => {
    useScenarioStore.setState({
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
    vi.clearAllMocks();
  });

  // ----- loadScenario -----
  describe('loadScenario', () => {
    it('sets correct initial state — dayIndex 0, paused', () => {
      const scenario = createTestScenario();
      const priceData = createTestPriceData();

      useScenarioStore.getState().loadScenario(scenario, priceData);

      const state = useScenarioStore.getState();
      expect(state.scenario).toBe(scenario);
      expect(state.dayIndex).toBe(0);
      expect(state.playbackState).toBe('paused');
      expect(state.simulationDate).toBe('2024-01-01');
      expect(state.pendingEvents.length).toBe(1);
      expect(state.firedEvents.length).toBe(0);
      expect(state.result).toBeNull();
    });
  });

  // ----- advanceDay -----
  describe('advanceDay', () => {
    it('increments dayIndex and updates date', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      useScenarioStore.getState().advanceDay();

      const state = useScenarioStore.getState();
      expect(state.dayIndex).toBe(1);
      expect(state.simulationDate).toBe('2024-01-02');
    });

    it('fires events when triggerDate matches', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      // Advance to day 1 (Jan 2) — no event
      useScenarioStore.getState().advanceDay();
      expect(useScenarioStore.getState().firedEvents.length).toBe(0);

      // Advance to day 2 (Jan 3) — event triggers (triggerDate is 2024-01-03)
      useScenarioStore.getState().advanceDay();
      const state = useScenarioStore.getState();
      expect(state.firedEvents.length).toBe(1);
      expect(state.firedEvents[0].id).toBe('evt-1');
      expect(state.pendingEvents.length).toBe(0);
    });

    it('ends simulation when data exhausted', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      // 5 bars, so advancing 5 times should end (index goes from 0 to 5 which is >= length)
      for (let i = 0; i < 5; i++) {
        useScenarioStore.getState().advanceDay();
      }

      const state = useScenarioStore.getState();
      expect(state.playbackState).toBe('ended');
    });
  });

  // ----- calculateResult -----
  describe('calculateResult', () => {
    it('produces a result with grade based on score', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());

      const result = useScenarioStore.getState().calculateResult();

      expect(result).not.toBeNull();
      expect(result!.scenarioId).toBe('test-scenario');
      expect(result!.returnPercent).toBe(10); // (110k - 100k) / 100k * 100
      expect(typeof result!.grade).toBe('string');
      expect(['S', 'A', 'B', 'C', 'D', 'F']).toContain(result!.grade);
      expect(result!.xpEarned).toBeGreaterThan(0);
    });

    it('computes Sharpe ratio correctly for simple cases', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());

      const result = useScenarioStore.getState().calculateResult();
      expect(result).not.toBeNull();
      // With the mocked snapshots (100k, 102k, 105k, 103k, 110k) there are real returns
      // Sharpe should be a finite number
      expect(Number.isFinite(result!.sharpeRatio)).toBe(true);
    });
  });

  // ----- reset -----
  describe('reset', () => {
    it('clears all state', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      useScenarioStore.getState().advanceDay();
      useScenarioStore.getState().reset();

      const state = useScenarioStore.getState();
      expect(state.scenario).toBeNull();
      expect(state.priceData).toEqual({});
      expect(state.dayIndex).toBe(0);
      expect(state.simulationDate).toBe('');
      expect(state.playbackState).toBe('idle');
      expect(state.pendingEvents).toEqual([]);
      expect(state.firedEvents).toEqual([]);
      expect(state.result).toBeNull();
    });
  });

  // ----- play/pause -----
  describe('play/pause toggle', () => {
    it('play sets playbackState to playing', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      useScenarioStore.getState().play();
      expect(useScenarioStore.getState().playbackState).toBe('playing');
    });

    it('pause sets playbackState to paused', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      useScenarioStore.getState().play();
      useScenarioStore.getState().pause();
      expect(useScenarioStore.getState().playbackState).toBe('paused');
    });

    it('play does nothing when ended', () => {
      useScenarioStore.getState().loadScenario(createTestScenario(), createTestPriceData());
      // End the simulation
      for (let i = 0; i < 5; i++) {
        useScenarioStore.getState().advanceDay();
      }
      useScenarioStore.getState().play();
      expect(useScenarioStore.getState().playbackState).toBe('ended');
    });
  });
});
