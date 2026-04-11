import type { Order } from '@/types';

/**
 * Compute a SHA-256 hex digest using the Web Crypto API (works in both
 * browser and Node.js >= 18).
 */
async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Create a deterministic SHA-256 hash of the trade's key fields.
 * Used as a tamper-evident seal so replayed / edited trades can be detected.
 */
export async function hashTrade(order: Order): Promise<string> {
  const payload = [
    order.symbol,
    order.side,
    order.quantity.toString(),
    (order.filledPrice ?? order.limitPrice ?? 0).toString(),
    order.createdAt.toString(),
  ].join('|');

  return sha256(payload);
}

/**
 * Verify that a previously computed hash still matches the order data.
 */
export async function verifyTradeHash(order: Order, hash: string): Promise<boolean> {
  const computed = await hashTrade(order);
  return computed === hash;
}

// ---------------------------------------------------------------------------
// Anomaly detection
// ---------------------------------------------------------------------------

const MIN_TRADE_INTERVAL_MS = 100; // < 100ms between trades is suspicious
const MAX_SINGLE_DAY_RETURN_PCT = 500; // > 500% return in one day
const PRICE_MANIPULATION_THRESHOLD = 0.5; // 50% price diff same symbol same session

/**
 * Scan an array of orders for suspicious patterns.
 * Returns an array of human-readable warning strings (empty = clean).
 */
export function detectAnomalies(orders: Order[]): string[] {
  const warnings: string[] = [];
  const filledOrders = orders
    .filter((o) => o.status === 'filled' && o.filledAt != null)
    .sort((a, b) => (a.filledAt ?? 0) - (b.filledAt ?? 0));

  if (filledOrders.length < 2) return warnings;

  // 1. Impossibly fast consecutive trades (< 100ms apart)
  for (let i = 1; i < filledOrders.length; i++) {
    const prev = filledOrders[i - 1];
    const curr = filledOrders[i];
    const gap = (curr.filledAt ?? 0) - (prev.filledAt ?? 0);
    if (gap < MIN_TRADE_INTERVAL_MS) {
      warnings.push(
        `Suspicious: trades ${prev.id.slice(0, 8)} and ${curr.id.slice(0, 8)} executed only ${gap}ms apart`,
      );
    }
  }

  // 2. Unrealistic single-day returns
  // Group filled orders by calendar day
  const dayGroups = new Map<string, Order[]>();
  for (const o of filledOrders) {
    const day = new Date(o.filledAt!).toISOString().slice(0, 10);
    const arr = dayGroups.get(day) ?? [];
    arr.push(o);
    dayGroups.set(day, arr);
  }

  for (const [day, dayOrders] of dayGroups) {
    let dayBuyCost = 0;
    let daySellRevenue = 0;
    for (const o of dayOrders) {
      const value = (o.filledPrice ?? 0) * o.filledQuantity;
      if (o.side === 'buy') dayBuyCost += value;
      else daySellRevenue += value;
    }
    if (dayBuyCost > 0) {
      const returnPct = ((daySellRevenue - dayBuyCost) / dayBuyCost) * 100;
      if (returnPct > MAX_SINGLE_DAY_RETURN_PCT) {
        warnings.push(
          `Suspicious: ${returnPct.toFixed(0)}% return on ${day} exceeds ${MAX_SINGLE_DAY_RETURN_PCT}% threshold`,
        );
      }
    }
  }

  // 3. Price manipulation: buy and sell same stock at vastly different prices
  //    within the same session
  const symbolOrders = new Map<string, Order[]>();
  for (const o of filledOrders) {
    const arr = symbolOrders.get(o.symbol) ?? [];
    arr.push(o);
    symbolOrders.set(o.symbol, arr);
  }

  for (const [symbol, symOrders] of symbolOrders) {
    const buys = symOrders.filter((o) => o.side === 'buy' && o.filledPrice);
    const sells = symOrders.filter((o) => o.side === 'sell' && o.filledPrice);

    for (const buy of buys) {
      for (const sell of sells) {
        const buyPrice = buy.filledPrice!;
        const sellPrice = sell.filledPrice!;
        const diff = Math.abs(sellPrice - buyPrice) / Math.min(buyPrice, sellPrice);
        if (diff > PRICE_MANIPULATION_THRESHOLD) {
          warnings.push(
            `Suspicious: ${symbol} traded at vastly different prices -- buy@${buyPrice.toFixed(2)} vs sell@${sellPrice.toFixed(2)} (${(diff * 100).toFixed(0)}% difference)`,
          );
        }
      }
    }
  }

  return warnings;
}
