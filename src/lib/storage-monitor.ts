// Storage monitoring and pruning utilities

export function getLocalStorageUsage(): { used: number; limit: number; percent: number } {
  if (typeof localStorage === 'undefined') return { used: 0, limit: 5_242_880, percent: 0 };

  let totalSize = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      const value = localStorage.getItem(key) ?? '';
      // Each char is 2 bytes in JS strings stored in localStorage
      totalSize += (key.length + value.length) * 2;
    }
  }

  const limit = 5_242_880; // ~5MB typical limit
  return {
    used: totalSize,
    limit,
    percent: (totalSize / limit) * 100,
  };
}

export function pruneOldData(): void {
  if (typeof localStorage === 'undefined') return;

  const { percent } = getLocalStorageUsage();
  if (percent < 80) return;

  // 1. Remove old notification history
  try {
    const notifRaw = localStorage.getItem('kind-invest-notifications');
    if (notifRaw) {
      const parsed = JSON.parse(notifRaw);
      if (parsed?.state?.notifications && Array.isArray(parsed.state.notifications)) {
        parsed.state.notifications = parsed.state.notifications.slice(-50);
        localStorage.setItem('kind-invest-notifications', JSON.stringify(parsed));
      }
    }
  } catch { /* ignore parse errors */ }

  // 2. Trim XP history entries (keep last 100)
  try {
    const playerRaw = localStorage.getItem('kind-invest-player');
    if (playerRaw) {
      const parsed = JSON.parse(playerRaw);
      if (parsed?.state?.xpHistory && Array.isArray(parsed.state.xpHistory)) {
        parsed.state.xpHistory = parsed.state.xpHistory.slice(-100);
        localStorage.setItem('kind-invest-player', JSON.stringify(parsed));
      }
    }
  } catch { /* ignore parse errors */ }

  // 3. Trim portfolio snapshots (keep last 500)
  try {
    const portfolioRaw = localStorage.getItem('kind-invest-portfolio');
    if (portfolioRaw) {
      const parsed = JSON.parse(portfolioRaw);
      if (parsed?.state?.session?.snapshots && Array.isArray(parsed.state.session.snapshots)) {
        parsed.state.session.snapshots = parsed.state.session.snapshots.slice(-500);
        localStorage.setItem('kind-invest-portfolio', JSON.stringify(parsed));
      }
    }
  } catch { /* ignore parse errors */ }
}
