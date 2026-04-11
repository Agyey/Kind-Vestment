// E5-S07: Behavioral Analysis — detect trading biases from order history

import type { Order } from '@/types';

// ── Types ──

export type BiasSeverity = 'low' | 'medium' | 'high';

export interface BiasInstance {
  orderId: string;
  symbol: string;
  timestamp: number;
  description: string;
}

export interface DetectedBias {
  name: string;
  description: string;
  severity: BiasSeverity;
  instances: BiasInstance[];
  tip: string;
}

export interface BehavioralReport {
  biases: DetectedBias[];
  overallScore: number; // 0-100, 100 = no biases detected
  tips: string[];
}

// ── Helpers ──

function getDateKey(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

function groupOrdersByDay(orders: Order[]): Map<string, Order[]> {
  const map = new Map<string, Order[]>();
  for (const order of orders) {
    const key = getDateKey(order.createdAt);
    const group = map.get(key) ?? [];
    group.push(order);
    map.set(key, group);
  }
  return map;
}

// ── Bias detection functions ──

function detectOvertrading(filledOrders: Order[]): DetectedBias | null {
  const byDay = groupOrdersByDay(filledOrders);
  const instances: BiasInstance[] = [];

  for (const [, dayOrders] of byDay) {
    if (dayOrders.length > 20) {
      for (const o of dayOrders.slice(20)) {
        instances.push({
          orderId: o.id,
          symbol: o.symbol,
          timestamp: o.createdAt,
          description: `Placed ${dayOrders.length} trades in a single day`,
        });
      }
    }
  }

  if (instances.length === 0) return null;

  const severity: BiasSeverity =
    instances.length > 50 ? 'high' : instances.length > 10 ? 'medium' : 'low';

  return {
    name: 'Overtrading',
    description:
      'Executing an excessive number of trades per day, often driven by boredom or the urge to "do something." This increases transaction costs and typically reduces returns.',
    severity,
    instances,
    tip: 'Set a daily trade limit for yourself. Before each trade, ask: "Does this have a clear thesis?" Quality over quantity wins in the long run.',
  };
}

function detectLossAversion(filledOrders: Order[]): DetectedBias | null {
  // For each symbol, measure average hold time for winners vs losers
  const symbolTrades: Record<string, { buys: Order[]; sells: Order[] }> = {};
  for (const o of filledOrders) {
    if (!symbolTrades[o.symbol]) {
      symbolTrades[o.symbol] = { buys: [], sells: [] };
    }
    if (o.side === 'buy') symbolTrades[o.symbol].buys.push(o);
    else symbolTrades[o.symbol].sells.push(o);
  }

  const instances: BiasInstance[] = [];
  let winHoldTimes: number[] = [];
  let lossHoldTimes: number[] = [];

  for (const [symbol, trades] of Object.entries(symbolTrades)) {
    const { buys, sells } = trades;
    if (buys.length === 0 || sells.length === 0) continue;

    // Simple: match first buy to first sell
    for (let i = 0; i < Math.min(buys.length, sells.length); i++) {
      const buy = buys[i];
      const sell = sells[i];
      if (!buy.filledPrice || !sell.filledPrice || !sell.filledAt || !buy.filledAt) continue;

      const holdTime = sell.filledAt - buy.filledAt;
      const pnl = (sell.filledPrice - buy.filledPrice) * buy.quantity;

      if (pnl >= 0) {
        winHoldTimes.push(holdTime);
      } else {
        lossHoldTimes.push(holdTime);
      }
    }
  }

  if (winHoldTimes.length < 2 || lossHoldTimes.length < 2) return null;

  const avgWinHold = winHoldTimes.reduce((a, b) => a + b, 0) / winHoldTimes.length;
  const avgLossHold = lossHoldTimes.reduce((a, b) => a + b, 0) / lossHoldTimes.length;

  // Loss aversion: holding losers significantly longer than winners
  if (avgLossHold > avgWinHold * 1.5) {
    const ratio = avgLossHold / avgWinHold;
    const severity: BiasSeverity = ratio > 3 ? 'high' : ratio > 2 ? 'medium' : 'low';

    instances.push({
      orderId: 'aggregate',
      symbol: 'ALL',
      timestamp: Date.now(),
      description: `Avg losing hold time: ${(avgLossHold / 3600000).toFixed(1)}h vs winning: ${(avgWinHold / 3600000).toFixed(1)}h (${ratio.toFixed(1)}x longer)`,
    });

    return {
      name: 'Loss Aversion',
      description:
        'Holding losing positions significantly longer than winning ones, hoping they\'ll recover. This "disposition effect" is one of the most common behavioral biases.',
      severity,
      instances,
      tip: 'Set stop-losses BEFORE entering a trade and honor them. If you wouldn\'t buy the stock at its current price, why are you still holding?',
    };
  }

  return null;
}

function detectFOMO(filledOrders: Order[]): DetectedBias | null {
  // FOMO: buying after a significant run-up (>5%)
  // We approximate by checking if the buy price is > 5% above the previous trade price for the same symbol
  const symbolPrices: Record<string, number[]> = {};
  const instances: BiasInstance[] = [];

  for (const o of filledOrders) {
    if (!o.filledPrice) continue;
    const prev = symbolPrices[o.symbol];
    if (prev && prev.length > 0 && o.side === 'buy') {
      const lastPrice = prev[prev.length - 1];
      const change = (o.filledPrice - lastPrice) / lastPrice;
      if (change > 0.05) {
        instances.push({
          orderId: o.id,
          symbol: o.symbol,
          timestamp: o.createdAt,
          description: `Bought ${o.symbol} after ${(change * 100).toFixed(1)}% run-up ($${lastPrice.toFixed(2)} -> $${o.filledPrice.toFixed(2)})`,
        });
      }
    }
    if (!symbolPrices[o.symbol]) symbolPrices[o.symbol] = [];
    symbolPrices[o.symbol].push(o.filledPrice);
  }

  if (instances.length === 0) return null;

  const severity: BiasSeverity =
    instances.length > 10 ? 'high' : instances.length > 3 ? 'medium' : 'low';

  return {
    name: 'FOMO (Fear of Missing Out)',
    description:
      'Buying stocks after they\'ve already risen significantly, chasing momentum. This often leads to buying at the top.',
    severity,
    instances,
    tip: 'When a stock has already surged 5%+, the easy money has been made. Wait for a pullback, or look for the next opportunity instead of chasing.',
  };
}

function detectRevengeTrading(filledOrders: Order[]): DetectedBias | null {
  // Revenge trading: buying immediately after a realized loss (within 5 minutes)
  const instances: BiasInstance[] = [];
  const REVENGE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

  for (let i = 1; i < filledOrders.length; i++) {
    const prev = filledOrders[i - 1];
    const curr = filledOrders[i];

    // Previous order was a sell at a loss
    if (
      prev.side === 'sell' &&
      prev.filledPrice !== undefined &&
      curr.side === 'buy' &&
      curr.createdAt - prev.createdAt < REVENGE_WINDOW_MS
    ) {
      // We can't always know P&L of the sell, but if it seems like a loss + quick re-entry, flag it
      instances.push({
        orderId: curr.id,
        symbol: curr.symbol,
        timestamp: curr.createdAt,
        description: `Bought ${curr.symbol} within ${Math.round((curr.createdAt - prev.createdAt) / 60000)} min of selling ${prev.symbol}`,
      });
    }
  }

  if (instances.length === 0) return null;

  const severity: BiasSeverity =
    instances.length > 8 ? 'high' : instances.length > 3 ? 'medium' : 'low';

  return {
    name: 'Revenge Trading',
    description:
      'Immediately jumping into a new trade after taking a loss, trying to "win it back." This emotional reaction leads to poor decision-making.',
    severity,
    instances,
    tip: 'After a loss, take a 15-minute break minimum. Step away, review what went wrong, and only re-enter with a clear plan — not emotions.',
  };
}

function detectAnchoring(filledOrders: Order[]): DetectedBias | null {
  // Anchoring: repeated limit orders at the same price for the same symbol
  const limitOrders = filledOrders.filter((o) => o.type === 'limit' && o.limitPrice !== undefined);
  const priceMap: Record<string, Map<number, Order[]>> = {};
  const instances: BiasInstance[] = [];

  for (const o of limitOrders) {
    if (!priceMap[o.symbol]) priceMap[o.symbol] = new Map();
    const rounded = Math.round((o.limitPrice ?? 0) * 100) / 100;
    const existing = priceMap[o.symbol].get(rounded) ?? [];
    existing.push(o);
    priceMap[o.symbol].set(rounded, existing);
  }

  for (const [symbol, priceOrders] of Object.entries(priceMap)) {
    for (const [price, orders] of priceOrders) {
      if (orders.length >= 3) {
        instances.push({
          orderId: orders[0].id,
          symbol,
          timestamp: orders[0].createdAt,
          description: `Placed ${orders.length} limit orders at $${price} for ${symbol}`,
        });
      }
    }
  }

  if (instances.length === 0) return null;

  const severity: BiasSeverity =
    instances.length > 5 ? 'high' : instances.length > 2 ? 'medium' : 'low';

  return {
    name: 'Anchoring',
    description:
      'Fixating on a specific price point and repeatedly placing orders at that level, even as the market moves. This attachment to a number prevents adapting to new information.',
    severity,
    instances,
    tip: 'Markets are forward-looking. The price you paid before (or want to pay) doesn\'t matter to the market. Reassess your target prices based on current conditions.',
  };
}

// ── Main analysis function ──

export function analyzeBehavior(orders: Order[]): BehavioralReport {
  const filledOrders = orders
    .filter((o) => o.status === 'filled' && o.filledAt)
    .sort((a, b) => (a.filledAt ?? a.createdAt) - (b.filledAt ?? b.createdAt));

  if (filledOrders.length < 3) {
    return {
      biases: [],
      overallScore: 100,
      tips: ['Keep trading! We need at least a few completed trades to analyze your behavior.'],
    };
  }

  const detectors = [
    detectOvertrading,
    detectLossAversion,
    detectFOMO,
    detectRevengeTrading,
    detectAnchoring,
  ];

  const biases: DetectedBias[] = [];
  for (const detector of detectors) {
    const result = detector(filledOrders);
    if (result) biases.push(result);
  }

  // Calculate score
  let deductions = 0;
  for (const bias of biases) {
    const severityPenalty = { low: 8, medium: 15, high: 25 };
    deductions += severityPenalty[bias.severity];
  }

  const overallScore = Math.max(0, Math.min(100, 100 - deductions));

  // Gather tips
  const tips = biases.map((b) => b.tip);
  if (tips.length === 0) {
    tips.push(
      'Great discipline! You\'re trading with a clear head. Keep a journal to maintain this edge.',
    );
  }
  tips.push('Consider keeping a trade journal. Writing down your reasoning helps identify patterns over time.');

  return { biases, overallScore, tips };
}
