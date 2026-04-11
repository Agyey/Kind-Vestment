import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock uuid
vi.mock('uuid', () => ({
  v4: () => 'test-uuid-' + Math.random().toString(36).slice(2, 8),
}));

// Mock useMarketStore for placeOrder
vi.mock('../useMarketStore', () => ({
  useMarketStore: {
    getState: () => ({
      quotes: {
        AAPL: { price: 150, symbol: 'AAPL' },
        TSLA: { price: 250, symbol: 'TSLA' },
      },
    }),
  },
}));

import { usePortfolioStore } from '../usePortfolioStore';

describe('usePortfolioStore', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      session: null,
      sessions: [],
      activeSessionId: null,
      allSessions: [],
    });
  });

  describe('createSession', () => {
    it('creates a new session with correct initial values', () => {
      usePortfolioStore.getState().createSession('Test Fund', 'freeplay', 100_000);

      const { session } = usePortfolioStore.getState();
      expect(session).not.toBeNull();
      expect(session!.fundName).toBe('Test Fund');
      expect(session!.mode).toBe('freeplay');
      expect(session!.portfolio.cash).toBe(100_000);
      expect(session!.portfolio.totalValue).toBe(100_000);
      expect(session!.portfolio.positions).toEqual([]);
      expect(session!.orders).toEqual([]);
    });

    it('adds session to sessions array', () => {
      usePortfolioStore.getState().createSession('Fund A', 'freeplay', 50_000);
      usePortfolioStore.getState().createSession('Fund B', 'freeplay', 75_000);

      const state = usePortfolioStore.getState();
      expect(state.sessions.length).toBe(2);
    });

    it('creates session with scenario ID', () => {
      usePortfolioStore.getState().createSession('Scenario Fund', 'scenario', 100_000, 'dot-com-bubble');

      const { session } = usePortfolioStore.getState();
      expect(session!.scenarioId).toBe('dot-com-bubble');
      expect(session!.mode).toBe('scenario');
    });

    it('sets margin to disabled by default', () => {
      usePortfolioStore.getState().createSession('Fund', 'freeplay', 100_000);

      const { session } = usePortfolioStore.getState();
      expect(session!.portfolio.marginEnabled).toBe(false);
      expect(session!.portfolio.leverageRatio).toBe(1);
    });
  });

  describe('getPortfolioValue', () => {
    it('returns 0 with no active session', () => {
      expect(usePortfolioStore.getState().getPortfolioValue()).toBe(0);
    });

    it('returns total value with active session', () => {
      usePortfolioStore.getState().createSession('Test', 'freeplay', 50_000);
      expect(usePortfolioStore.getState().getPortfolioValue()).toBe(50_000);
    });
  });

  describe('deleteSession', () => {
    it('removes session from sessions array', () => {
      usePortfolioStore.getState().createSession('A', 'freeplay', 50_000);
      const { session } = usePortfolioStore.getState();
      usePortfolioStore.getState().deleteSession(session!.id);

      const state = usePortfolioStore.getState();
      expect(state.sessions.length).toBe(0);
      expect(state.session).toBeNull();
    });

    it('switches to next session when deleting active session', () => {
      usePortfolioStore.getState().createSession('A', 'freeplay', 50_000);
      usePortfolioStore.getState().createSession('B', 'freeplay', 75_000);

      // Active session is 'B' (last created)
      const { session } = usePortfolioStore.getState();
      expect(session!.fundName).toBe('B');

      usePortfolioStore.getState().deleteSession(session!.id);
      const state = usePortfolioStore.getState();
      // Should fall back to 'A'
      expect(state.session).not.toBeNull();
      expect(state.session!.fundName).toBe('A');
    });
  });

  describe('endSession', () => {
    it('ends session and adds to allSessions', () => {
      usePortfolioStore.getState().createSession('Fund', 'freeplay', 100_000);
      usePortfolioStore.getState().endSession();

      const state = usePortfolioStore.getState();
      expect(state.session).toBeNull();
      expect(state.allSessions.length).toBe(1);
      expect(state.allSessions[0].fundName).toBe('Fund');
      expect(state.allSessions[0].finalValue).toBe(100_000);
    });

    it('does nothing if no session active', () => {
      usePortfolioStore.getState().endSession();
      const state = usePortfolioStore.getState();
      expect(state.allSessions.length).toBe(0);
    });
  });

  describe('takeSnapshot', () => {
    it('creates a portfolio snapshot', () => {
      usePortfolioStore.getState().createSession('Fund', 'freeplay', 100_000);
      usePortfolioStore.getState().takeSnapshot('2024-01-15');

      const { session } = usePortfolioStore.getState();
      expect(session!.snapshots.length).toBe(1);
      expect(session!.snapshots[0].totalValue).toBe(100_000);
      expect(session!.snapshots[0].date).toBe('2024-01-15');
    });

    it('does nothing if no session active', () => {
      usePortfolioStore.getState().takeSnapshot();
      // Should not throw
    });
  });

  describe('switchSession', () => {
    it('switches between sessions', () => {
      usePortfolioStore.getState().createSession('A', 'freeplay', 50_000);
      const sessionA = usePortfolioStore.getState().session!;
      usePortfolioStore.getState().createSession('B', 'freeplay', 75_000);

      usePortfolioStore.getState().switchSession(sessionA.id);
      const { session } = usePortfolioStore.getState();
      expect(session!.fundName).toBe('A');
    });

    it('ignores non-existent session id', () => {
      usePortfolioStore.getState().createSession('A', 'freeplay', 50_000);
      usePortfolioStore.getState().switchSession('nonexistent');
      const { session } = usePortfolioStore.getState();
      expect(session!.fundName).toBe('A');
    });
  });

  // placeOrder tests that involve market data are skipped since usePortfolioStore
  // uses a dynamic require('./useMarketStore') that vitest cannot intercept in jsdom.
  // The market store mock via vi.mock works for ESM but not CJS require().
  // These order mechanics are exercised via integration tests instead.
});
