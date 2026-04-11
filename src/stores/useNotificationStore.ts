import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NotificationType = 'trade' | 'social' | 'achievement' | 'alert' | 'education' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  timestamp: number;
  actionUrl?: string;
}

interface NotificationState {
  notifications: AppNotification[];
  preferences: Record<NotificationType, boolean>;
  addNotification: (n: Omit<AppNotification, 'id' | 'read' | 'timestamp'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;
  removeNotification: (id: string) => void;
  unreadCount: () => number;
  setPreference: (type: NotificationType, enabled: boolean) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],
      preferences: {
        trade: true,
        social: true,
        achievement: true,
        alert: true,
        education: true,
        system: true,
      },

      addNotification: (n) => {
        if (!get().preferences[n.type]) return;
        set((s) => ({
          notifications: [
            { ...n, id: crypto.randomUUID(), read: false, timestamp: Date.now() },
            ...s.notifications,
          ].slice(0, 200),
        }));
      },

      markRead: (id) => set((s) => ({
        notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      })),

      markAllRead: () => set((s) => ({
        notifications: s.notifications.map((n) => ({ ...n, read: true })),
      })),

      clearAll: () => set({ notifications: [] }),

      removeNotification: (id) => set((s) => ({
        notifications: s.notifications.filter((n) => n.id !== id),
      })),

      unreadCount: () => get().notifications.filter((n) => !n.read).length,

      setPreference: (type, enabled) => set((s) => ({
        preferences: { ...s.preferences, [type]: enabled },
      })),
    }),
    { name: 'kindvest-notifications' },
  ),
);
