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

// Mock useMarketStore — needed for ESM import in the store module
vi.mock('../useMarketStore', () => ({
  useMarketStore: {
    getState: () => ({
      quotes: {
        AAPL: { price: 150, symbol: 'AAPL' },
        TSLA: { price: 250, symbol: 'TSLA' },
        MSFT: { price: 400, symbol: 'MSFT' },
        GOOG: { price: 175, symbol: 'GOOG' },
      },
      updatePrices: vi.fn(),
    }),
  },
}));

import { usePortfolioStore } from '../usePortfolioStore';
import type { SimulatorSession, Order, Position } from '@/types';

function createSession(name = 'Test Fund', cash = 100_000) {
  usePortfolioStore.getState().createSession(name, 'freeplay', cash);
}

function makePosition(overrides: Partial<Position> = {}): Position {
  return {
    symbol: 'AAPL',
    name: 'Apple',
    assetType: 'stock',
    quantity: 10,
    averageCostBasis: 150,
    currentPrice: 150,
    marketValue: 1500,
    unrealizedPnL: 0,
    unrealizedPnLPercent: 0,
    ...overrides,
  };
}

function makePendingOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-' + Math.random().toString(36).slice(2, 8),
    symbol: 'AAPL',
    name: 'Apple',
    side: 'buy',
    type: 'market',
    quantity: 10,
    status: 'pending',
    filledQuantity: 0,
    createdAt: Date.now(),
    sessionId: 'test-session',
    ...overrides,
  };
}

// NOTE: `placeOrder` uses a CJS `require('./useMarketStore')` which vitest
// cannot intercept in jsdom ESM mode. This is documented in the existing test file.
// We test the order-filling logic via `evaluatePendingOrders` and by directly
// manipulating session state. This exercises the same fillOrder/recalcPosition
// functions without needing the CJS require mock.

