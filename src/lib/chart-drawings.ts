import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type DrawingType = 'trendline' | 'hline' | 'fib' | 'rect' | 'text';

export interface DrawingPoint {
  time: string;
  price: number;
}

export interface Drawing {
  id: string;
  type: DrawingType;
  points: DrawingPoint[];
  color: string;
  label?: string;
}

interface DrawingsState {
  /** Drawings keyed by symbol */
  drawings: Record<string, Drawing[]>;
  addDrawing: (symbol: string, drawing: Drawing) => void;
  removeDrawing: (symbol: string, drawingId: string) => void;
  getDrawings: (symbol: string) => Drawing[];
  clearDrawings: (symbol: string) => void;
}

export const useDrawingsStore = create<DrawingsState>()(
  persist(
    (set, get) => ({
      drawings: {},

      addDrawing: (symbol, drawing) => {
        const current = get().drawings[symbol] ?? [];
        set({
          drawings: {
            ...get().drawings,
            [symbol]: [...current, drawing],
          },
        });
      },

      removeDrawing: (symbol, drawingId) => {
        const current = get().drawings[symbol] ?? [];
        set({
          drawings: {
            ...get().drawings,
            [symbol]: current.filter((d) => d.id !== drawingId),
          },
        });
      },

      getDrawings: (symbol) => {
        return get().drawings[symbol] ?? [];
      },

      clearDrawings: (symbol) => {
        set({
          drawings: {
            ...get().drawings,
            [symbol]: [],
          },
        });
      },
    }),
    { name: 'kind-invest-drawings' },
  ),
);
