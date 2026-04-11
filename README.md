# Kind Vest - Investment Simulator

> Master the markets and risk nothing. A gamified paper-trading simulator with real market data, historical scenarios, and competitive leaderboards.

<!-- Screenshot placeholder: replace with actual screenshot -->
![Kind Vest Screenshot](docs/screenshot-placeholder.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| State | Zustand v5 (persisted stores) |
| Animation | Framer Motion v12 |
| Charts | Recharts, Lightweight Charts |
| Data | yahoo-finance2 (real market data) |
| Server Cache | @tanstack/react-query v5 |
| Testing | Vitest, Testing Library |
| Language | TypeScript 5 (strict mode) |
| Deployment | Docker, Railway, standalone output |

## Features

- **Paper Trading** -- Buy/sell stocks, ETFs, crypto, bonds, and commodities with fake money at real prices
- **8 Historical Scenarios** -- Relive the Dot-Com Bubble, 2008 Crisis, COVID Crash, and more with real OHLCV data
- **25 XP Levels** -- Progress from "Beginner Investor" to "Wall Street Legend"
- **30 Achievements** -- Five rarity tiers (Common to Legendary) across trading, education, and social categories
- **Advanced Orders** -- Market, limit, stop, stop-limit, trailing stop, and bracket orders
- **Margin Trading** -- Three margin tiers with realistic interest, maintenance margins, and liquidation
- **Short Selling** -- Full short position support with margin requirements
- **Technical Analysis** -- SMA, EMA, RSI, MACD, Bollinger Bands overlay on interactive charts
- **Monte Carlo Simulation** -- Project portfolio growth with configurable parameters
- **Stock Screener** -- Filter the market by price, volume, sector, and performance
- **DCA Calculator, Options P&L, Position Sizing** -- Professional trading tools
- **Leaderboard & Leagues** -- Compete in ranked seasons with promotions and relegation
- **Daily Challenges** -- New trading tasks every day for streak bonuses
- **Vestor AI Coach** -- Context-aware guidance and market commentary
- **Real-Time Alerts** -- Price, percent change, and volume threshold notifications
- **Data Export** -- Download portfolio data as CSV or JSON
- **PWA Support** -- Install on mobile, offline-capable with service worker
- **Cyberpunk Theme** -- Dark glassmorphism UI with neon accents

## Getting Started

### Prerequisites

- Node.js 22+
- npm 10+

### Installation

```bash
git clone https://github.com/your-username/kind-vestment.git
cd kind-vestment
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Testing

```bash
npm test              # Run all tests
npm run test:ui       # Run tests with interactive UI
```

### Linting

```bash
npm run lint          # Check for lint errors
npm run lint:fix      # Auto-fix lint errors
```

## Project Structure

```
src/
  app/                  # Next.js App Router pages
    (mobile)/           # Mobile-optimized layouts
    api/                # API routes (market data, scenarios, trade)
    achievements/       # Achievement gallery
    alerts/             # Price alerts
    dev/                # Developer tools & health dashboard
    leaderboard/        # Competitive rankings
    market/             # Market overview
    profile/            # Player profile
    scenarios/          # Historical scenario challenges
    screener/           # Stock screener
    settings/           # App settings
    simulator/          # Trading simulator
    social/             # Social features
    stocks/             # Individual stock pages
    tools/              # DCA, options, position sizer
    watchlists/         # Watchlist management
  components/
    charts/             # Chart components (candlestick, line, area)
    layout/             # Navigation, sidebar, bottom bar
    settings/           # Settings sub-components
    simulator/          # Trading panels, order forms
    social/             # Social interaction components
    ui/                 # Design system primitives
  lib/                  # Utilities, engines, and business logic
    achievements/       # Achievement definitions
    challenges/         # Daily challenge engine
    indicators/         # Technical indicators (SMA, EMA, RSI, MACD, Bollinger)
  stores/               # Zustand state stores
  types/                # TypeScript type definitions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/my-feature`)
3. Run tests (`npm test`) and ensure they pass
4. Run lint (`npm run lint`) and fix any issues
5. Commit your changes (`git commit -m 'Add my feature'`)
6. Push to the branch (`git push origin feature/my-feature`)
7. Open a Pull Request

## License

MIT License. See [LICENSE](LICENSE) for details.
