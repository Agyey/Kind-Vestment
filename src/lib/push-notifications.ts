/**
 * Push Notification Infrastructure
 * Uses the browser Notification API for local notifications.
 * Gracefully degrades when permissions are denied or API is unavailable.
 */

// ---- Permission ----

/**
 * Request notification permission from the user.
 * Returns true if permission was granted, false otherwise.
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!('Notification' in window)) return false;

  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;

  const result = await Notification.requestPermission();
  return result === 'granted';
}

/**
 * Check if notifications are currently permitted.
 */
export function isNotificationPermitted(): boolean {
  if (typeof window === 'undefined') return false;
  if (!('Notification' in window)) return false;
  return Notification.permission === 'granted';
}

// ---- Send Notifications ----

interface NotificationOptions {
  icon?: string;
  badge?: string;
  tag?: string;
  requireInteraction?: boolean;
  silent?: boolean;
  data?: unknown;
}

/**
 * Send a local notification immediately.
 * Silently fails if permissions are not granted.
 */
export function sendLocalNotification(
  title: string,
  body: string,
  options?: NotificationOptions,
): Notification | null {
  if (!isNotificationPermitted()) return null;

  try {
    const notification = new Notification(title, {
      body,
      icon: options?.icon ?? '/icons/icon-192x192.png',
      badge: options?.badge ?? '/icons/icon-192x192.png',
      tag: options?.tag,
      requireInteraction: options?.requireInteraction ?? false,
      silent: options?.silent ?? false,
      data: options?.data,
    });

    return notification;
  } catch {
    // Some browsers restrict Notification constructor in certain contexts
    return null;
  }
}

// ---- Scheduled Notifications ----

// Store timeout IDs for daily reminders so they can be cancelled
const scheduledReminders: Map<string, ReturnType<typeof setTimeout>> = new Map();

/**
 * Schedule a daily reminder notification at the given hour (0-23).
 * Uses setTimeout to fire at the next occurrence, then reschedules.
 * Returns a cancel function.
 */
export function scheduleDailyReminder(hour: number): () => void {
  const key = `daily-reminder-${hour}`;

  // Cancel any existing reminder at this hour
  const existing = scheduledReminders.get(key);
  if (existing) clearTimeout(existing);

  function scheduleNext() {
    const now = new Date();
    const next = new Date();
    next.setHours(hour, 0, 0, 0);

    // If the target time has passed today, schedule for tomorrow
    if (next.getTime() <= now.getTime()) {
      next.setDate(next.getDate() + 1);
    }

    const delay = next.getTime() - now.getTime();

    const timeoutId = setTimeout(() => {
      sendLocalNotification(
        'Daily Challenge Available!',
        'A new daily challenge is waiting for you. Open Kind Vest to claim your XP!',
        { tag: 'daily-reminder' },
      );
      // Reschedule for tomorrow
      scheduleNext();
    }, delay);

    scheduledReminders.set(key, timeoutId);
  }

  scheduleNext();

  // Return cancel function
  return () => {
    const id = scheduledReminders.get(key);
    if (id) {
      clearTimeout(id);
      scheduledReminders.delete(key);
    }
  };
}

/**
 * Send a price alert notification.
 */
export function notifyPriceAlert(
  symbol: string,
  price: number,
  direction: 'up' | 'down',
): Notification | null {
  const arrow = direction === 'up' ? 'above' : 'below';
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return sendLocalNotification(
    `Price Alert: ${symbol}`,
    `${symbol} has moved ${arrow} ${formattedPrice}`,
    { tag: `price-alert-${symbol}`, requireInteraction: true },
  );
}

/**
 * Send an achievement unlock notification.
 */
export function notifyAchievement(title: string): Notification | null {
  return sendLocalNotification(
    'Achievement Unlocked!',
    title,
    { tag: 'achievement', silent: false },
  );
}

// ---- Integration with Notification Center ----

/**
 * Send a notification that goes to both the in-app notification center
 * and the browser push notification (if permitted).
 */
export function sendCombinedNotification(
  type: 'trade' | 'social' | 'achievement' | 'alert' | 'education' | 'system',
  title: string,
  message: string,
  actionUrl?: string,
) {
  // Lazy import to avoid circular dependencies
  import('@/stores/useNotificationStore').then(({ useNotificationStore }) => {
    useNotificationStore.getState().addNotification({ type, title, message, actionUrl });
  });

  // Also send browser push if permitted
  sendLocalNotification(title, message, { tag: type });
}