describe('usePortfolioStore — advanced trading engine', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      session: null,
      sessions: [],
      activeSessionId: null,
      allSessions: [],
    });
  });

  // ======== Market buy order via evaluatePendingOrders ========
  describe('market buy order', () => {
    it('fills correctly — cash decreases, position created, P&L = 0', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      // Inject a pending buy order directly
      const buyOrder = makePendingOrder({
        symbol: 'AAPL', side: 'buy', type: 'market', quantity: 10,
      });
      usePortfolioStore.setState({
        session: { ...session, orders: [buyOrder] },
      });

      // evaluatePendingOrders fills market orders immediately
      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const filledOrder = updated!.orders.find((o) => o.id === buyOrder.id);
      expect(filledOrder!.status).toBe('filled');
      expect(updated!.portfolio.cash).toBe(100_000 - 150 * 10);

      const pos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL');
      expect(pos).toBeDefined();
      expect(pos!.quantity).toBe(10);
      expect(pos!.averageCostBasis).toBe(150);
      expect(pos!.unrealizedPnL).toBe(0);
    });
  });

  // ======== Market sell order ========
  describe('market sell order', () => {
    it('fills correctly — cash increases, position removed', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      // Set up a position and a sell order
      const position = makePosition({ quantity: 10, currentPrice: 150, marketValue: 1500 });
      const sellOrder = makePendingOrder({
        symbol: 'AAPL', side: 'sell', type: 'market', quantity: 10,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [sellOrder],
        },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      expect(updated!.orders.find((o) => o.id === sellOrder.id)!.status).toBe('filled');
      expect(updated!.portfolio.cash).toBe(98_500 + 150 * 10);
      const pos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && !p.isShort);
      expect(pos).toBeUndefined();
    });

    it('reduces position when selling partial', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      const position = makePosition({ quantity: 10 });
      const sellOrder = makePendingOrder({
        symbol: 'AAPL', side: 'sell', type: 'market', quantity: 4,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [sellOrder],
        },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const pos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && !p.isShort);
      expect(pos).toBeDefined();
      expect(pos!.quantity).toBe(6);
    });
  });

  // ======== Dollar-amount order (quantity calculation) ========
  describe('dollar-amount order', () => {
    it('calculates correct fractional shares when orderMode is dollars', () => {
      // Dollar amount calculation: dollarAmount / price = quantity
      // $300 / $150 = 2.0 shares
      // This math is done in placeOrder before fillOrder, so we simulate
      // the resolved quantity directly
      createSession();
      const session = usePortfolioStore.getState().session!;

      const buyOrder = makePendingOrder({
        symbol: 'AAPL', side: 'buy', type: 'market',
        quantity: 2, // 300 / 150 = 2
      });
      usePortfolioStore.setState({
        session: { ...session, orders: [buyOrder] },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const pos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL');
      expect(pos!.quantity).toBe(2);
      expect(updated!.portfolio.cash).toBe(100_000 - 300);
    });
  });

  // ======== Insufficient funds ========
  describe('insufficient funds', () => {
    it('rejects buy order — order marked cancelled', () => {
      createSession('Tiny Fund', 100);
      const session = usePortfolioStore.getState().session!;

      const buyOrder = makePendingOrder({
        symbol: 'AAPL', side: 'buy', type: 'market', quantity: 10, // costs $1500
      });
      usePortfolioStore.setState({
        session: { ...session, orders: [buyOrder] },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      expect(updated!.orders.find((o) => o.id === buyOrder.id)!.status).toBe('cancelled');
      expect(updated!.portfolio.cash).toBe(100);
      expect(updated!.portfolio.positions.length).toBe(0);
    });
  });

  // ======== Short selling ========
  describe('short selling', () => {
    it('sell with no position creates short — cash increases', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      const sellOrder = makePendingOrder({
        symbol: 'AAPL', side: 'sell', type: 'market', quantity: 5,
      });
      usePortfolioStore.setState({
        session: { ...session, orders: [sellOrder] },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      expect(updated!.orders.find((o) => o.id === sellOrder.id)!.status).toBe('filled');
      expect(updated!.portfolio.cash).toBe(100_000 + 150 * 5);
      const shortPos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && p.isShort);
      expect(shortPos).toBeDefined();
      expect(shortPos!.quantity).toBe(5);
      expect(shortPos!.isShort).toBe(true);
    });

    it('short sell rejected if insufficient margin cash', () => {
      createSession('Small Fund', 50);
      const session = usePortfolioStore.getState().session!;

      // Margin required = 150 * 5 * 1.5 = 1125, but cash is only 50
      const sellOrder = makePendingOrder({
        symbol: 'AAPL', side: 'sell', type: 'market', quantity: 5,
      });
      usePortfolioStore.setState({
        session: { ...session, orders: [sellOrder] },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      expect(updated!.orders.find((o) => o.id === sellOrder.id)!.status).toBe('cancelled');
    });
  });

  // ======== Short covering ========
  describe('short covering', () => {
    it('buy against short position closes it', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      // Set up a short position
      const shortPos = makePosition({
        quantity: 5, isShort: true, currentPrice: 150,
        marketValue: -(5 * 150),
        unrealizedPnL: 0, unrealizedPnLPercent: 0,
      });
      const coverOrder = makePendingOrder({
        symbol: 'AAPL', side: 'buy', type: 'market', quantity: 5,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 100_750, positions: [shortPos] },
          orders: [coverOrder],
        },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 150, high: 155, low: 145 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const remaining = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && p.isShort);
      expect(remaining).toBeUndefined();
    });
  });

  // ======== Trailing stop ========
  describe('trailing stop', () => {
    it('highWaterMark updates and triggers at correct price', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      const position = makePosition({ quantity: 10, currentPrice: 150, marketValue: 1500 });
      const trailOrder = makePendingOrder({
        symbol: 'AAPL', side: 'sell', type: 'trailing_stop', quantity: 10,
        trailingAmount: 10, trailingPercent: false,
        highWaterMark: 150,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [trailOrder],
        },
      });

      // Day 1: price goes up to 160
      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 160, high: 160, low: 155 },
      });

      let { session: state1 } = usePortfolioStore.getState();
      const updatedTrail = state1!.orders.find((o) => o.id === trailOrder.id);
      // HWM should update to 160, trigger = 160 - 10 = 150, low = 155 > 150 => no fill
      expect(updatedTrail!.highWaterMark).toBe(160);
      expect(updatedTrail!.status).toBe('pending');

      // Day 2: price drops — low hits 149 < trigger (160 - 10 = 150)
      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 148, high: 160, low: 149 },
      });

      const { session: state2 } = usePortfolioStore.getState();
      const filledTrail = state2!.orders.find((o) => o.id === trailOrder.id);
      expect(filledTrail!.status).toBe('filled');
    });
  });

  // ======== Bracket order ========
  describe('bracket order', () => {
    it('fills entry then evaluates TP target', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      // Simulate a filled bracket entry order with TP/SL
      const bracketOrder: Order = {
        ...makePendingOrder({
          symbol: 'AAPL', side: 'buy', type: 'bracket', quantity: 10,
          bracketTakeProfit: 170,
          bracketStopLoss: 130,
        }),
        status: 'filled',
        filledQuantity: 10,
        filledPrice: 150,
        filledAt: Date.now(),
      };

      const position = makePosition({ quantity: 10, currentPrice: 150, marketValue: 1500 });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [bracketOrder],
        },
      });

      // Price rises to TP
      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 172, high: 172, low: 155 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const aaplPos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && !p.isShort);
      expect(aaplPos).toBeUndefined(); // Position closed by TP
    });

    it('fills entry then evaluates SL target', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      const bracketOrder: Order = {
        ...makePendingOrder({
          symbol: 'AAPL', side: 'buy', type: 'bracket', quantity: 10,
          bracketTakeProfit: 170,
          bracketStopLoss: 130,
        }),
        status: 'filled',
        filledQuantity: 10,
        filledPrice: 150,
        filledAt: Date.now(),
      };

      const position = makePosition({ quantity: 10, currentPrice: 150, marketValue: 1500 });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [bracketOrder],
        },
      });

      // Price drops to SL
      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 128, high: 145, low: 128 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const aaplPos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && !p.isShort);
      expect(aaplPos).toBeUndefined(); // Position closed by SL
    });
  });

  // ======== Multiple positions: same stock averages cost basis ========
  describe('multiple buys of same stock', () => {
    it('averages cost basis correctly', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      // First buy: 10 shares at 150
      const position = makePosition({
        quantity: 10, averageCostBasis: 150, currentPrice: 150, marketValue: 1500,
      });
      // Second buy order at 160
      const buyOrder = makePendingOrder({
        symbol: 'AAPL', side: 'buy', type: 'market', quantity: 10,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
          orders: [buyOrder],
        },
      });

      usePortfolioStore.getState().evaluatePendingOrders({
        AAPL: { price: 160, high: 165, low: 155 },
      });

      const { session: updated } = usePortfolioStore.getState();
      const pos = updated!.portfolio.positions.find((p) => p.symbol === 'AAPL' && !p.isShort);
      expect(pos!.quantity).toBe(20);
      // (150 * 10 + 160 * 10) / 20 = 155
      expect(pos!.averageCostBasis).toBe(155);
    });
  });

  // ======== Portfolio value calculation ========
  describe('portfolio value calculation', () => {
    it('equals cash + sum of position market values', () => {
      createSession();
      const session = usePortfolioStore.getState().session!;

      const position = makePosition({
        quantity: 10, currentPrice: 150, marketValue: 1500,
      });
      usePortfolioStore.setState({
        session: {
          ...session,
          portfolio: { ...session.portfolio, cash: 98_500, positions: [position] },
        },
      });

      // Update prices to trigger recalc
      usePortfolioStore.getState().updatePositionPrices({ AAPL: 160 });

      const { session: updated } = usePortfolioStore.getState();
      // cash = 98500, AAPL = 10 * 160 = 1600
      expect(updated!.portfolio.totalValue).toBe(98_500 + 1600);
      expect(usePortfolioStore.getState().getPortfolioValue()).toBe(100_100);
    });
  });

  // ======== Snapshot creation ========
  describe('snapshot creation', () => {
    it('adds to snapshots array with correct values', () => {
      createSession();
      usePortfolioStore.getState().takeSnapshot('2024-06-15');

      const { session } = usePortfolioStore.getState();
      expect(session!.snapshots.length).toBe(1);
      expect(session!.snapshots[0].totalValue).toBe(100_000);
      expect(session!.snapshots[0].cash).toBe(100_000);
      expect(session!.snapshots[0].date).toBe('2024-06-15');
    });

    it('accumulates multiple snapshots', () => {
      createSession();
      usePortfolioStore.getState().takeSnapshot('2024-06-15');
      usePortfolioStore.getState().takeSnapshot('2024-06-16');

      const { session } = usePortfolioStore.getState();
      expect(session!.snapshots.length).toBe(2);
    });
  });

  // ======== Session creation and switching ========
  describe('session creation and switching', () => {
    it('creates sessions with correct initial state', () => {
      createSession('Fund Alpha', 50_000);
      const { session } = usePortfolioStore.getState();
      expect(session!.fundName).toBe('Fund Alpha');
      expect(session!.portfolio.cash).toBe(50_000);
      expect(session!.portfolio.initialPrincipal).toBe(50_000);
      expect(session!.portfolio.positions).toEqual([]);
    });

    it('switches between sessions preserving state', () => {
      createSession('Fund A', 50_000);
      const sessionA = usePortfolioStore.getState().session!;
      createSession('Fund B', 75_000);

      usePortfolioStore.getState().switchSession(sessionA.id);
      const { session } = usePortfolioStore.getState();
      expect(session!.fundName).toBe('Fund A');
      expect(session!.portfolio.cash).toBe(50_000);
    });
  });
});
