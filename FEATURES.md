# Kind-Vest: Complete Feature Specification

## Market Context
- **Market size**: $10.8B online trading platform market (2025), growing to $18.5B by 2034
- **Financial literacy apps**: Growing at 13.9% CAGR through 2033
- **Target**: 400M+ active investment app users globally, 54% of Gen Z investing by age 21
- **Key gap**: No single platform combines great charting + great mobile + structured education + meaningful gamification + social features
- **School opportunity**: 41 US states now mandate financial literacy education

---

# TIER 1: MUST-HAVES (Core Platform)

These are non-negotiable features required for a functional, competitive investment simulator.

---

## 1. CORE TRADING ENGINE

### 1.1 Order Execution
- [ ] 1.1.1 Market orders — instant fill at current price
- [ ] 1.1.2 Limit orders — buy/sell at specified price or better
- [ ] 1.1.3 Stop orders — trigger market order at stop price
- [ ] 1.1.4 Stop-limit orders — stop triggers a limit order
- [ ] 1.1.5 Trailing stop orders — dynamic stop that follows price
- [ ] 1.1.6 Good-til-cancelled (GTC) vs day orders
- [ ] 1.1.7 Order modification — edit pending orders
- [ ] 1.1.8 Order cancellation with confirmation dialog
- [ ] 1.1.9 Partial fills for limit orders based on volume
- [ ] 1.1.10 Order status tracking (pending, filled, partial, cancelled, expired)
- [ ] 1.1.11 Fill price notification toast
- [ ] 1.1.12 Order history with full audit trail
- [ ] 1.1.13 Estimated commission/fees display (even if $0, teach the concept)

### 1.2 Position Management
- [ ] 1.2.1 Real-time position tracking with live P&L
- [ ] 1.2.2 Average cost basis calculation (FIFO)
- [ ] 1.2.3 Unrealized P&L per position ($ and %)
- [ ] 1.2.4 Realized P&L tracking (after selling)
- [ ] 1.2.5 Position sizing calculator (% of portfolio)
- [ ] 1.2.6 Position weight in portfolio (% allocation)
- [ ] 1.2.7 Break-even price display
- [ ] 1.2.8 Day's gain/loss per position
- [ ] 1.2.9 Total cost basis vs current market value
- [ ] 1.2.10 Quick-close position button (sell all shares)

### 1.3 Portfolio Management
- [ ] 1.3.1 Total portfolio value display (big, prominent)
- [ ] 1.3.2 Total P&L ($ and %) since inception
- [ ] 1.3.3 Daily P&L
- [ ] 1.3.4 Cash balance display
- [ ] 1.3.5 Buying power calculation
- [ ] 1.3.6 Portfolio snapshots at regular intervals
- [ ] 1.3.7 Asset allocation breakdown by type (stocks, ETFs, crypto, bonds, commodities)
- [ ] 1.3.8 Sector allocation breakdown
- [ ] 1.3.9 Geographic allocation (US vs international)
- [ ] 1.3.10 Concentration risk indicator (% in single position)
- [ ] 1.3.11 Portfolio beta calculation
- [ ] 1.3.12 Multiple portfolio/session support
- [ ] 1.3.13 Session archiving and historical review

### 1.4 Asset Coverage
- [ ] 1.4.1 US stocks (NYSE, NASDAQ)
- [ ] 1.4.2 ETFs (SPY, QQQ, VTI, sector ETFs)
- [ ] 1.4.3 Cryptocurrency (BTC, ETH, SOL, top 20)
- [ ] 1.4.4 Bond ETFs (TLT, BND, AGG)
- [ ] 1.4.5 Commodity futures/ETFs (GLD, SLV, USO)
- [ ] 1.4.6 International stock ETFs (EEM, EFA, FXI)
- [ ] 1.4.7 REITs (VNQ, IYR)
- [ ] 1.4.8 Asset type categorization and filtering
- [ ] 1.4.9 Minimum 5,000+ tradeable symbols
- [ ] 1.4.10 Symbol search with autocomplete (fuzzy matching)

---

## 2. MARKET DATA

### 2.1 Real-Time Data
- [ ] 2.1.1 Live stock quotes (price, change, change%, volume)
- [ ] 2.1.2 Bid/ask spread display
- [ ] 2.1.3 Market cap display
- [ ] 2.1.4 52-week high/low
- [ ] 2.1.5 Day's range (high/low)
- [ ] 2.1.6 Previous close
- [ ] 2.1.7 Opening price
- [ ] 2.1.8 Average volume (10-day, 30-day)
- [ ] 2.1.9 Price refresh every 15 seconds minimum
- [ ] 2.1.10 Market status indicator (open/closed/pre-market/after-hours)
- [ ] 2.1.11 Price change flash animation (green/red cell highlight)

### 2.2 Historical Data
- [ ] 2.2.1 Daily OHLCV data going back 20+ years
- [ ] 2.2.2 Weekly and monthly aggregations
- [ ] 2.2.3 Adjustments for splits and dividends
- [ ] 2.2.4 Data caching for performance (24h for historical, 15s for quotes)
- [ ] 2.2.5 Bulk data fetch for scenario loading

