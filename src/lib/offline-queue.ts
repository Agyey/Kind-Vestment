const QUEUE_KEY = 'kindvest-offline-queue';

export interface QueuedTrade {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  type: 'market' | 'limit';
  limitPrice?: number;
  timestamp: number;
}

function getQueue(): QueuedTrade[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveQueue(queue: QueuedTrade[]) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function enqueueTrade(trade: Omit<QueuedTrade, 'id' | 'timestamp'>) {
  const queue = getQueue();
  queue.push({
    ...trade,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  });
  saveQueue(queue);
}

export function dequeueAll(): QueuedTrade[] {
  const queue = getQueue();
  saveQueue([]);
  return queue;
}

export function peekQueue(): QueuedTrade[] {
  return getQueue();
}

export function removeFromQueue(id: string) {
  saveQueue(getQueue().filter((t) => t.id !== id));
}

let syncing = false;

export function startOfflineSync(executeTrade: (trade: QueuedTrade) => Promise<boolean>) {
  if (typeof window === 'undefined') return;

  const sync = async () => {
    if (syncing || !navigator.onLine) return;
    syncing = true;
    const queue = dequeueAll();
    const failed: QueuedTrade[] = [];
    for (const trade of queue) {
      try {
        const ok = await executeTrade(trade);
        if (!ok) failed.push(trade);
      } catch {
        failed.push(trade);
      }
    }
    if (failed.length > 0) saveQueue([...getQueue(), ...failed]);
    syncing = false;
  };

  window.addEventListener('online', sync);
  const interval = setInterval(() => {
    if (navigator.onLine && getQueue().length > 0) sync();
  }, 30_000);

  return () => {
    window.removeEventListener('online', sync);
    clearInterval(interval);
  };
}
