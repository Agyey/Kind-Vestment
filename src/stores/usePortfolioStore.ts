import { create } from 'zustand';
import { persist } from 'zustand/middleware';
const generateId = () => crypto.randomUUID();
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
import {
  type MarginTier,
  MARGIN_TIERS,
  calculateBuyingPower,
  calculateMarginCall,
  calculateDailyInterest,
} from '@/lib/margin';
import { trackTrade } from '@/lib/analytics';

interface OrderParams {
  symbol: string;
  name: string;
  assetType: AssetType;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  orderMode?: 'shares' | 'dollars';
  dollarAmount?: number;
  limitPrice?: number;
  stopPrice?: number;
  // Trailing stop
  trailingAmount?: number;
  trailingPercent?: boolean;
  // Bracket order
  bracketTakeProfit?: number;
  bracketStopLoss?: number;
  // Short selling
  isShort?: boolean;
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
  sessions: SimulatorSession[];
  activeSessionId: string | null;
  allSessions: SessionSummary[];

  createSession: (
    fundName: string,
    mode: SessionMode,
    principal: number,
    scenarioId?: string,
  ) => void;
  switchSession: (id: string) => void;
  deleteSession: (id: string) => void;
  placeOrder: (params: OrderParams) => Order;
  cancelOrder: (id: string) => void;
  evaluatePendingOrders: (
    prices: Record<string, { price: number; high: number; low: number }>,
  ) => void;
  updatePositionPrices: (prices: Record<string, number>) => void;
  takeSnapshot: (date?: string) => void;
  getPortfolioValue: () => number;
  endSession: () => void;

  // Margin system
  enableMargin: (tier: MarginTier) => void;
  disableMargin: () => void;
  checkMarginCall: () => boolean;
  chargeMarginInterest: () => void;
}

const KNOWN_ETFS = new Set(['SPY','QQQ','VTI','TLT','BND','AGG','GLD','XLF','EEM','FXI']);

function detectAssetType(symbol: string): 'stock' | 'etf' | 'crypto' | 'bond' | 'commodity' {
  if (symbol.endsWith('-USD')) return 'crypto';
  if (KNOWN_ETFS.has(symbol.toUpperCase())) return 'etf';
  if (symbol.includes('=F')) return 'commodity';
  return 'stock';
}

function recalcPosition(pos: Position): Position {
  if (pos.isShort) {
    const marketValue = -(pos.quantity * pos.currentPrice);
    const costBasis = pos.quantity * pos.averageCostBasis;
    const unrealizedPnL = (pos.averageCostBasis - pos.currentPrice) * pos.quantity;
    const unrealizedPnLPercent =
      costBasis !== 0 ? (unrealizedPnL / costBasis) * 100 : 0;
    return { ...pos, marketValue, unrealizedPnL, unrealizedPnLPercent };
  }

  const marketValue = pos.quantity * pos.currentPrice;
  const costBasis = pos.quantity * pos.averageCostBasis;
  const unrealizedPnL = marketValue - costBasis;
  const unrealizedPnLPercent =
    costBasis !== 0 ? (unrealizedPnL / costBasis) * 100 : 0;
  return { ...pos, marketValue, unrealizedPnL, unrealizedPnLPercent };
}

function recalcPortfolioTotals(session: SimulatorSession): SimulatorSession {
  const positionsValue = session.portfolio.positions.reduce((sum, p) => {
    if (p.isShort) return sum + p.unrealizedPnL;
    return sum + p.marketValue;
  }, 0);
  const totalValue = session.portfolio.cash + positionsValue;
  const totalPnL = totalValue - session.portfolio.initialPrincipal;
  const totalPnLPercent =
    session.portfolio.initialPrincipal !== 0
      ? (totalPnL / session.portfolio.initialPrincipal) * 100
      : 0;

  const shortMarginUsed = session.portfolio.positions.reduce((sum, p) => {
    if (p.isShort) return sum + p.quantity * p.currentPrice * 1.5;
    return sum;
  }, 0);

  return {
    ...session,
    portfolio: {
      ...session.portfolio,
      totalValue,
      totalPnL,
      totalPnLPercent,
      marginUsed: session.portfolio.marginBalance + shortMarginUsed,
    },
  };
}

