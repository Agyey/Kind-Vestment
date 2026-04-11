export function exportAllData() {
  const data: Record<string, unknown> = {};

  if (typeof localStorage === 'undefined') return;

  const keys = [
    'kindvest-player',
    'kindvest-portfolio',
    'kindvest-watchlists',
    'kindvest-social',
    'kindvest-leagues',
    'kindvest-notifications',
    'kindvest-alerts',
    'kindvest-theme',
  ];

  for (const key of keys) {
    const val = localStorage.getItem(key);
    if (val) {
      try {
        data[key] = JSON.parse(val);
      } catch {
        data[key] = val;
      }
    }
  }

  data.exportedAt = new Date().toISOString();
  data.version = '1.0.0';

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kindvest-export-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
