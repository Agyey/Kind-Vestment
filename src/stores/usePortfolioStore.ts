import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type {
  SimulatorSession,
  SessionMode,
  Order,
  OrderType,
  OrderSide,
  AssetType,
  Position,
  PortfolioSnapshot,
} from '@/types';

interface OrderParams {
  symbol: string;
  name: string;
  assetType: AssetType;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
}

interface SessionSummary {
  id: string;
  fundName: string;
  mode: SessionMode;
  createdAt: number;
  finalValue: number;
}

interface PortfolioState {
  session: SimulatorSession | null;
  allSessions: SessionSummary[];

  createSession: (
    fundName: string,
    mode: SessionMode,
    principal: number,
    scenarioId?: string,
  ) => void;
  placeOrder: (params: OrderParams) => Order;
  cancelOrder: (id: string) => void;
  evaluatePendingOrders: (
    prices: Record<string, { price: number; high: number; low: number }>,
  ) => void;
  updatePositionPrices: (prices: Record<string, number>) => void;
  takeSnapshot: (date?: string) => void;
  getPortfolioValue: () => number;
  endSession: () => void;
}

const KNOWN_ETFS = new Set(['SPY','QQQ','VTI','TLT','BND','AGG','GLD','XLF','EEM','FXI']);

function detectAssetType(symbol: string): 'stock' | 'etf' | 'crypto' | 'bond' | 'commodity' {
  if (symbol.endsWith('-USD')) return 'crypto';
  if (KNOWN_ETFS.has(symbol.toUpperCase())) return 'etf';
  if (symbol.includes('=F')) return 'commodity';
  return 'stock';
}

function recalcPosition(pos: Position): Position {
  const marketValue = pos.quantity * pos.currentPrice;
  const costBasis = pos.quantity * pos.averageCostBasis;
  const unrealizedPnL = marketValue - costBasis;
  const unrealizedPnLPercent =
    costBasis !== 0 ? (unrealizedPnL / costBasis) * 100 : 0;
  return {
    ...pos,
    marketValue,
    unrealizedPnL,
    unrealizedPnLPercent,
  };
}

function recalcPortfolioTotals(session: SimulatorSession): SimulatorSession {
  const positionsValue = session.portfolio.positions.reduce(
    (sum, p) => sum + p.marketValue,
    0,
  );
  const totalValue = session.portfolio.cash + positionsValue;
  const totalPnL = totalValue - session.portfolio.initialPrincipal;
  const totalPnLPercent =
    session.portfolio.initialPrincipal !== 0
      ? (totalPnL / session.portfolio.initialPrincipal) * 100
      : 0;

  return {
    ...session,
    portfolio: {
      ...session.portfolio,
      totalValue,
      totalPnL,
      totalPnLPercent,
    },
  };
}