### 2.3 Fundamentals Data
- [ ] 2.3.1 P/E ratio (trailing and forward)
- [ ] 2.3.2 EPS (earnings per share)
- [ ] 2.3.3 Market cap with size category (Micro/Small/Mid/Large/Mega)
- [ ] 2.3.4 Dividend yield and ex-dividend date
- [ ] 2.3.5 Beta (volatility vs market)
- [ ] 2.3.6 52-week high/low
- [ ] 2.3.7 Sector and industry classification
- [ ] 2.3.8 Revenue growth (YoY)
- [ ] 2.3.9 Profit margin
- [ ] 2.3.10 Debt-to-equity ratio
- [ ] 2.3.11 Return on equity (ROE)
- [ ] 2.3.12 Price-to-book ratio
- [ ] 2.3.13 Price-to-sales ratio
- [ ] 2.3.14 Free cash flow
- [ ] 2.3.15 Shares outstanding
- [ ] 2.3.16 Insider ownership %
- [ ] 2.3.17 Institutional ownership %

### 2.4 News & Sentiment
- [ ] 2.4.1 Symbol-specific news feed
- [ ] 2.4.2 General market news
- [ ] 2.4.3 News source attribution
- [ ] 2.4.4 Publish timestamp
- [ ] 2.4.5 Bullish/bearish/neutral sentiment tags
- [ ] 2.4.6 News ticker (scrolling headline bar)

---

## 3. CHARTS & VISUALIZATION

### 3.1 Chart Types
- [ ] 3.1.1 Candlestick chart (OHLC bodies) — primary
- [ ] 3.1.2 Line chart (closing price)
- [ ] 3.1.3 Area chart (filled line, for portfolio value)
- [ ] 3.1.4 OHLC bar chart
- [ ] 3.1.5 Heikin-Ashi smoothed candles
- [ ] 3.1.6 Volume bars overlay (bottom 20-25% of chart)
- [ ] 3.1.7 Baseline chart (colored above/below reference)

### 3.2 Chart Interaction
- [ ] 3.2.1 Crosshair cursor with price/time tooltip
- [ ] 3.2.2 Pan (drag to scroll timeline)
- [ ] 3.2.3 Zoom (pinch or scroll wheel)
- [ ] 3.2.4 Auto-fit content to viewport
- [ ] 3.2.5 Fullscreen chart mode
- [ ] 3.2.6 Time range selector (1D, 1W, 1M, 3M, 6M, 1Y, 5Y, All)
- [ ] 3.2.7 Price scale toggle (linear vs logarithmic)
- [ ] 3.2.8 Chart screenshot/export
- [ ] 3.2.9 Responsive resizing (ResizeObserver)
- [ ] 3.2.10 Touch gestures for mobile (pinch zoom, swipe pan)

### 3.3 Technical Indicators
- [ ] 3.3.1 SMA (Simple Moving Average) — 10, 20, 50, 100, 200
- [ ] 3.3.2 EMA (Exponential Moving Average) — 9, 12, 21, 26, 50
- [ ] 3.3.3 VWAP (Volume Weighted Average Price)
- [ ] 3.3.4 Bollinger Bands (20, 2σ)
- [ ] 3.3.5 RSI (Relative Strength Index, 14)
- [ ] 3.3.6 MACD (12, 26, 9) with signal line and histogram
- [ ] 3.3.7 Stochastic Oscillator
- [ ] 3.3.8 ATR (Average True Range)
- [ ] 3.3.9 OBV (On Balance Volume)
- [ ] 3.3.10 Ichimoku Cloud
- [ ] 3.3.11 Parabolic SAR
- [ ] 3.3.12 ADX (Average Directional Index)
- [ ] 3.3.13 CCI (Commodity Channel Index)
- [ ] 3.3.14 Williams %R
- [ ] 3.3.15 Fibonacci Retracement overlay
- [ ] 3.3.16 Custom indicator configuration (period, color)
- [ ] 3.3.17 Multiple indicators simultaneously on one chart
- [ ] 3.3.18 Indicator panel (below main chart) for oscillators

### 3.4 Drawing Tools
- [ ] 3.4.1 Trend line
- [ ] 3.4.2 Horizontal line (support/resistance)
- [ ] 3.4.3 Fibonacci retracement tool
- [ ] 3.4.4 Rectangle/box selection
- [ ] 3.4.5 Text annotation
- [ ] 3.4.6 Price alert level line
- [ ] 3.4.7 Parallel channel
- [ ] 3.4.8 Drawing persistence (save across sessions)

### 3.5 Portfolio Charts
- [ ] 3.5.1 Portfolio value over time (area chart)
- [ ] 3.5.2 Benchmark comparison overlay (SPY, QQQ)
- [ ] 3.5.3 Asset allocation pie/donut chart
- [ ] 3.5.4 Sector allocation chart
- [ ] 3.5.5 Daily returns bar chart
- [ ] 3.5.6 Drawdown chart (peak-to-trough)
- [ ] 3.5.7 Cumulative returns chart (normalized to 100)
- [ ] 3.5.8 Top/bottom performers ranked list
- [ ] 3.5.9 Real sparklines in positions table (from historical data)