function fillOrder(
  session: SimulatorSession,
  order: Order,
  fillPrice: number,
): SimulatorSession {
  let { cash, positions, marginEnabled, marginBalance, buyingPower } = session.portfolio;
  const totalCost = fillPrice * order.quantity;

  if (order.side === 'buy') {
    const existingShort = positions.find((p) => p.symbol === order.symbol && p.isShort);

    if (existingShort) {
      if (cash < totalCost) {
        return {
          ...session,
          orders: session.orders.map((o) =>
            o.id === order.id ? { ...o, status: 'cancelled' as const } : o,
          ),
        };
      }
      cash -= totalCost;
      const remaining = existingShort.quantity - order.quantity;
      if (remaining <= 1e-9) {
        positions = positions.filter((p) => !(p.symbol === order.symbol && p.isShort));
      } else {
        positions = positions.map((p) =>
          p.symbol === order.symbol && p.isShort
            ? recalcPosition({ ...p, quantity: remaining, currentPrice: fillPrice })
            : p,
        );
      }
    } else {
      const availableFunds = marginEnabled ? buyingPower : cash;
      if (availableFunds < totalCost) {
        return {
          ...session,
          orders: session.orders.map((o) =>
            o.id === order.id ? { ...o, status: 'cancelled' as const } : o,
          ),
        };
      }

      if (marginEnabled && totalCost > cash) {
        const borrowed = totalCost - cash;
        marginBalance += borrowed;
        cash = 0;
      } else {
        cash -= totalCost;
      }

      if (marginEnabled) {
        buyingPower = cash * session.portfolio.leverageRatio - marginBalance;
      }

      const existing = positions.find((p) => p.symbol === order.symbol && !p.isShort);
      if (existing) {
        const newQty = existing.quantity + order.quantity;
        const newAvgCost =
          (existing.averageCostBasis * existing.quantity + fillPrice * order.quantity) / newQty;
        positions = positions.map((p) =>
          p.symbol === order.symbol && !p.isShort
            ? recalcPosition({ ...p, quantity: newQty, averageCostBasis: newAvgCost, currentPrice: fillPrice })
            : p,
        );
      } else {
        positions = [
          ...positions,
          recalcPosition({
            symbol: order.symbol, name: order.name, assetType: detectAssetType(order.symbol),
            quantity: order.quantity, averageCostBasis: fillPrice, currentPrice: fillPrice,
            marketValue: 0, unrealizedPnL: 0, unrealizedPnLPercent: 0,
          }),
        ];
      }
    }
  } else {
    const existingLong = positions.find((p) => p.symbol === order.symbol && !p.isShort);

    if (existingLong && existingLong.quantity >= order.quantity - 1e-9) {
      cash += totalCost;
      if (marginEnabled && marginBalance > 0) {
        const repayment = Math.min(marginBalance, totalCost);
        marginBalance -= repayment;
      }
      const remaining = parseFloat((existingLong.quantity - order.quantity).toFixed(6));
      if (remaining <= 1e-9) {
        positions = positions.filter((p) => !(p.symbol === order.symbol && !p.isShort));
      } else {
        positions = positions.map((p) =>
          p.symbol === order.symbol && !p.isShort
            ? recalcPosition({ ...p, quantity: remaining, currentPrice: fillPrice })
            : p,
        );
      }
    } else {
      const marginRequired = totalCost * 1.5;
      if (cash < marginRequired) {
        return {
          ...session,
          orders: session.orders.map((o) =>
            o.id === order.id ? { ...o, status: 'cancelled' as const } : o,
          ),
        };
      }
      cash += totalCost;

      const existingShort = positions.find((p) => p.symbol === order.symbol && p.isShort);
      if (existingShort) {
        const newQty = existingShort.quantity + order.quantity;
        const newAvgCost =
          (existingShort.averageCostBasis * existingShort.quantity + fillPrice * order.quantity) / newQty;
        positions = positions.map((p) =>
          p.symbol === order.symbol && p.isShort
            ? recalcPosition({ ...p, quantity: newQty, averageCostBasis: newAvgCost, currentPrice: fillPrice })
            : p,
        );
      } else {
        positions = [
          ...positions,
          recalcPosition({
            symbol: order.symbol, name: order.name, assetType: detectAssetType(order.symbol),
            quantity: order.quantity, averageCostBasis: fillPrice, currentPrice: fillPrice,
            marketValue: 0, unrealizedPnL: 0, unrealizedPnLPercent: 0, isShort: true,
          }),
        ];
      }
    }
  }

  const filledOrder: Order = {
    ...order, status: 'filled', filledQuantity: order.quantity,
    filledPrice: fillPrice, filledAt: Date.now(),
  };

  const updated: SimulatorSession = {
    ...session,
    portfolio: {
      ...session.portfolio, cash, positions, marginBalance,
      buyingPower: marginEnabled ? cash * session.portfolio.leverageRatio - marginBalance : cash,
    },
    orders: session.orders.map((o) => (o.id === order.id ? filledOrder : o)),
  };

  return recalcPortfolioTotals(updated);
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      session: null,
      sessions: [],
      activeSessionId: null,
      allSessions: [],

      createSession: (fundName, mode, principal, scenarioId?) => {
        const newSession: SimulatorSession = {
          id: generateId(), fundName, mode, scenarioId, createdAt: Date.now(),
          portfolio: {
            cash: principal, positions: [], totalValue: principal,
            totalPnL: 0, totalPnLPercent: 0, initialPrincipal: principal,
            marginEnabled: false, marginBalance: 0, buyingPower: principal,
            marginUsed: 0, maintenanceMargin: 0, leverageRatio: 1,
          },
          orders: [], snapshots: [],
        };
        const prevSessions = get().sessions;
        set({
          session: newSession,
          sessions: [...prevSessions, newSession],
          activeSessionId: newSession.id,
        });
      },

      switchSession: (id: string) => {
        const target = get().sessions.find((s) => s.id === id);
        if (!target) return;
        // Save current session state back to sessions array before switching
        const currentSession = get().session;
        const updatedSessions = currentSession
          ? get().sessions.map((s) => (s.id === currentSession.id ? currentSession : s))
          : get().sessions;
        set({
          session: target,
          sessions: updatedSessions,
          activeSessionId: id,
        });
      },

      deleteSession: (id: string) => {
        const filtered = get().sessions.filter((s) => s.id !== id);
        const isActive = get().activeSessionId === id;
        set({
          sessions: filtered,
          session: isActive ? (filtered[0] ?? null) : get().session,
          activeSessionId: isActive ? (filtered[0]?.id ?? null) : get().activeSessionId,
        });
      },

      placeOrder: (params: OrderParams): Order => {
        const session = get().session;
        if (!session) throw new Error('No active session');

        let resolvedQuantity = params.quantity;
        if (params.orderMode === 'dollars' && params.dollarAmount != null) {
          const { useMarketStore } = require('./useMarketStore');
          const q = useMarketStore.getState().quotes[params.symbol];
          const p = q?.price;
          if (!p || p <= 0) throw new Error('No price available for dollar-amount order');
          resolvedQuantity = parseFloat((params.dollarAmount / p).toFixed(6));
        }

        const { useMarketStore } = require('./useMarketStore');
        const quote = useMarketStore.getState().quotes[params.symbol];
        const currentPrice = quote?.price;

        const order: Order = {
          id: generateId(), symbol: params.symbol, name: params.name,
          side: params.side, type: params.type, quantity: resolvedQuantity,
          limitPrice: params.limitPrice, stopPrice: params.stopPrice,
          status: 'pending', filledQuantity: 0, createdAt: Date.now(),
          sessionId: session.id,
          trailingAmount: params.trailingAmount,
          trailingPercent: params.trailingPercent,
          highWaterMark: params.type === 'trailing_stop' && currentPrice ? currentPrice : undefined,
          bracketTakeProfit: params.bracketTakeProfit,
          bracketStopLoss: params.bracketStopLoss,
        };

        if (params.type === 'market') {
          if (!currentPrice) {
            set({ session: { ...session, orders: [...session.orders, order] } });
            return order;
          }
          const sessionWithOrder: SimulatorSession = { ...session, orders: [...session.orders, order] };
          const filled = fillOrder(sessionWithOrder, order, currentPrice);
          set({ session: filled });
          const filledResult = filled.orders.find((o) => o.id === order.id) ?? order;
          if (filledResult.status === 'filled') {
            trackTrade(filledResult.symbol, filledResult.side, filledResult.filledQuantity ?? filledResult.quantity, filledResult.filledPrice ?? currentPrice);
          }
          return filledResult;
        }

        if (params.type === 'bracket' && currentPrice) {
          const sessionWithOrder: SimulatorSession = { ...session, orders: [...session.orders, order] };
          const filled = fillOrder(sessionWithOrder, order, currentPrice);
          set({ session: filled });
          const filledResult = filled.orders.find((o) => o.id === order.id) ?? order;
          if (filledResult.status === 'filled') {
            trackTrade(filledResult.symbol, filledResult.side, filledResult.filledQuantity ?? filledResult.quantity, filledResult.filledPrice ?? currentPrice);
          }
          return filledResult;
        }

        set({ session: { ...session, orders: [...session.orders, order] } });
        return order;
      },

      cancelOrder: (id: string) => {
        const session = get().session;
        if (!session) return;
        set({
          session: {
            ...session,
            orders: session.orders.map((o) =>
              o.id === id && o.status === 'pending' ? { ...o, status: 'cancelled' as const } : o,
            ),
          },
        });
      },

      evaluatePendingOrders: (prices) => {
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
              if (order.side === 'buy' && order.limitPrice !== undefined && bar.low <= order.limitPrice) {
                shouldFill = true; fillPrice = order.limitPrice;
              } else if (order.side === 'sell' && order.limitPrice !== undefined && bar.high >= order.limitPrice) {
                shouldFill = true; fillPrice = order.limitPrice;
              }
              break;
            case 'stop':
              if (order.side === 'buy' && order.stopPrice !== undefined && bar.high >= order.stopPrice) {
                shouldFill = true; fillPrice = order.stopPrice;
              } else if (order.side === 'sell' && order.stopPrice !== undefined && bar.low <= order.stopPrice) {
                shouldFill = true; fillPrice = order.stopPrice;
              }
              break;
            case 'stop_limit':
              if (order.side === 'buy' && order.stopPrice !== undefined && order.limitPrice !== undefined &&
                  bar.high >= order.stopPrice && bar.low <= order.limitPrice) {
                shouldFill = true; fillPrice = order.limitPrice;
              } else if (order.side === 'sell' && order.stopPrice !== undefined && order.limitPrice !== undefined &&
                  bar.low <= order.stopPrice && bar.high >= order.limitPrice) {
                shouldFill = true; fillPrice = order.limitPrice;
              }
              break;
            case 'trailing_stop': {
              const hwm = order.highWaterMark ?? bar.price;
              const newHwm = Math.max(hwm, bar.high);
              if (newHwm > hwm) {
                session = { ...session, orders: session.orders.map((o) =>
                  o.id === order.id ? { ...o, highWaterMark: newHwm } : o) };
              }
              if (order.trailingAmount !== undefined) {
                const triggerPrice = order.trailingPercent
                  ? newHwm * (1 - order.trailingAmount / 100)
                  : newHwm - order.trailingAmount;
                if (bar.low <= triggerPrice) { shouldFill = true; fillPrice = triggerPrice; }
              }
              break;
            }
            case 'bracket':
              shouldFill = true; fillPrice = bar.price;
              break;
            case 'market':
              shouldFill = true; fillPrice = bar.price;
              break;
          }

          if (shouldFill) { session = fillOrder(session, order, fillPrice); }
        }

        // Bracket OCO: evaluate TP/SL on filled bracket orders
        const filledBrackets = session.orders.filter((o) => o.type === 'bracket' && o.status === 'filled');
        for (const bracket of filledBrackets) {
          const bar = prices[bracket.symbol];
          if (!bar) continue;
          const pos = session.portfolio.positions.find((p) => p.symbol === bracket.symbol && !p.isShort);
          if (!pos) continue;

          let shouldClose = false;
          let closePrice = bar.price;

          if (bracket.bracketTakeProfit !== undefined && bar.high >= bracket.bracketTakeProfit) {
            shouldClose = true; closePrice = bracket.bracketTakeProfit;
          } else if (bracket.bracketStopLoss !== undefined && bar.low <= bracket.bracketStopLoss) {
            shouldClose = true; closePrice = bracket.bracketStopLoss;
          }

          if (shouldClose) {
            const closeOrder: Order = {
              id: generateId(), symbol: bracket.symbol, name: bracket.name,
              side: 'sell', type: 'market', quantity: pos.quantity,
              status: 'pending', filledQuantity: 0, createdAt: Date.now(), sessionId: session.id,
            };
            session = {
              ...session,
              orders: [...session.orders.map((o) =>
                o.id === bracket.id ? { ...o, status: 'cancelled' as const } : o), closeOrder],
            };
            session = fillOrder(session, closeOrder, closePrice);
          }
        }

        set({ session });
      },

      updatePositionPrices: (prices) => {
        const session = get().session;
        if (!session) return;
        const updatedPositions = session.portfolio.positions.map((pos) => {
          const newPrice = prices[pos.symbol];
          if (newPrice === undefined) return pos;
          return recalcPosition({ ...pos, currentPrice: newPrice });
        });
        set({ session: recalcPortfolioTotals({ ...session, portfolio: { ...session.portfolio, positions: updatedPositions } }) });
      },

      takeSnapshot: (date?) => {
        const session = get().session;
        if (!session) return;
        const snapshot: PortfolioSnapshot = {
          timestamp: Date.now(), date: date ?? new Date().toISOString().slice(0, 10),
          totalValue: session.portfolio.totalValue, cash: session.portfolio.cash,
        };
        set({ session: { ...session, snapshots: [...session.snapshots, snapshot] } });
      },

      getPortfolioValue: () => {
        const session = get().session;
        return session ? session.portfolio.totalValue : 0;
      },

      endSession: () => {
        const session = get().session;
        if (!session) return;
        const summary: SessionSummary = {
          id: session.id, fundName: session.fundName, mode: session.mode,
          createdAt: session.createdAt, finalValue: session.portfolio.totalValue,
        };
        const remainingSessions = get().sessions.filter((s) => s.id !== session.id);
        const nextSession = remainingSessions[0] ?? null;
        set({
          session: nextSession,
          sessions: remainingSessions,
          activeSessionId: nextSession?.id ?? null,
          allSessions: [...get().allSessions, summary],
        });
      },

      // ---- Margin System ----

      enableMargin: (tier: MarginTier) => {
        const session = get().session;
        if (!session) return;

        const leverage = MARGIN_TIERS[tier].leverage;
        const bp = calculateBuyingPower(session.portfolio.cash, tier);
        const maintenance =
          session.portfolio.totalValue * MARGIN_TIERS[tier].maintenancePercent;

        set({
          session: {
            ...session,
            portfolio: {
              ...session.portfolio,
              marginEnabled: true,
              leverageRatio: leverage,
              buyingPower: bp - session.portfolio.marginBalance,
              maintenanceMargin: maintenance,
            },
          },
        });
      },

      disableMargin: () => {
        const session = get().session;
        if (!session) return;

        // Can only disable if no outstanding margin balance
        if (session.portfolio.marginBalance > 0) return;

        set({
          session: {
            ...session,
            portfolio: {
              ...session.portfolio,
              marginEnabled: false,
              leverageRatio: 1,
              buyingPower: session.portfolio.cash,
              maintenanceMargin: 0,
              marginUsed: 0,
            },
          },
        });
      },

      checkMarginCall: (): boolean => {
        const session = get().session;
        if (!session || !session.portfolio.marginEnabled) return false;
        if (session.portfolio.marginBalance <= 0) return false;

        // Determine current tier from leverage ratio
        const tier = (
          Object.entries(MARGIN_TIERS) as [MarginTier, (typeof MARGIN_TIERS)[MarginTier]][]
        ).find(([, t]) => t.leverage === session.portfolio.leverageRatio)?.[0] ?? 'moderate' as MarginTier;

        const isMarginCall = calculateMarginCall(
          session.portfolio.totalValue,
          session.portfolio.marginBalance,
          tier,
        );

        if (isMarginCall) {
          // Force-liquidate positions largest-first until equity restored
          let updated = { ...session };
          const sortedPositions = [...updated.portfolio.positions].sort(
            (a, b) => b.marketValue - a.marketValue,
          );

          for (const pos of sortedPositions) {
            if (updated.portfolio.marginBalance <= 0) break;

            const equity =
              updated.portfolio.totalValue - updated.portfolio.marginBalance;
            const required =
              updated.portfolio.totalValue *
              MARGIN_TIERS[tier].maintenancePercent;
            if (equity >= required) break;

            // Liquidate this position
            const proceeds = pos.marketValue;
            const repayment = Math.min(updated.portfolio.marginBalance, proceeds);
            updated = {
              ...updated,
              portfolio: {
                ...updated.portfolio,
                cash: updated.portfolio.cash + proceeds,
                positions: updated.portfolio.positions.filter(
                  (p) => p.symbol !== pos.symbol,
                ),
                marginBalance: updated.portfolio.marginBalance - repayment,
                marginUsed: Math.max(
                  0,
                  updated.portfolio.marginUsed - repayment,
                ),
              },
            };
          }

          set({ session: recalcPortfolioTotals(updated) });
        }

        return isMarginCall;
      },

      chargeMarginInterest: () => {
        const session = get().session;
        if (!session || !session.portfolio.marginEnabled) return;
        if (session.portfolio.marginBalance <= 0) return;

        const tier = (
          Object.entries(MARGIN_TIERS) as [MarginTier, (typeof MARGIN_TIERS)[MarginTier]][]
        ).find(([, t]) => t.leverage === session.portfolio.leverageRatio)?.[0] ?? 'moderate' as MarginTier;

        const interest = calculateDailyInterest(
          session.portfolio.marginBalance,
          tier,
        );

        // Deduct interest from cash; if cash insufficient, add to margin balance
        let { cash, marginBalance } = session.portfolio;
        if (cash >= interest) {
          cash -= interest;
        } else {
          marginBalance += interest - cash;
          cash = 0;
        }

        set({
          session: recalcPortfolioTotals({
            ...session,
            portfolio: {
              ...session.portfolio,
              cash,
              marginBalance,
              marginUsed: marginBalance,
            },
          }),
        });
      },
    }),
    {
      name: 'kind-invest-portfolio',
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          return {
            session: null,
            sessions: [],
            activeSessionId: null,
            allSessions: [],
          };
        }
        return persistedState as PortfolioState;
      },
    },
  ),
);