function fillOrder(
  session: SimulatorSession,
  order: Order,
  fillPrice: number,
): SimulatorSession {
  let { cash, positions } = session.portfolio;
  const totalCost = fillPrice * order.quantity;

  if (order.side === 'buy') {
    if (cash < totalCost) {
      // Not enough cash -- mark cancelled
      return {
        ...session,
        orders: session.orders.map((o) =>
          o.id === order.id ? { ...o, status: 'cancelled' as const } : o,
        ),
      };
    }
    cash -= totalCost;

    const existing = positions.find((p) => p.symbol === order.symbol);
    if (existing) {
      const newQty = existing.quantity + order.quantity;
      const newAvgCost =
        (existing.averageCostBasis * existing.quantity +
          fillPrice * order.quantity) /
        newQty;
      positions = positions.map((p) =>
        p.symbol === order.symbol
          ? recalcPosition({
              ...p,
              quantity: newQty,
              averageCostBasis: newAvgCost,
              currentPrice: fillPrice,
            })
          : p,
      );
    } else {
      positions = [
        ...positions,
        recalcPosition({
          symbol: order.symbol,
          name: order.name,
          assetType: detectAssetType(order.symbol),
          quantity: order.quantity,
          averageCostBasis: fillPrice,
          currentPrice: fillPrice,
          marketValue: 0,
          unrealizedPnL: 0,
          unrealizedPnLPercent: 0,
        }),
      ];
    }
  } else {
    // sell
    const existing = positions.find((p) => p.symbol === order.symbol);
    if (!existing || existing.quantity < order.quantity) {
      return {
        ...session,
        orders: session.orders.map((o) =>
          o.id === order.id ? { ...o, status: 'cancelled' as const } : o,
        ),
      };
    }
    cash += totalCost;
    const remaining = existing.quantity - order.quantity;
    if (remaining === 0) {
      positions = positions.filter((p) => p.symbol !== order.symbol);
    } else {
      positions = positions.map((p) =>
        p.symbol === order.symbol
          ? recalcPosition({
              ...p,
              quantity: remaining,
              currentPrice: fillPrice,
            })
          : p,
      );
    }
  }

  const filledOrder: Order = {
    ...order,
    status: 'filled',
    filledQuantity: order.quantity,
    filledPrice: fillPrice,
    filledAt: Date.now(),
  };

  const updated: SimulatorSession = {
    ...session,
    portfolio: {
      ...session.portfolio,
      cash,
      positions,
    },
    orders: session.orders.map((o) => (o.id === order.id ? filledOrder : o)),
  };

  return recalcPortfolioTotals(updated);
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      session: null,
      allSessions: [],

      createSession: (
        fundName: string,
        mode: SessionMode,
        principal: number,
        scenarioId?: string,
      ) => {
        const newSession: SimulatorSession = {
          id: uuidv4(),
          fundName,
          mode,
          scenarioId,
          createdAt: Date.now(),
          portfolio: {
            cash: principal,
            positions: [],
            totalValue: principal,
            totalPnL: 0,
            totalPnLPercent: 0,
            initialPrincipal: principal,
          },
          orders: [],
          snapshots: [],
        };
        set({ session: newSession });
      },

      placeOrder: (params: OrderParams): Order => {
        const session = get().session;
        if (!session) throw new Error('No active session');

        const order: Order = {
          id: uuidv4(),
          symbol: params.symbol,
          name: params.name,
          side: params.side,
          type: params.type,
          quantity: params.quantity,
          limitPrice: params.limitPrice,
          stopPrice: params.stopPrice,
          status: 'pending',
          filledQuantity: 0,
          createdAt: Date.now(),
          sessionId: session.id,
        };

        if (params.type === 'market') {
          // Fill immediately at current market price
          // Import price from market store at call time
          const { useMarketStore } = require('./useMarketStore');
          const quote = useMarketStore.getState().quotes[params.symbol];
          const fillPrice = quote?.price;

          if (!fillPrice) {
            // No price available, keep as pending
            set({
              session: {
                ...session,
                orders: [...session.orders, order],
              },
            });
            return order;
          }

          const sessionWithOrder: SimulatorSession = {
            ...session,
            orders: [...session.orders, order],
          };
          const filled = fillOrder(sessionWithOrder, order, fillPrice);
          set({ session: filled });

          const filledOrder = filled.orders.find((o) => o.id === order.id);
          return filledOrder ?? order;
        }

        // Limit / stop / stop_limit -- keep pending
        set({
          session: {
            ...session,
            orders: [...session.orders, order],
          },
        });
        return order;
      },

      cancelOrder: (id: string) => {
        const session = get().session;
        if (!session) return;

        set({
          session: {
            ...session,
            orders: session.orders.map((o) =>
              o.id === id && o.status === 'pending'
                ? { ...o, status: 'cancelled' as const }
                : o,
            ),
          },
        });
      },

      evaluatePendingOrders: (
        prices: Record<string, { price: number; high: number; low: number }>,
      ) => {
        let session = get().session;
        if (!session) return;

        const pending = session.orders.filter((o) => o.status === 'pending');

        for (const order of pending) {
          const bar = prices[order.symbol];
          if (!bar) continue;

          let shouldFill = false;
          let fillPrice = bar.price;

          switch (order.type) {
            case 'limit':
              if (
                order.side === 'buy' &&
                order.limitPrice !== undefined &&
                bar.low <= order.limitPrice
              ) {
                shouldFill = true;
                fillPrice = order.limitPrice;
              } else if (
                order.side === 'sell' &&
                order.limitPrice !== undefined &&
                bar.high >= order.limitPrice
              ) {
                shouldFill = true;
                fillPrice = order.limitPrice;
              }
              break;

            case 'stop':
              if (
                order.side === 'buy' &&
                order.stopPrice !== undefined &&
                bar.high >= order.stopPrice
              ) {
                shouldFill = true;
                fillPrice = order.stopPrice;
              } else if (
                order.side === 'sell' &&
                order.stopPrice !== undefined &&
                bar.low <= order.stopPrice
              ) {
                shouldFill = true;
                fillPrice = order.stopPrice;
              }
              break;

            case 'stop_limit':
              if (
                order.side === 'buy' &&
                order.stopPrice !== undefined &&
                order.limitPrice !== undefined &&
                bar.high >= order.stopPrice &&
                bar.low <= order.limitPrice
              ) {
                shouldFill = true;
                fillPrice = order.limitPrice;
              } else if (
                order.side === 'sell' &&
                order.stopPrice !== undefined &&
                order.limitPrice !== undefined &&
                bar.low <= order.stopPrice &&
                bar.high >= order.limitPrice
              ) {
                shouldFill = true;
                fillPrice = order.limitPrice;
              }
              break;

            case 'market':
              shouldFill = true;
              fillPrice = bar.price;
              break;
          }

          if (shouldFill) {
            session = fillOrder(session, order, fillPrice);
          }
        }

        set({ session });
      },

      updatePositionPrices: (prices: Record<string, number>) => {
        const session = get().session;
        if (!session) return;

        const updatedPositions = session.portfolio.positions.map((pos) => {
          const newPrice = prices[pos.symbol];
          if (newPrice === undefined) return pos;
          return recalcPosition({ ...pos, currentPrice: newPrice });
        });

        const updated: SimulatorSession = {
          ...session,
          portfolio: {
            ...session.portfolio,
            positions: updatedPositions,
          },
        };

        set({ session: recalcPortfolioTotals(updated) });
      },

      takeSnapshot: (date?: string) => {
        const session = get().session;
        if (!session) return;

        const snapshot: PortfolioSnapshot = {
          timestamp: Date.now(),
          date: date ?? new Date().toISOString().slice(0, 10),
          totalValue: session.portfolio.totalValue,
          cash: session.portfolio.cash,
        };

        set({
          session: {
            ...session,
            snapshots: [...session.snapshots, snapshot],
          },
        });
      },

      getPortfolioValue: (): number => {
        const session = get().session;
        if (!session) return 0;
        return session.portfolio.totalValue;
      },

      endSession: () => {
        const session = get().session;
        if (!session) return;

        const summary: SessionSummary = {
          id: session.id,
          fundName: session.fundName,
          mode: session.mode,
          createdAt: session.createdAt,
          finalValue: session.portfolio.totalValue,
        };

        set({
          session: null,
          allSessions: [...get().allSessions, summary],
        });
      },
    }),
    { name: 'kind-invest-portfolio' },
  ),
);
