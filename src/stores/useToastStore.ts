import { create } from 'zustand';

/* ─── Types ────────────────────────────────────────────── */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  createdAt: number;
  /** ms before auto-dismiss; 0 = manual only */
  duration: number;
  /** paused via hover */
  paused: boolean;
}

interface ToastState {
  toasts: Toast[];
  add: (toast: Omit<Toast, 'id' | 'createdAt' | 'paused'>) => string;
  remove: (id: string) => void;
  pause: (id: string) => void;
  resume: (id: string) => void;
  clear: () => void;
}

/* ─── Duration defaults per type ───────────────────────── */
const defaultDurations: Record<ToastType, number> = {
  success: 3000,
  info: 3000,
  warning: 5000,
  error: 0, // stays until dismissed
};

const MAX_VISIBLE = 5;

let counter = 0;

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],

  add: (toast) => {
    const id = `toast-${++counter}-${Date.now()}`;
    const duration = toast.duration ?? defaultDurations[toast.type];

    set((s) => {
      const next = [
        ...s.toasts,
        { ...toast, id, duration, createdAt: Date.now(), paused: false },
      ];
      // Trim oldest beyond limit
      if (next.length > MAX_VISIBLE) {
        return { toasts: next.slice(next.length - MAX_VISIBLE) };
      }
      return { toasts: next };
    });

    // Schedule auto-dismiss
    if (duration > 0) {
      setTimeout(() => {
        const current = get().toasts.find((t) => t.id === id);
        if (current && !current.paused) {
          get().remove(id);
        }
      }, duration);
    }

    return id;
  },

  remove: (id) => {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  },

  pause: (id) => {
    set((s) => ({
      toasts: s.toasts.map((t) => (t.id === id ? { ...t, paused: true } : t)),
    }));
  },

  resume: (id) => {
    set((s) => ({
      toasts: s.toasts.map((t) => (t.id === id ? { ...t, paused: false } : t)),
    }));

    // Restart auto-dismiss timer on resume
    const toast = get().toasts.find((t) => t.id === id);
    if (toast && toast.duration > 0) {
      setTimeout(() => {
        const current = get().toasts.find((t) => t.id === id);
        if (current && !current.paused) {
          get().remove(id);
        }
      }, toast.duration);
    }
  },

  clear: () => set({ toasts: [] }),
}));

/* ─── Convenience hook ─────────────────────────────────── */
export function useToast() {
  const add = useToastStore((s) => s.add);

  const toast = {
    success: (title: string, description?: string) =>
      add({ type: 'success', title, description, duration: 3000 }),
    error: (title: string, description?: string) =>
      add({ type: 'error', title, description, duration: 0 }),
    warning: (title: string, description?: string) =>
      add({ type: 'warning', title, description, duration: 5000 }),
    info: (title: string, description?: string) =>
      add({ type: 'info', title, description, duration: 3000 }),
  };

  return { toast };
}
