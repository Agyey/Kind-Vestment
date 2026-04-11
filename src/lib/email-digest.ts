interface DigestData {
  playerName: string;
  portfolioValue: number;
  weeklyReturn: number;
  weeklyReturnPercent: number;
  topPositions: { symbol: string; value: number; pnl: number }[];
  tradesThisWeek: number;
  achievementsUnlocked: number;
  currentLevel: number;
  currentStreak: number;
}

export function generateWeeklyDigestHTML(data: DigestData): string {
  const isUp = data.weeklyReturn >= 0;
  const returnColor = isUp ? '#00ff88' : '#ff3366';
  const returnSign = isUp ? '+' : '';

  const positionsHTML = data.topPositions
    .map(
      (p) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #1a1a2e;color:#e2e8f0;font-size:14px">${p.symbol}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #1a1a2e;color:#e2e8f0;font-size:14px;text-align:right">$${p.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #1a1a2e;color:${p.pnl >= 0 ? '#00ff88' : '#ff3366'};font-size:14px;text-align:right">${p.pnl >= 0 ? '+' : ''}$${p.pnl.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
      </tr>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#0a0a0f;font-family:system-ui,-apple-system,sans-serif">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px">
    <div style="text-align:center;padding:24px 0">
      <h1 style="color:#00f0ff;font-size:24px;margin:0">Kind Vest</h1>
      <p style="color:#666;font-size:12px;margin:4px 0 0">Weekly Portfolio Digest</p>
    </div>

    <div style="background:#141423;border:1px solid #1a1a2e;border-radius:12px;padding:24px;margin:16px 0">
      <p style="color:#999;font-size:12px;margin:0 0 4px;text-transform:uppercase">Hello, ${data.playerName}</p>
      <h2 style="color:#fff;font-size:28px;margin:0">$${data.portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h2>
      <p style="color:${returnColor};font-size:18px;margin:8px 0 0;font-weight:700">
        ${returnSign}$${Math.abs(data.weeklyReturn).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        (${returnSign}${data.weeklyReturnPercent.toFixed(2)}%)
      </p>
      <p style="color:#666;font-size:11px;margin:4px 0 0">This week's performance</p>
    </div>

    ${data.topPositions.length > 0 ? `
    <div style="background:#141423;border:1px solid #1a1a2e;border-radius:12px;padding:24px;margin:16px 0">
      <h3 style="color:#fff;font-size:14px;margin:0 0 12px">Top Positions</h3>
      <table style="width:100%;border-collapse:collapse">
        <thead><tr>
          <th style="padding:6px 12px;text-align:left;color:#666;font-size:10px;text-transform:uppercase;border-bottom:1px solid #1a1a2e">Symbol</th>
          <th style="padding:6px 12px;text-align:right;color:#666;font-size:10px;text-transform:uppercase;border-bottom:1px solid #1a1a2e">Value</th>
          <th style="padding:6px 12px;text-align:right;color:#666;font-size:10px;text-transform:uppercase;border-bottom:1px solid #1a1a2e">P&L</th>
        </tr></thead>
        <tbody>${positionsHTML}</tbody>
      </table>
    </div>` : ''}

    <div style="display:flex;gap:12px;margin:16px 0">
      <div style="flex:1;background:#141423;border:1px solid #1a1a2e;border-radius:12px;padding:16px;text-align:center">
        <p style="color:#00f0ff;font-size:24px;margin:0;font-weight:700">${data.tradesThisWeek}</p>
        <p style="color:#666;font-size:10px;margin:4px 0 0;text-transform:uppercase">Trades</p>
      </div>
      <div style="flex:1;background:#141423;border:1px solid #1a1a2e;border-radius:12px;padding:16px;text-align:center">
        <p style="color:#ffd700;font-size:24px;margin:0;font-weight:700">Lv.${data.currentLevel}</p>
        <p style="color:#666;font-size:10px;margin:4px 0 0;text-transform:uppercase">Level</p>
      </div>
      <div style="flex:1;background:#141423;border:1px solid #1a1a2e;border-radius:12px;padding:16px;text-align:center">
        <p style="color:#ff6b6b;font-size:24px;margin:0;font-weight:700">${data.currentStreak}</p>
        <p style="color:#666;font-size:10px;margin:4px 0 0;text-transform:uppercase">Streak</p>
      </div>
    </div>

    <div style="text-align:center;padding:24px 0">
      <p style="color:#444;font-size:11px;margin:0">Kind Vest Investment Simulator</p>
    </div>
  </div>
</body>
</html>`;
}