### 3.6 Chart Comparison
- [ ] 3.6.1 Overlay multiple tickers on one chart
- [ ] 3.6.2 Normalize to percentage change mode
- [ ] 3.6.3 Split-screen chart comparison
- [ ] 3.6.4 Benchmark line overlay (S&P 500 default)

---

## 4. RESEARCH & ANALYSIS

### 4.1 Stock Research Page
- [ ] 4.1.1 Company overview (description, sector, industry, employees, website)
- [ ] 4.1.2 Key statistics dashboard (P/E, EPS, market cap, dividend, beta)
- [ ] 4.1.3 Financial statements summary (revenue, net income, operating margin)
- [ ] 4.1.4 Analyst ratings consensus (buy/hold/sell)
- [ ] 4.1.5 Price target (high, low, mean)
- [ ] 4.1.6 Earnings history chart (EPS actual vs estimate)
- [ ] 4.1.7 Revenue trend chart (quarterly/annual)
- [ ] 4.1.8 Peer comparison table
- [ ] 4.1.9 Competitor list with key metrics side-by-side
- [ ] 4.1.10 52-week range visual bar (current position indicator)

### 4.2 Screener
- [ ] 4.2.1 Stock screener with filters (market cap, P/E, sector, dividend yield, price range)
- [ ] 4.2.2 Pre-built screens (value stocks, growth stocks, dividend kings, high beta)
- [ ] 4.2.3 Custom screen builder
- [ ] 4.2.4 Screen results table with sortable columns
- [ ] 4.2.5 Save custom screens

### 4.3 Watchlist
- [ ] 4.3.1 Create multiple named watchlists
- [ ] 4.3.2 Add/remove symbols
- [ ] 4.3.3 Drag-and-drop reordering
- [ ] 4.3.4 Live price updates on watchlist
- [ ] 4.3.5 Mini sparklines per symbol in watchlist
- [ ] 4.3.6 Color-coded gain/loss in watchlist
- [ ] 4.3.7 Quick-trade button from watchlist
- [ ] 4.3.8 Watchlist persistence (localStorage/account)

### 4.4 Market Overview
- [ ] 4.4.1 Major indices display (S&P 500, NASDAQ, DOW, Russell 2000)
- [ ] 4.4.2 Sector performance heatmap
- [ ] 4.4.3 Market movers (top gainers, top losers, most active)
- [ ] 4.4.4 Market sentiment indicator (fear/greed style)
- [ ] 4.4.5 Economic calendar (upcoming earnings, Fed meetings, CPI releases)
- [ ] 4.4.6 Pre-market / after-hours price display
- [ ] 4.4.7 Cryptocurrency market overview

---

## 5. SCENARIO SIMULATION ENGINE

### 5.1 Simulation Core
- [ ] 5.1.1 Real historical OHLCV data for all scenarios (not mock data)
- [ ] 5.1.2 Day-by-day time progression
- [ ] 5.1.3 Adjustable simulation speed (1x, 2x, 5x, 10x, 25x, 50x)
- [ ] 5.1.4 Play/pause/step controls
- [ ] 5.1.5 "Step forward 1 day" button for manual advancing
- [ ] 5.1.6 Simulation progress bar with percentage
- [ ] 5.1.7 Current simulation date prominently displayed
- [ ] 5.1.8 Event trigger system (fire events on specific dates)
- [ ] 5.1.9 Pre-scenario historical data (2 years before start)
- [ ] 5.1.10 Portfolio value tracking throughout simulation
- [ ] 5.1.11 Periodic portfolio snapshots for charting

### 5.2 Scenario Content
- [ ] 5.2.1 Minimum 10 historical scenarios
- [ ] 5.2.2 Easy/Medium/Hard difficulty tiers
- [ ] 5.2.3 Scenario briefing with market context
- [ ] 5.2.4 Strategy hints and indicators to watch
- [ ] 5.2.5 Historical events with headlines and descriptions
- [ ] 5.2.6 Impact indicators on events (positive/negative/neutral)
- [ ] 5.2.7 Available symbols per scenario (curated)
- [ ] 5.2.8 Starting cash amount per scenario
- [ ] 5.2.9 Historical fundamentals snapshots for each scenario period

### 5.3 Scoring & Results
- [ ] 5.3.1 Final portfolio value vs starting capital
- [ ] 5.3.2 Total return percentage
- [ ] 5.3.3 Sharpe ratio calculation
- [ ] 5.3.4 Maximum drawdown calculation
- [ ] 5.3.5 Diversification score (HHI-based)
- [ ] 5.3.6 Overall composite score (0-100)
- [ ] 5.3.7 Letter grade (S/A/B/C/D/F)
- [ ] 5.3.8 Score breakdown with weights displayed
- [ ] 5.3.9 XP reward scaled by grade
- [ ] 5.3.10 Post-scenario performance chart (portfolio vs benchmark)
- [ ] 5.3.11 Results screen with animated grade reveal
- [ ] 5.3.12 "What-if" analysis — what if you held vs traded

---

## 6. EDUCATION SYSTEM

