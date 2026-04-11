import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PriceAlert {
  id: string;
  symbol: string;
  condition: 'above' | 'below';
  targetPrice: number;
  createdAt: number;
  triggeredAt?: number;
  active: boolean;
}

interface AlertState {
  alerts: PriceAlert[];
  firedAlerts: PriceAlert[];
  createAlert: (symbol: string, condition: 'above' | 'below', targetPrice: number) => void;
  removeAlert: (id: string) => void;
  checkAlerts: (prices: Record<string, number>) => PriceAlert[];
  clearFired: () => void;
}

export const useAlertStore = create<AlertState>()(
  persist(
    (set, get) => ({
      alerts: [],
      firedAlerts: [],

      createAlert: (symbol, condition, targetPrice) => set((s) => ({
        alerts: [...s.alerts, {
          id: crypto.randomUUID(),
          symbol: symbol.toUpperCase(),
          condition,
          targetPrice,
          createdAt: Date.now(),
          active: true,
        }],
      })),

      removeAlert: (id) => set((s) => ({
        alerts: s.alerts.filter((a) => a.id !== id),
      })),

      checkAlerts: (prices) => {
        const { alerts } = get();
        const triggered: PriceAlert[] = [];

        const updated = alerts.map((alert) => {
          if (!alert.active) return alert;
          const price = prices[alert.symbol];
          if (price === undefined) return alert;

          const fired =
            (alert.condition === 'above' && price >= alert.targetPrice) ||
            (alert.condition === 'below' && price <= alert.targetPrice);

          if (fired) {
            const firedAlert = { ...alert, active: false, triggeredAt: Date.now() };
            triggered.push(firedAlert);
            return firedAlert;
          }
          return alert;
        });

        if (triggered.length > 0) {
          set((s) => ({
            alerts: updated,
            firedAlerts: [...triggered, ...s.firedAlerts],
          }));
        }

        return triggered;
      },

      clearFired: () => set({ firedAlerts: [] }),
    }),
    { name: 'kindvest-alerts' },
  ),
);
