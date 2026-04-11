import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Watchlist {
  id: string;
  name: string;
  symbols: string[];
  createdAt: number;
}

interface WatchlistState {
  watchlists: Watchlist[];
  createWatchlist: (name: string) => string;
  deleteWatchlist: (id: string) => void;
  renameWatchlist: (id: string, name: string) => void;
  addSymbol: (watchlistId: string, symbol: string) => void;
  removeSymbol: (watchlistId: string, symbol: string) => void;
  reorderSymbols: (watchlistId: string, symbols: string[]) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchlists: [
        { id: 'default', name: 'My Watchlist', symbols: ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA'], createdAt: Date.now() },
      ],

      createWatchlist: (name) => {
        const id = crypto.randomUUID();
        set((s) => ({ watchlists: [...s.watchlists, { id, name, symbols: [], createdAt: Date.now() }] }));
        return id;
      },

      deleteWatchlist: (id) => set((s) => ({ watchlists: s.watchlists.filter((w) => w.id !== id) })),

      renameWatchlist: (id, name) => set((s) => ({
        watchlists: s.watchlists.map((w) => (w.id === id ? { ...w, name } : w)),
      })),

      addSymbol: (watchlistId, symbol) => set((s) => ({
        watchlists: s.watchlists.map((w) =>
          w.id === watchlistId && !w.symbols.includes(symbol)
            ? { ...w, symbols: [...w.symbols, symbol] }
            : w,
        ),
      })),

      removeSymbol: (watchlistId, symbol) => set((s) => ({
        watchlists: s.watchlists.map((w) =>
          w.id === watchlistId ? { ...w, symbols: w.symbols.filter((sym) => sym !== symbol) } : w,
        ),
      })),

      reorderSymbols: (watchlistId, symbols) => set((s) => ({
        watchlists: s.watchlists.map((w) => (w.id === watchlistId ? { ...w, symbols } : w)),
      })),
    }),
    {
      name: 'kindvest-watchlists',
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          return {
            watchlists: [
              { id: 'default', name: 'My Watchlist', symbols: ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA'], createdAt: Date.now() },
            ],
          };
        }
        return persistedState as WatchlistState;
      },
    },
  ),
);