### 6.1 Guided Tutorial
- [ ] 6.1.1 Step-by-step tutorial scenario for first-time users
- [ ] 6.1.2 Tutorial overlay with spotlight highlighting
- [ ] 6.1.3 Coach character with speech bubbles
- [ ] 6.1.4 Progressive steps: view symbols → read fundamentals → buy → watch → sell → review
- [ ] 6.1.5 Tutorial auto-pauses simulation at key moments
- [ ] 6.1.6 "Skip tutorial" option
- [ ] 6.1.7 Tutorial completion tracking (never show again)
- [ ] 6.1.8 Tutorial replay option from settings

### 6.2 Education Tooltips
- [ ] 6.2.1 Info icon on every financial metric
- [ ] 6.2.2 Tooltip popover with: title, short explanation, "Pro Tip", healthy range
- [ ] 6.2.3 Learn Mode toggle (auto-expand all tooltips)
- [ ] 6.2.4 Tooltip dismissal tracking
- [ ] 6.2.5 Education content for 15+ metrics (P/E, EPS, beta, Sharpe, etc.)

### 6.3 In-Game Coach
- [ ] 6.3.1 Event-triggered coach messages during scenarios
- [ ] 6.3.2 Portfolio-condition coach alerts (undiversified, too much cash, etc.)
- [ ] 6.3.3 Coach tone variants (encouraging, warning, tip, celebration)
- [ ] 6.3.4 Coach message queue (one at a time, dismiss to see next)
- [ ] 6.3.5 Coach card with animated entrance

### 6.4 Learning Resources
- [ ] 6.4.1 Glossary of investment terms
- [ ] 6.4.2 "What is..." page for each concept (P/E ratio, market cap, etc.)
- [ ] 6.4.3 Investing basics course (10+ chapters)
- [ ] 6.4.4 Technical analysis basics guide
- [ ] 6.4.5 Risk management primer
- [ ] 6.4.6 Asset class explainers (stocks, bonds, ETFs, crypto, commodities)

---

## 7. GAMIFICATION

### 7.1 XP & Levels
- [ ] 7.1.1 XP awarded for: trades, scenario completions, daily challenges, achievements
- [ ] 7.1.2 25+ levels with unique titles
- [ ] 7.1.3 Level-up animation (particle effects, fanfare)
- [ ] 7.1.4 Level-based feature unlocking (limit orders at L5, hard scenarios at L10)
- [ ] 7.1.5 XP progress bar in top bar (always visible)
- [ ] 7.1.6 Level badge display

### 7.2 Achievements
- [ ] 7.2.1 30+ achievements across categories (trading, scenario, portfolio, milestone, hidden)
- [ ] 7.2.2 Rarity tiers (common, uncommon, rare, epic, legendary)
- [ ] 7.2.3 Achievement unlock notification (toast + sound)
- [ ] 7.2.4 Achievement gallery page
- [ ] 7.2.5 Locked achievements shown as silhouettes
- [ ] 7.2.6 Hidden achievements with secret conditions
- [ ] 7.2.7 Achievement progress tracking (e.g., "5/10 trades")

### 7.3 Daily Challenges
- [ ] 7.3.1 New challenge every day (deterministic per date)
- [ ] 7.3.2 Challenge card with description and reward
- [ ] 7.3.3 Progress indicator during the day
- [ ] 7.3.4 XP reward on completion
- [ ] 7.3.5 Streak tracking for consecutive daily completions

### 7.4 Leaderboard
- [ ] 7.4.1 Per-scenario leaderboards (sorted by score)
- [ ] 7.4.2 Overall XP leaderboard
- [ ] 7.4.3 Weekly/monthly/all-time filters
- [ ] 7.4.4 Top 3 with special styling (gold/silver/bronze)
- [ ] 7.4.5 Current user position highlighted

---

## 8. UI/UX FOUNDATION

### 8.1 Layout
- [ ] 8.1.1 Collapsible sidebar navigation (icon-only by default, expand on hover)
- [ ] 8.1.2 Top bar with branding, XP, level, cash balance
- [ ] 8.1.3 Main content area with proper padding
- [ ] 8.1.4 Responsive design (desktop, tablet, mobile)
- [ ] 8.1.5 Grid background pattern
- [ ] 8.1.6 Consistent page transitions (fade + slide)
- [ ] 8.1.7 Loading states for all async operations

