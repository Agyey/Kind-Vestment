import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AssetQuote, SearchResult, OHLCVBar, StockFundamentals } from '@/types';

interface MarketState {
  quotes: Record<string, AssetQuote>;
  searchResults: SearchResult[];
  historicalCache: Record<string, OHLCVBar[]>;
  isSearching: boolean;
  fundamentals: Record<string, StockFundamentals>;

  fetchQuotes: (symbols: string[]) => Promise<void>;
  searchAssets: (query: string) => Promise<void>;
  fetchHistorical: (symbol: string, from: string, to: string) => Promise<OHLCVBar[]>;
  updatePrices: (prices: Record<string, number>) => void;
  fetchFundamentals: (symbol: string) => Promise<StockFundamentals | null>;
  setFundamentals: (snapshots: Record<string, StockFundamentals>) => void;
}

export const useMarketStore = create<MarketState>()(
  persist(
    (set, get) => ({
      quotes: {},
      searchResults: [],
      historicalCache: {},
      isSearching: false,
      fundamentals: {},

      fetchQuotes: async (symbols: string[]) => {
        try {
          const params = new URLSearchParams();
          symbols.forEach((s) => params.append('symbols', s));
          const res = await fetch(`/api/market/quote?${params.toString()}`);
          if (!res.ok) throw new Error(`Failed to fetch quotes: ${res.status}`);
          const data: AssetQuote[] = await res.json();

          const updated: Record<string, AssetQuote> = { ...get().quotes };
          for (const quote of data) {
            updated[quote.symbol] = quote;
          }
          set({ quotes: updated });
        } catch (err) {
          console.error('[MarketStore] fetchQuotes error:', err);
        }
      },

      searchAssets: async (query: string) => {
        if (!query.trim()) {
          set({ searchResults: [], isSearching: false });
          return;
        }
        set({ isSearching: true });
        try {
          const res = await fetch(
            `/api/market/search?q=${encodeURIComponent(query)}`,
          );
          if (!res.ok) throw new Error(`Search failed: ${res.status}`);
          const data: SearchResult[] = await res.json();
          set({ searchResults: data, isSearching: false });
        } catch (err) {
          console.error('[MarketStore] searchAssets error:', err);
          set({ searchResults: [], isSearching: false });
        }
      },

      fetchHistorical: async (symbol: string, from: string, to: string) => {
        const cacheKey = `${symbol}:${from}:${to}`;
        const cached = get().historicalCache[cacheKey];
        if (cached) return cached;

        try {
          const params = new URLSearchParams({ symbol, from, to });
          const res = await fetch(`/api/market/historical?${params.toString()}`);
          if (!res.ok) throw new Error(`Historical fetch failed: ${res.status}`);
          const data: OHLCVBar[] = await res.json();

          set({
            historicalCache: {
              ...get().historicalCache,
              [cacheKey]: data,
            },
          });
          return data;
        } catch (err) {
          console.error('[MarketStore] fetchHistorical error:', err);
          return [];
        }
      },

      updatePrices: (prices: Record<string, number>) => {
        const current = get().quotes;
        const updated: Record<string, AssetQuote> = { ...current };

        for (const [symbol, price] of Object.entries(prices)) {
          if (updated[symbol]) {
            const prev = updated[symbol];
            const change = price - prev.previousClose;
            updated[symbol] = {
              ...prev,
              price,
              change,
              changePercent:
                prev.previousClose !== 0
                  ? (change / prev.previousClose) * 100
                  : 0,
              timestamp: Date.now(),
            };
          } else {
            updated[symbol] = {
              symbol,
              name: symbol,
              assetType: 'stock',
              price,
              previousClose: price,
              change: 0,
              changePercent: 0,
              volume: 0,
              timestamp: Date.now(),
            };
          }
        }

        set({ quotes: updated });
      },

      fetchFundamentals: async (symbol: string) => {
        const upper = symbol.toUpperCase();
        const cached = get().fundamentals[upper];
        if (cached) return cached;

        try {
          const res = await fetch(
            `/api/market/fundamentals?symbol=${encodeURIComponent(upper)}`,
          );
          if (!res.ok) throw new Error(`Fundamentals fetch failed: ${res.status}`);
          const data: StockFundamentals = await res.json();

          set({
            fundamentals: {
              ...get().fundamentals,
              [upper]: data,
            },
          });
          return data;
        } catch (err) {
          console.error('[MarketStore] fetchFundamentals error:', err);
          return null;
        }
      },

      setFundamentals: (snapshots: Record<string, StockFundamentals>) => {
        set({
          fundamentals: {
            ...get().fundamentals,
            ...snapshots,
          },
        });
      },
    }),
    {
      name: 'kind-invest-market',
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          return {
            quotes: {},
            searchResults: [],
            historicalCache: {},
            isSearching: false,
            fundamentals: {},
          };
        }
        return persistedState as MarketState;
      },
    },
  ),
);