### 8.2 Dark Theme
- [ ] 8.2.1 Near-black background (#0a0a0f to #0d0d0f)
- [ ] 8.2.2 Glass-morphism cards (backdrop-blur, semi-transparent)
- [ ] 8.2.3 Neon accent colors (cyan for primary, green for profit, red for loss)
- [ ] 8.2.4 Subtle glow effects on interactive elements
- [ ] 8.2.5 Off-white text (#e8e8ed, never pure white)
- [ ] 8.2.6 Consistent border styling (1px, rgba white 6-12%)
- [ ] 8.2.7 Card border radius (12-16px)
- [ ] 8.2.8 Button border radius (8-12px)

### 8.3 Typography
- [ ] 8.3.1 Inter/Geist Sans for UI text
- [ ] 8.3.2 Geist Mono / JetBrains Mono for numbers and prices
- [ ] 8.3.3 Tabular numeric font variant for price columns
- [ ] 8.3.4 Consistent heading hierarchy (h1-h4)
- [ ] 8.3.5 Small caps for labels (10-11px, uppercase, letter-spacing)

### 8.4 Components
- [ ] 8.4.1 GlowCard — card with configurable glow color
- [ ] 8.4.2 NeonButton — button with glow hover (primary/success/danger/ghost)
- [ ] 8.4.3 CyberpunkBadge — difficulty/rarity/status badge
- [ ] 8.4.4 AnimatedNumber — counting number with easing
- [ ] 8.4.5 ProgressBar — animated fill with glow
- [ ] 8.4.6 Sparkline — inline SVG mini chart
- [ ] 8.4.7 LoadingSpinner — cyan spinning indicator
- [ ] 8.4.8 Skeleton loader — shimmer placeholders
- [ ] 8.4.9 Toast notifications (success, error, warning, info)
- [ ] 8.4.10 Modal/Dialog with backdrop blur
- [ ] 8.4.11 Dropdown/Select with dark styling
- [ ] 8.4.12 Input fields with focus ring (cyan glow)
- [ ] 8.4.13 Toggle switch
- [ ] 8.4.14 Tabs component
- [ ] 8.4.15 Tooltip component

### 8.5 Animations
- [ ] 8.5.1 Page entrance animations (staggered children)
- [ ] 8.5.2 Hover scale on cards (1.02x)
- [ ] 8.5.3 Button press feedback (scale 0.97x)
- [ ] 8.5.4 Number count-up/down on value changes
- [ ] 8.5.5 Achievement unlock slide-in toast
- [ ] 8.5.6 Level-up celebration (full-screen particles)
- [ ] 8.5.7 Chart data loading skeleton shimmer
- [ ] 8.5.8 Trade execution flash on position row
- [ ] 8.5.9 Reduced motion support (@media prefers-reduced-motion)
- [ ] 8.5.10 Smooth scroll behavior

### 8.6 Data Persistence
- [ ] 8.6.1 localStorage for: player profile, sessions, settings, watchlists
- [ ] 8.6.2 Data versioning for schema migrations
- [ ] 8.6.3 Export/import data as JSON
- [ ] 8.6.4 Storage size monitoring (warn near 5MB limit)
- [ ] 8.6.5 Clear data / reset all option

---

# TIER 2: GAME-CHANGERS (Competitive Edge)

These features take Kind-Vest from "another paper trading app" to an uncontested market position. Each one addresses a specific gap identified in competitive research.

---

## 9. AI-POWERED COACH (Gap: No competitor has this)

### 9.1 AI Trade Analysis
- [ ] 9.1.1 AI reviews every trade and provides feedback ("You bought at the high of the day — here's why timing matters less than you think")
- [ ] 9.1.2 Pattern detection in user behavior (overtrading, revenge trading, FOMO buying)
- [ ] 9.1.3 Risk assessment before trade execution ("This would put 40% of your portfolio in one stock")
- [ ] 9.1.4 Personalized strategy suggestions based on portfolio and goals
- [ ] 9.1.5 "What would Warren Buffett do?" — AI generates analysis from famous investor perspectives

### 9.2 AI Portfolio Review
- [ ] 9.2.1 Weekly portfolio health report (generated by AI)
- [ ] 9.2.2 Diversification recommendations
- [ ] 9.2.3 Risk-adjusted performance analysis
- [ ] 9.2.4 Behavioral bias detection report (loss aversion, anchoring, recency bias)
- [ ] 9.2.5 Comparison to optimal strategies ("If you had held SPY instead...")
- [ ] 9.2.6 Tax-loss harvesting education (simulate tax implications)

### 9.3 AI Chat Interface
- [ ] 9.3.1 Natural language Q&A about any stock ("Tell me about AAPL's fundamentals")
- [ ] 9.3.2 "Explain this chart pattern" — screenshot/share chart to AI
- [ ] 9.3.3 "Should I sell?" advisor (educational, never financial advice)
- [ ] 9.3.4 AI explains news impact on specific stocks
- [ ] 9.3.5 Voice-to-text queries (mobile)

---

## 10. TRADE JOURNAL (Gap: No simulator has integrated journaling)

### 10.1 Automatic Trade Logging
- [ ] 10.1.1 Every trade auto-logged with: entry/exit price, P&L, duration, reason tags
- [ ] 10.1.2 Pre-trade note prompt ("Why are you making this trade?")
- [ ] 10.1.3 Post-trade reflection prompt ("How did this trade go? What would you change?")
- [ ] 10.1.4 Emotion tagging (confident, nervous, FOMO, bored, revenge)
- [ ] 10.1.5 Strategy tagging (momentum, value, breakout, mean-reversion)
- [ ] 10.1.6 Screenshot of chart at entry/exit saved automatically

### 10.2 Journal Analytics
- [ ] 10.2.1 Win rate by: time of day, day of week, strategy, emotion
- [ ] 10.2.2 Average hold time for winners vs losers
- [ ] 10.2.3 Best/worst performing strategies
- [ ] 10.2.4 Profit factor (gross profit / gross loss)
- [ ] 10.2.5 Expectancy (average $ per trade)
- [ ] 10.2.6 Emotional pattern analysis (do FOMO trades lose more?)
- [ ] 10.2.7 Trade frequency analysis (overtrading detection)
- [ ] 10.2.8 Calendar heatmap of trading activity and P&L
- [ ] 10.2.9 Monthly/weekly P&L summary reports

---

## 11. SOCIAL & MULTIPLAYER (Gap: No simulator does social well)

### 11.1 Social Profiles
- [ ] 11.1.1 Public profile page with avatar, level, achievements, stats
- [ ] 11.1.2 Trading track record (win rate, average return, total trades)
- [ ] 11.1.3 Achievement showcase (pin top 5 achievements)
- [ ] 11.1.4 Portfolio performance graph (public, %-based not $-based for privacy)
- [ ] 11.1.5 Follow other users
- [ ] 11.1.6 Follower/following counts

### 11.2 Social Feed
- [ ] 11.2.1 Activity feed showing trades from followed users
- [ ] 11.2.2 Trade cards with: user, action, ticker, optional thesis, P&L
- [ ] 11.2.3 Like and comment on trades
- [ ] 11.2.4 Share trade to external social media (generate OG image card)
- [ ] 11.2.5 Trending trades feed (most discussed/copied)
- [ ] 11.2.6 $TICKER mentions linking to stock pages

### 11.3 Multiplayer Competitions
- [ ] 11.3.1 Create private trading rooms (invite friends via link)
- [ ] 11.3.2 Real-time leaderboard within the room
- [ ] 11.3.3 Time-limited competitions (1 day, 1 week, 1 month)
- [ ] 11.3.4 Custom competition rules (starting cash, allowed assets, etc.)
- [ ] 11.3.5 Live spectator mode (watch other players' trades in real-time)
- [ ] 11.3.6 Team competitions (2v2, 3v3 portfolio battles)
- [ ] 11.3.7 Tournament brackets with elimination rounds
- [ ] 11.3.8 Global weekly competition with prize pool (XP/badges)

### 11.4 Copy Trading (Paper)
- [ ] 11.4.1 Follow a top trader's paper portfolio
- [ ] 11.4.2 Auto-mirror their trades proportionally
- [ ] 11.4.3 Copy trading P&L tracking
- [ ] 11.4.4 Leaderboard of copyable traders (sorted by performance)
- [ ] 11.4.5 One-click copy with allocation amount

### 11.5 Discussion
- [ ] 11.5.1 Per-stock discussion threads
- [ ] 11.5.2 Bullish/bearish sentiment voting per stock
- [ ] 11.5.3 Aggregate sentiment display on stock pages
- [ ] 11.5.4 @mention and $TICKER linking in comments
- [ ] 11.5.5 Upvote/downvote on discussion posts

---

## 12. ADVANCED SIMULATION MODES (Gap: Only TradingView has replay)

### 12.1 Bar Replay Mode
- [ ] 12.1.1 Pick any stock + any historical date
- [ ] 12.1.2 Replay price action bar-by-bar
- [ ] 12.1.3 Practice trading as if live
- [ ] 12.1.4 Track P&L in replay mode
- [ ] 12.1.5 Adjustable replay speed
- [ ] 12.1.6 Reveal date after session ends (blind practice)

### 12.2 "What-If" Scenario Builder
- [ ] 12.2.1 User creates custom scenarios (pick date range, symbols)
- [ ] 12.2.2 "What if I had invested $X in Y on date Z" calculator
- [ ] 12.2.3 Compare multiple "what-if" scenarios side by side
- [ ] 12.2.4 DCA (Dollar-Cost Averaging) simulator
- [ ] 12.2.5 Lump sum vs DCA comparison tool

### 12.3 Monte Carlo Simulations
- [ ] 12.3.1 Project portfolio forward using 1,000+ random simulations
- [ ] 12.3.2 Probability distribution of outcomes (5th, 25th, 50th, 75th, 95th percentile)
- [ ] 12.3.3 Probability of reaching specific targets
- [ ] 12.3.4 Visual fan chart showing outcome distribution
- [ ] 12.3.5 Retirement planning simulator

### 12.4 Flash Crash Mode
- [ ] 12.4.1 Compressed time scenarios where crashes happen in seconds not months
- [ ] 12.4.2 Reaction time scoring (how fast did you act?)
- [ ] 12.4.3 Circuit breaker simulation (market halts)
- [ ] 12.4.4 Recovery tracking after crash events

### 12.5 Options Trading Simulator
- [ ] 12.5.1 Options chain display (calls and puts)
- [ ] 12.5.2 Buy/sell calls and puts
- [ ] 12.5.3 Greeks display (delta, gamma, theta, vega)
- [ ] 12.5.4 P&L diagram for option positions
- [ ] 12.5.5 Multi-leg strategy builder (spreads, straddles, iron condors)
- [ ] 12.5.6 Options expiration simulation
- [ ] 12.5.7 Implied volatility display and charts

---

## 13. MOBILE-FIRST EXPERIENCE (Gap: Most simulators have weak mobile)

### 13.1 Responsive Design
- [ ] 13.1.1 Mobile-optimized layout (single column, bottom nav)
- [ ] 13.1.2 Touch-optimized chart interactions (pinch zoom, swipe)
- [ ] 13.1.3 Thumb-zone navigation (critical actions in bottom third)
- [ ] 13.1.4 Large touch targets (minimum 44x44px)
- [ ] 13.1.5 Swipe gestures for navigation (swipe between tabs)
- [ ] 13.1.6 Pull-to-refresh on price data
- [ ] 13.1.7 Bottom sheet modals for trade entry (mobile UX pattern)
- [ ] 13.1.8 Haptic feedback on trade execution (vibration API)

### 13.2 PWA (Progressive Web App)
- [ ] 13.2.1 Installable as native app (Add to Home Screen)
- [ ] 13.2.2 Offline mode for portfolio review and journal
- [ ] 13.2.3 Push notifications for price alerts and daily challenges
- [ ] 13.2.4 App icon and splash screen
- [ ] 13.2.5 Service worker for caching

---

## 14. PERSONALIZATION & SETTINGS

### 14.1 Theme Customization
- [ ] 14.1.1 Light mode option (in addition to dark)
- [ ] 14.1.2 Custom accent color picker
- [ ] 14.1.3 Chart color scheme preferences (candlestick colors)
- [ ] 14.1.4 Font size settings (small/medium/large)
- [ ] 14.1.5 Compact vs comfortable density mode

### 14.2 Dashboard Customization
- [ ] 14.2.1 Drag-and-drop widget rearrangement
- [ ] 14.2.2 Add/remove dashboard widgets
- [ ] 14.2.3 Widget resize
- [ ] 14.2.4 Save multiple dashboard layouts
- [ ] 14.2.5 Reset to default layout

### 14.3 Notification Preferences
- [ ] 14.3.1 Price alert creation (above/below threshold)
- [ ] 14.3.2 Achievement notification toggle
- [ ] 14.3.3 Daily challenge reminder toggle
- [ ] 14.3.4 Sound effects toggle (trade sounds, achievement chimes)
- [ ] 14.3.5 Volume control for sounds

### 14.4 Accessibility
- [ ] 14.4.1 Color blind mode (blue/orange instead of green/red)
- [ ] 14.4.2 High contrast mode
- [ ] 14.4.3 Screen reader compatibility (ARIA labels on all interactive elements)
- [ ] 14.4.4 Chart data tables for screen readers
- [ ] 14.4.5 Reduced motion mode
- [ ] 14.4.6 Keyboard navigation for all features
- [ ] 14.4.7 Focus-visible indicators

---

## 15. POWER USER FEATURES

### 15.1 Keyboard Shortcuts
- [ ] 15.1.1 `Cmd/Ctrl+K` — Command palette (search everything)
- [ ] 15.1.2 `B` — Open buy dialog
- [ ] 15.1.3 `S` — Open sell dialog
- [ ] 15.1.4 `/` — Focus search
- [ ] 15.1.5 `1-9` — Switch chart timeframes
- [ ] 15.1.6 `Space` — Play/pause simulation
- [ ] 15.1.7 `Esc` — Close modal/panel
- [ ] 15.1.8 `F` — Fullscreen chart
- [ ] 15.1.9 Arrow keys — Navigate watchlist
- [ ] 15.1.10 `?` — Show keyboard shortcuts help

### 15.2 Command Palette
- [ ] 15.2.1 Fuzzy search across: tickers, pages, actions, settings
- [ ] 15.2.2 Recent searches
- [ ] 15.2.3 Category grouping in results
- [ ] 15.2.4 Action execution directly from palette
- [ ] 15.2.5 Keyboard arrow navigation

### 15.3 Advanced Analytics
- [ ] 15.3.1 Sharpe ratio tracking over time
- [ ] 15.3.2 Sortino ratio
- [ ] 15.3.3 Maximum drawdown chart
- [ ] 15.3.4 Calmar ratio
- [ ] 15.3.5 Value at Risk (VaR) estimation
- [ ] 15.3.6 Rolling returns by period
- [ ] 15.3.7 Correlation matrix between holdings
- [ ] 15.3.8 Beta-adjusted returns
- [ ] 15.3.9 Treynor ratio

---

## 16. CLASSROOM / B2B MODE (Gap: $3.8B market, 41 states mandate)

### 16.1 Teacher Dashboard
- [ ] 16.1.1 Create class with invite code
- [ ] 16.1.2 Student progress overview (table with key metrics)
- [ ] 16.1.3 Assignment creation (complete scenario X by date Y)
- [ ] 16.1.4 Grade export (CSV/PDF)
- [ ] 16.1.5 Configurable game settings (allowed assets, starting cash, duration)
- [ ] 16.1.6 Trade Notes requirement (students must justify every trade)
- [ ] 16.1.7 Student data privacy controls (no PII exposed)
- [ ] 16.1.8 Class leaderboard

### 16.2 Curriculum Alignment
- [ ] 16.2.1 Lesson plans aligned to state financial literacy standards
- [ ] 16.2.2 Assessment quizzes after each learning module
- [ ] 16.2.3 Pre/post test for measuring learning gains
- [ ] 16.2.4 Certificate of completion for courses
- [ ] 16.2.5 Standards correlation document (JUMP$tart, CEE)

---

## 17. SOUND DESIGN & IMMERSION

### 17.1 Trading Sounds
- [ ] 17.1.1 Order placed — subtle click/confirm sound
- [ ] 17.1.2 Order filled — cash register "ka-ching"
- [ ] 17.1.3 Profit milestone — upbeat chime
- [ ] 17.1.4 Loss threshold — subtle warning tone
- [ ] 17.1.5 Achievement unlocked — triumphant fanfare
- [ ] 17.1.6 Level up — epic celebration sound
- [ ] 17.1.7 Scenario event (negative) — alarm/bell
- [ ] 17.1.8 Scenario event (positive) — upbeat notification
- [ ] 17.1.9 Market open/close bell sound
- [ ] 17.1.10 Ambient background music option (lo-fi finance beats)

### 17.2 Sound System
- [ ] 17.2.1 Web Audio API or Howler.js implementation
- [ ] 17.2.2 Global mute toggle
- [ ] 17.2.3 Individual sound category toggles (trades, achievements, ambient)
- [ ] 17.2.4 Volume slider
- [ ] 17.2.5 Preloaded audio clips (no lag on first play)

---

## 18. VIRAL & GROWTH FEATURES

### 18.1 Shareability
- [ ] 18.1.1 Portfolio snapshot card generator (shareable image)
- [ ] 18.1.2 Achievement card generator for social media
- [ ] 18.1.3 Scenario result card (grade + metrics)
- [ ] 18.1.4 "Challenge a friend" share link
- [ ] 18.1.5 OG image meta tags for link previews
- [ ] 18.1.6 QR code for quick mobile sharing

### 18.2 Referral System
- [ ] 18.2.1 Unique referral link per user
- [ ] 18.2.2 Bonus XP for referrer and referee
- [ ] 18.2.3 Referral tracking dashboard
- [ ] 18.2.4 Referral milestone achievements

### 18.3 Onboarding Optimization
- [ ] 18.3.1 Time-to-first-trade under 60 seconds
- [ ] 18.3.2 No account required to start (localStorage-based)
- [ ] 18.3.3 Progressive profiling (ask for details later, not upfront)
- [ ] 18.3.4 "Quick start" mode (auto-create fund, pick popular stock)
- [ ] 18.3.5 First trade XP bonus
- [ ] 18.3.6 Return user welcome-back screen with streak reminder

---

## 19. INFRASTRUCTURE & PERFORMANCE

### 19.1 Performance
- [ ] 19.1.1 Initial page load under 2 seconds
- [ ] 19.1.2 Chart render under 500ms
- [ ] 19.1.3 API response caching (SWR/React Query)
- [ ] 19.1.4 Virtualized lists for 1000+ items
- [ ] 19.1.5 Code splitting per route
- [ ] 19.1.6 Image optimization (next/image, SVG where possible)
- [ ] 19.1.7 Standalone output for Docker/Railway deployment

### 19.2 Reliability
- [ ] 19.2.1 Graceful API failure handling (fallback data)
- [ ] 19.2.2 Error boundaries on every page
- [ ] 19.2.3 Retry logic for failed network requests
- [ ] 19.2.4 Rate limiting awareness (Yahoo Finance limits)
- [ ] 19.2.5 Offline indicator when connection drops

### 19.3 Deployment
- [ ] 19.3.1 Railway deployment config
- [ ] 19.3.2 Docker support (Dockerfile)
- [ ] 19.3.3 Environment variable configuration
- [ ] 19.3.4 Health check endpoint
- [ ] 19.3.5 Custom domain support (kindvestments.agyeyarya.com)

---

## FEATURE COUNT SUMMARY

| Category | Count |
|----------|-------|
| Core Trading Engine | 36 |
| Market Data | 34 |
| Charts & Visualization | 50 |
| Research & Analysis | 27 |
| Scenario Simulation | 30 |
| Education System | 27 |
| Gamification | 24 |
| UI/UX Foundation | 55 |
| AI Coach | 14 |
| Trade Journal | 18 |
| Social & Multiplayer | 28 |
| Advanced Simulations | 23 |
| Mobile Experience | 13 |
| Personalization | 21 |
| Power User Features | 19 |
| Classroom / B2B | 13 |
| Sound Design | 15 |
| Viral & Growth | 11 |
| Infrastructure | 14 |
| **TOTAL** | **492** |

---

## IMPLEMENTATION PRIORITY ORDER

### Sprint 1-2: Must-Have Foundation (Sections 1-8)
Get the core trading, charts, and UI to production quality.

### Sprint 3-4: First Game-Changers (Sections 9, 10, 12)
AI coach, trade journal, and bar replay mode — these are the features NO competitor has.

### Sprint 5-6: Social Layer (Section 11)
Social profiles, competitions, and copy trading — the viral growth engine.

### Sprint 7-8: Mobile + Polish (Sections 13, 14, 17)
PWA, responsive refinement, sound design, accessibility.

### Sprint 9-10: Monetization & Scale (Sections 15, 16, 18, 19)
Classroom mode (B2B revenue), power user tools, viral features, infrastructure hardening.
