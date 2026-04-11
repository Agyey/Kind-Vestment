# Kind-Vest: Complete Feature Specification

> **Document**: PARTS 1 & 2 (Complete)
> **Total features**: 1,857 (758 in Part 1 + 1,099 in Part 2)
> **Format**: Every line is an implementation-ready ticket
> **Status**: `[ ]` = not started, `[x]` = complete, `[~]` = in progress

---

# SECTION 1: OWL MASCOT SYSTEM

The mascot is named **Vestor** -- a stylized owl that serves as guide, coach, cheerleader, and accountability partner. Vestor is the soul of Kind-Vest.

---

## 1.1 Vestor Base Design

- [ ] 1.1.1 Design Vestor as a round-bodied owl with oversized eyes, small ear tufts, and a flat bottom for stable placement on UI surfaces
- [ ] 1.1.2 Vestor primary body color: deep indigo (#2D1B69) with a soft gradient belly (#4A2F8A to #6B42C2)
- [ ] 1.1.3 Vestor eye design: large circular eyes with white sclera, golden iris (#F5A623), and black pupils that track cursor/finger position
- [ ] 1.1.4 Vestor beak: small, sharp, downward-pointing triangle in warm amber (#D4920B)
- [ ] 1.1.5 Vestor ear tufts: two pointed feather tufts that rotate to express emotion (perked up = excited, flattened = concerned)
- [ ] 1.1.6 Vestor wings: short, rounded wings that tuck against body at rest and extend for gestures
- [ ] 1.1.7 Vestor feet: two small, round talon-clusters that grip the edge of UI elements when perched
- [ ] 1.1.8 Vestor tail: three layered tail feathers visible when viewed from the side
- [ ] 1.1.9 Render Vestor as a vector SVG with < 15KB file size for instant loading
- [ ] 1.1.10 Create Vestor at 5 canonical sizes: 24px (inline icon), 40px (badge), 64px (chat bubble), 120px (tutorial), 240px (splash/celebration)
- [ ] 1.1.11 Vestor outline stroke: 2px at 64px size, scaling proportionally at other sizes
- [ ] 1.1.12 Vestor shadow: subtle 4px drop shadow (rgba(0,0,0,0.15)) when floating over UI
- [ ] 1.1.13 Design Vestor wearing a tiny green visor (like a stock trader) as default accessory
- [ ] 1.1.14 Vestor holds a miniature chart/scroll in one wing when giving financial tips

## 1.2 Vestor Emotional States

- [ ] 1.2.1 **Neutral/Idle**: eyes half-open, gentle smile, slow breathing animation (chest rises 2px over 3s, ease-in-out)
- [ ] 1.2.2 **Happy**: eyes wide open, big curved smile, ear tufts perked up, slight bounce (translateY -4px, 300ms)
- [ ] 1.2.3 **Excited**: eyes sparkling (two small star particles rotate around pupils), wings slightly raised, rapid micro-bounces (translateY -2px, 150ms, 3 times)
- [ ] 1.2.4 **Proud**: chest puffed out (scale 1.05), chin tilted up 5deg, one wing gives thumbs-up gesture
- [ ] 1.2.5 **Concerned**: eyebrows furrowed (two small angled lines above eyes), beak slightly open, ear tufts angled inward
- [ ] 1.2.6 **Worried**: eyes wide, sweat drop particle on forehead, body trembles (translateX +/-1px, 100ms)
- [ ] 1.2.7 **Sad**: eyes droopy (upper eyelid covers 30% of iris), mouth curved down, ear tufts flat, body sinks (translateY +3px)
- [ ] 1.2.8 **Thinking**: one wing touches chin, eyes look up-right, ellipsis bubble ("...") appears above head
- [ ] 1.2.9 **Celebrating**: eyes closed with joy (curved lines), confetti burst from wings, full-body spin (360deg, 600ms)
- [ ] 1.2.10 **Sleeping**: eyes closed (curved lines), small "Zzz" particles float up, body sways gently (rotate +/-2deg, 4s)
- [ ] 1.2.11 **Shocked**: eyes huge (scale 1.3), beak wide open, ear tufts straight up, body jumps (translateY -8px, 200ms, then spring back)
- [ ] 1.2.12 **Angry**: eyebrows V-shaped, red tint on cheeks, steam particles from ears (only used for scam/fraud warnings)
- [ ] 1.2.13 **Teaching**: glasses appear on face (slide down from top, 200ms), wing points forward like a pointer
- [ ] 1.2.14 **Cheering**: pom-poms appear in both wings, hops left-right alternating (translateX +/-6px, 200ms each)
- [ ] 1.2.15 **Winking**: right eye closes (200ms ease-out), left eye stays open, slight head tilt (rotate 5deg)
- [ ] 1.2.16 **Confused**: head tilts 15deg, question mark particle above head, one eyebrow raised
- [ ] 1.2.17 **Determined**: eyes narrowed slightly, beak set firm, tiny fire particle in eyes, fist-pump wing gesture

## 1.3 Vestor Animations

- [ ] 1.3.1 **Entrance**: Vestor flies in from bottom-right corner, arcs upward, lands on target position with a small bounce (total 500ms, cubic-bezier(0.34, 1.56, 0.64, 1))
- [ ] 1.3.2 **Exit**: Vestor flaps wings twice, lifts off with a small spiral, flies out top-right (400ms, ease-in)
- [ ] 1.3.3 **Idle blink**: random blink every 3-7 seconds (eyelids close 80ms, hold 60ms, open 120ms)
- [ ] 1.3.4 **Idle look-around**: every 8-15 seconds, eyes shift to a random position (200ms, ease-out), hold 1-2s, return to center
- [ ] 1.3.5 **Idle feather-ruffle**: every 20-40 seconds, body feathers briefly puff out and settle (scale 1.02 to 1.0, 300ms)
- [ ] 1.3.6 **Tap reaction**: on tap/click, Vestor does a small surprised jump (translateY -6px, 150ms), then giggles (body shakes 3 times)
- [ ] 1.3.7 **Head tracking**: Vestor's eyes follow the user's cursor on desktop, or follow touch point on mobile, with 50ms delay for natural feel
- [ ] 1.3.8 **Speech bubble appear**: rounded rectangle bubble grows from Vestor's beak (scale 0 to 1, 250ms, ease-out), tail points to beak
- [ ] 1.3.9 **Speech bubble text typing**: text appears character-by-character at 30 characters/second with a blinking cursor
- [ ] 1.3.10 **Speech bubble dismiss**: bubble shrinks back to beak (scale 1 to 0, 200ms, ease-in), or swipe to dismiss on mobile
- [ ] 1.3.11 **Walking**: Vestor waddles side-to-side when repositioning (rotate +/-5deg alternating, 150ms per step)
- [ ] 1.3.12 **Flying**: wings flap at 4Hz, body bobs vertically 3px per flap, used for transitions between screens
- [ ] 1.3.13 **Dancing**: triggered on big wins -- body sways, wings pump up, feet tap alternately (2s loop, repeatable)
- [ ] 1.3.14 **Nodding**: head tilts down 10deg and back up, twice, 300ms per nod (used for agreement/confirmation)
- [ ] 1.3.15 **Head shake**: head rotates left-right +/-8deg, twice, 250ms per shake (used for warnings)
- [ ] 1.3.16 **Yawn**: mouth opens wide, eyes squeeze shut, stretch animation on body (800ms total, used after long inactivity)
- [ ] 1.3.17 **Sneeze**: buildup (300ms squint), then quick forward lurch with particle burst (200ms), recover (300ms)
- [ ] 1.3.18 **Graduation cap toss**: on completing a learning module, Vestor throws a tiny mortarboard up, catches it (1.2s total)

## 1.4 Vestor Trigger Conditions

- [ ] 1.4.1 Vestor appears on first app launch with welcome wave animation
- [ ] 1.4.2 Vestor appears when user opens the app after 24+ hours away ("Welcome back! Markets moved while you were away...")
- [ ] 1.4.3 Vestor appears on first trade ever placed with encouraging message
- [ ] 1.4.4 Vestor appears when a pending order fills (excited state + notification)
- [ ] 1.4.5 Vestor appears when portfolio hits a new all-time high (celebrating state)
- [ ] 1.4.6 Vestor appears when portfolio drops more than 5% in a day (concerned state, offers tip about risk management)
- [ ] 1.4.7 Vestor appears when user views a stock for the first time (teaching state, brief explainer)
- [ ] 1.4.8 Vestor appears on completing a learning module (proud state, graduation animation)
- [ ] 1.4.9 Vestor appears on streak milestones (3-day, 7-day, 30-day, 100-day, 365-day)
- [ ] 1.4.10 Vestor appears when user tries to place an order with insufficient funds (concerned state, explains margin/buying power)
- [ ] 1.4.11 Vestor appears when user is about to use maximum leverage (worried state, risk warning)
- [ ] 1.4.12 Vestor appears on market open (9:30 AM ET) with a brief market outlook
- [ ] 1.4.13 Vestor appears on market close (4:00 PM ET) with end-of-day summary
- [ ] 1.4.14 Vestor appears when user achieves a new rank in leagues (celebrating state)
- [ ] 1.4.15 Vestor appears when user wins a duel (cheering state)
- [ ] 1.4.16 Vestor appears when user loses a duel (sad state, offers rematch suggestion)
- [ ] 1.4.17 Vestor appears when user has been inactive in a scenario for 5+ minutes (sleeping state transitions to waking up)
- [ ] 1.4.18 Vestor appears on earning first achievement/badge (excited state, shows badge)
- [ ] 1.4.19 Vestor appears when user encounters an error (concerned state, offers help)
- [ ] 1.4.20 Vestor appears on seasonal events (party hat on New Year, bunny ears in spring, sunglasses in summer)

## 1.5 Vestor Speech & Tips System

- [ ] 1.5.1 Build a tip database of 500+ unique messages categorized by context (trading, portfolio, education, social, motivation)
- [ ] 1.5.2 Tips are context-aware: if user is viewing AAPL, tips relate to tech stocks or AAPL specifically
- [ ] 1.5.3 Tips adapt to user skill level: beginner tips explain jargon, advanced tips reference strategies
- [ ] 1.5.4 Vestor never repeats the same tip within a 7-day window
- [ ] 1.5.5 Tips have a "Did you know?" prefix for educational facts
- [ ] 1.5.6 Tips have a "Pro tip:" prefix for actionable advice
- [ ] 1.5.7 Tips have a "Watch out!" prefix for risk warnings
- [ ] 1.5.8 Speech bubble max width: 280px on mobile, 320px on desktop
- [ ] 1.5.9 Speech bubble font: 14px, line-height 1.4, color #E8E0FF on dark background
- [ ] 1.5.10 Speech bubble background: glassmorphism (rgba(45, 27, 105, 0.85), backdrop-filter: blur(12px))
- [ ] 1.5.11 Speech bubble border: 1px solid rgba(255, 255, 255, 0.12)
- [ ] 1.5.12 Speech bubble border-radius: 16px, with tail triangle pointing to Vestor
- [ ] 1.5.13 "Got it" dismiss button inside speech bubble (12px, #9B8ACE color, right-aligned)
- [ ] 1.5.14 "Tell me more" link inside speech bubble when tip has a detailed explanation (opens education module)
- [ ] 1.5.15 Swipe-right on speech bubble to dismiss, swipe-left for "tell me more" (mobile)
- [ ] 1.5.16 Speech bubble auto-dismisses after 8 seconds if user does not interact
- [ ] 1.5.17 Vestor responds to portfolio performance with contextual encouragement ("Your tech stocks are up 3% today!")

## 1.6 Vestor Customization

- [ ] 1.6.1 **Accessory system**: users unlock accessories for Vestor through achievements
- [ ] 1.6.2 Accessory: Top hat (unlocked at 10 trades)
- [ ] 1.6.3 Accessory: Monocle (unlocked at first profit over $1000)
- [ ] 1.6.4 Accessory: Bowtie (unlocked at 7-day streak)
- [ ] 1.6.5 Accessory: Headband with "BULL" text (unlocked at first 10% portfolio gain)
- [ ] 1.6.6 Accessory: Headband with "BEAR" text (unlocked at first profitable short trade)
- [ ] 1.6.7 Accessory: Sunglasses (unlocked at 30-day streak)
- [ ] 1.6.8 Accessory: Crown (unlocked at reaching #1 in a league)
- [ ] 1.6.9 Accessory: Scarf in user-chosen color (unlocked at completing first learning module)
- [ ] 1.6.10 Accessory: Tiny briefcase (unlocked at 50 trades)
- [ ] 1.6.11 Accessory: Wizard hat (unlocked at using options for the first time)
- [ ] 1.6.12 Accessory: Hardhat (unlocked at surviving a -20% scenario drawdown)
- [ ] 1.6.13 **Color themes**: change Vestor's body color to 8 preset palettes (indigo, emerald, crimson, gold, arctic, midnight, sunset, neon)
- [ ] 1.6.14 Vestor customization screen: full-body preview with rotate gesture, grid of accessories below, equip/unequip tap
- [ ] 1.6.15 Equipped accessories render on Vestor everywhere in the app consistently
- [ ] 1.6.16 Accessories have their own idle micro-animations (monocle glints, scarf flutters, crown sparkles)
- [ ] 1.6.17 Vestor customization state persists across sessions via user profile
- [ ] 1.6.18 Other users can see your Vestor customization on your public profile and in league standings

## 1.7 Vestor in Notifications

- [ ] 1.7.1 Push notification icon uses Vestor's face at 24px
- [ ] 1.7.2 In-app notification toast includes 32px Vestor with contextual expression
- [ ] 1.7.3 Email notifications include Vestor header illustration (120px, centered)
- [ ] 1.7.4 Vestor in notifications matches the emotional state of the message (happy for gains, concerned for losses)
- [ ] 1.7.5 Lock screen notifications show Vestor as the app icon with a colored indicator ring matching notification type

## 1.8 Vestor Settings

- [ ] 1.8.1 Toggle: "Show Vestor tips" (on by default)
- [ ] 1.8.2 Toggle: "Show Vestor animations" (on by default, respects prefers-reduced-motion)
- [ ] 1.8.3 Frequency selector: "How often should Vestor appear?" (Always / Sometimes / Rarely / Only on milestones)
- [ ] 1.8.4 Toggle: "Vestor sound effects" (off by default)
- [ ] 1.8.5 Toggle: "Vestor in notifications" (on by default)
- [ ] 1.8.6 Button: "Reset Vestor tips" (re-enables all previously dismissed tips)

---

# SECTION 2: TRADING ENGINE

The simulated trading engine must feel indistinguishable from a real brokerage. Every mechanic, edge case, and state transition is specified below.

---

## 2.1 Market Orders

- [ ] 2.1.1 Market buy order: purchase shares at the current best ask price
- [ ] 2.1.2 Market sell order: sell shares at the current best bid price
- [ ] 2.1.3 Market orders fill instantly during market hours (simulate 50-200ms latency for realism)
- [ ] 2.1.4 Market orders during pre-market/after-hours fill at extended-hours price with wider spread
- [ ] 2.1.5 Market orders placed when market is closed queue as "pending open" and fill at next market open price
- [ ] 2.1.6 Market order slippage simulation: for orders > 1% of avg daily volume, simulate 0.01-0.05% slippage
- [ ] 2.1.7 Market order fill price displayed with 4 decimal places for stocks, 6 for forex, 8 for crypto
- [ ] 2.1.8 Market order confirmation dialog: shows symbol, quantity, estimated price, estimated total, account balance after trade
- [ ] 2.1.9 Market order "review" step before final submission (swipe-to-confirm on mobile, click "Confirm" on desktop)
- [ ] 2.1.10 Market order instant fill animation: price cell flashes green (buy) or red (sell) for 300ms
- [ ] 2.1.11 Market order error: "Insufficient buying power" -- show current buying power, required amount, and shortfall
- [ ] 2.1.12 Market order error: "Market is closed" -- show next market open time with countdown
- [ ] 2.1.13 Market order error: "Symbol not found" -- suggest similar symbols with fuzzy match
- [ ] 2.1.14 Market order error: "Order quantity exceeds position" (for sells) -- show current position size
- [ ] 2.1.15 Market order success toast: "Bought 10 AAPL @ $185.23 -- Total: $1,852.30" with green checkmark

## 2.2 Limit Orders

- [ ] 2.2.1 Limit buy order: set maximum price willing to pay, order fills only at that price or lower
- [ ] 2.2.2 Limit sell order: set minimum price willing to accept, order fills only at that price or higher
- [ ] 2.2.3 Limit price input field: numeric keyboard on mobile, stepper buttons (+/- $0.01), or direct type
- [ ] 2.2.4 Limit price default pre-fill: current bid for sell limits, current ask for buy limits
- [ ] 2.2.5 Limit price validation: warn if limit buy is > 5% above current ask ("You're paying a premium")
- [ ] 2.2.6 Limit price validation: warn if limit sell is > 5% below current bid ("You may be selling low")
- [ ] 2.2.7 Limit orders support time-in-force: Day, GTC (Good Til Cancelled, max 90 days), GTD (Good Til Date)
- [ ] 2.2.8 Limit order GTC auto-cancel after 90 calendar days with notification
- [ ] 2.2.9 Limit order GTD date picker: calendar widget, min = tomorrow, max = 90 days out
- [ ] 2.2.10 Limit order partial fill: if only part of the order can fill at the limit price, fill partial and keep remainder open
- [ ] 2.2.11 Limit order partial fill notification: "5 of 10 AAPL shares filled @ $184.50 -- 5 remaining"
- [ ] 2.2.12 Limit order status badge: "Open" (yellow), "Partially Filled" (blue), "Filled" (green), "Cancelled" (gray), "Expired" (red)
- [ ] 2.2.13 Limit order modification: allow editing limit price and quantity while order is open
- [ ] 2.2.14 Limit order modification confirmation: show old vs new values side-by-side
- [ ] 2.2.15 Limit order cancel confirmation dialog: "Cancel limit buy 10 AAPL @ $184.50?"

## 2.3 Stop Orders

- [ ] 2.3.1 Stop loss order: triggers a market sell when price falls to stop price
- [ ] 2.3.2 Stop buy order: triggers a market buy when price rises to stop price (used for breakout entries)
- [ ] 2.3.3 Stop price input: same numeric input as limit orders
- [ ] 2.3.4 Stop order becomes a market order once triggered -- fill price may differ from stop price
- [ ] 2.3.5 Stop order trigger notification: "Stop order triggered for AAPL at $180.00 -- Market sell executing"
- [ ] 2.3.6 Stop order fill notification: "Stop order filled: Sold 10 AAPL @ $179.85 (slippage: $0.15)"
- [ ] 2.3.7 Stop order status: "Watching" (orange eye icon), "Triggered" (yellow flash), "Filled" (green check), "Cancelled" (gray X)
- [ ] 2.3.8 Stop order warning if stop price is within 1% of current price ("May trigger immediately due to normal volatility")
- [ ] 2.3.9 Stop order warning if stop price is more than 20% from current price ("Very wide stop -- consider tightening")

## 2.4 Stop-Limit Orders

- [ ] 2.4.1 Stop-limit order: triggers a limit order (not market) when stop price is reached
- [ ] 2.4.2 Two price inputs required: stop price (trigger) and limit price (fill price)
- [ ] 2.4.3 Visual explanation: inline diagram showing "Stop activates here -> Limit fills here"
- [ ] 2.4.4 Default limit price: auto-fill limit = stop price (user can adjust)
- [ ] 2.4.5 Validation: limit buy price must be >= stop price; limit sell price must be <= stop price
- [ ] 2.4.6 Stop-limit triggered but not filled state: "Triggered, limit order open" -- remains as limit order in order book
- [ ] 2.4.7 Stop-limit gap risk warning: "If price gaps through your limit, the order may not fill"

## 2.5 Trailing Stop Orders

- [ ] 2.5.1 Trailing stop by dollar amount: stop price trails the highest price by a fixed dollar amount
- [ ] 2.5.2 Trailing stop by percentage: stop price trails the highest price by a percentage
- [ ] 2.5.3 Trail amount input: dollar amount input with $0.01 minimum, or percentage input with 0.1% minimum
- [ ] 2.5.4 Trailing stop real-time display: show current trail price updating live as stock price moves up
- [ ] 2.5.5 Trailing stop visual on chart: dashed line that follows price up but never moves down
- [ ] 2.5.6 Trailing stop trigger: becomes market order when price drops to trailing level
- [ ] 2.5.7 Trailing stop high-water mark display: show the peak price that the trail is measured from
- [ ] 2.5.8 Trailing stop reset after partial fill: trail resets for remaining shares

## 2.6 Bracket Orders (OCO - One Cancels Other)

- [ ] 2.6.1 Bracket order: simultaneously set a take-profit limit and a stop-loss on a position
- [ ] 2.6.2 Bracket order form: three fields -- entry price, take-profit price, stop-loss price
- [ ] 2.6.3 Bracket order visual: chart shows entry, take-profit, and stop-loss as horizontal lines with labels
- [ ] 2.6.4 When take-profit fills, stop-loss auto-cancels (and vice versa)
- [ ] 2.6.5 Bracket order profit/loss preview: "If take-profit hits: +$450 (9%) / If stop-loss hits: -$200 (4%)"
- [ ] 2.6.6 Bracket order risk/reward ratio display: "R:R = 2.25:1" calculated from the prices
- [ ] 2.6.7 Bracket order modification: allow adjusting either leg independently while position is open
- [ ] 2.6.8 Bracket order creation from existing position: attach bracket to shares already held

## 2.7 Fractional Shares & Dollar-Amount Orders

- [ ] 2.7.1 Fractional share buying: purchase down to 0.000001 of a share
- [ ] 2.7.2 Dollar-amount order entry: "Buy $50 of AAPL" -- system calculates share quantity
- [ ] 2.7.3 Dollar-amount order display: show both dollar amount and resulting share quantity ("$50.00 = 0.270 shares")
- [ ] 2.7.4 Dollar-amount toggle: button to switch between "Shares" and "Dollars" input mode on order form
- [ ] 2.7.5 Fractional share display: always show up to 6 decimal places, trim trailing zeros
- [ ] 2.7.6 Fractional shares in portfolio: display fractional position with total value
- [ ] 2.7.7 Fractional share sell: allow selling exact fractional amount or dollar amount
- [ ] 2.7.8 "Invest All" button: invests entire available buying power into the selected stock
- [ ] 2.7.9 Round-up feature: option to round dollar-amount orders up to nearest whole share
- [ ] 2.7.10 Minimum order size: $1.00 or 0.000001 shares, whichever is greater
- [ ] 2.7.11 Fractional shares not available for options (whole contracts only)
- [ ] 2.7.12 Visual distinction: fractional shares show a "partial pie" icon next to quantity

## 2.8 Short Selling

- [ ] 2.8.1 Short sell order: borrow shares and sell them, profiting if price falls
- [ ] 2.8.2 "Sell Short" button appears alongside "Buy" and "Sell" on order form
- [ ] 2.8.3 Short position display: quantity shown as negative number in red text (e.g., "-10 AAPL")
- [ ] 2.8.4 Short position P&L inverted: profit when price falls, loss when price rises
- [ ] 2.8.5 Short selling margin requirement: 150% of position value (50% initial margin)
- [ ] 2.8.6 Short selling maintenance margin: 130% -- margin call if equity drops below
- [ ] 2.8.7 Borrow fee simulation: charge annualized borrow rate (0.3% for easy-to-borrow, up to 50%+ for hard-to-borrow)
- [ ] 2.8.8 Hard-to-borrow indicator: yellow warning badge on stocks with limited short availability
- [ ] 2.8.9 Short squeeze warning: if short interest > 20% of float, display "High short interest" badge
- [ ] 2.8.10 "Buy to Cover" order type: close a short position by buying back shares
- [ ] 2.8.11 Short position max loss warning: "Short selling has unlimited loss potential" dialog on first short trade
- [ ] 2.8.12 Short selling disabled by default: user must enable in settings and acknowledge risk disclosure
- [ ] 2.8.13 Forced cover (margin call): if maintenance margin breached, auto-close position after 24h grace period
- [ ] 2.8.14 Short interest data display on stock detail page
- [ ] 2.8.15 Days to cover metric displayed for shorted stocks

## 2.9 Options Trading

### 2.9.1 Options Chain Display

- [ ] 2.9.1.1 Options chain table: columns for Strike, Last, Bid, Ask, Volume, Open Interest, IV, Delta, Gamma, Theta, Vega
- [ ] 2.9.1.2 Options chain expiration selector: horizontal scrollable date tabs showing all available expirations
- [ ] 2.9.1.3 Options chain strike filter: show All strikes, Near the money (+/- 5 strikes), or In-the-money only
- [ ] 2.9.1.4 Call side on left, Put side on right, strikes in center column
- [ ] 2.9.1.5 In-the-money options highlighted with subtle background tint (calls: green-tint, puts: red-tint)
- [ ] 2.9.1.6 At-the-money strike highlighted with border accent (2px left border, primary color)
- [ ] 2.9.1.7 Options chain cell font: monospace, 12px, for alignment
- [ ] 2.9.1.8 Options chain loading state: skeleton rows with pulsing animation
- [ ] 2.9.1.9 Options chain error state: "Unable to load options data" with retry button
- [ ] 2.9.1.10 Tap on any option row to open order form pre-filled with that contract

### 2.9.2 Options Order Types

- [ ] 2.9.2.1 Buy to Open (long call or long put): purchase a new options position
- [ ] 2.9.2.2 Sell to Close: close an existing long options position
- [ ] 2.9.2.3 Sell to Open (write/short an option): requires margin approval
- [ ] 2.9.2.4 Buy to Close: close an existing short options position
- [ ] 2.9.2.5 Options order quantity: in whole contracts (1 contract = 100 shares)
- [ ] 2.9.2.6 Options order price: per-share premium (displayed as per-share, total = premium x 100 x contracts)
- [ ] 2.9.2.7 Options order total cost preview: "2 contracts x $3.50 x 100 = $700.00"
- [ ] 2.9.2.8 Options market orders: fill at mid-price of bid-ask spread
- [ ] 2.9.2.9 Options limit orders: user sets max premium (buy) or min premium (sell)

### 2.9.3 Options Greeks Display

- [ ] 2.9.3.1 Delta displayed to 4 decimal places with +/- sign (e.g., +0.6523 for calls, -0.3477 for puts)
- [ ] 2.9.3.2 Gamma displayed to 4 decimal places
- [ ] 2.9.3.3 Theta displayed as daily dollar decay (e.g., -$0.05/day)
- [ ] 2.9.3.4 Vega displayed as dollar change per 1% IV move
- [ ] 2.9.3.5 Rho displayed to 4 decimal places
- [ ] 2.9.3.6 Greeks recalculate in real-time as underlying price changes
- [ ] 2.9.3.7 Greeks tooltip on each header explaining what the Greek measures in plain English
- [ ] 2.9.3.8 Position Greeks: aggregate Greeks for entire options portfolio

### 2.9.4 Options Strategies (Multi-Leg)

- [ ] 2.9.4.1 Strategy builder: visual interface to construct multi-leg options trades
- [ ] 2.9.4.2 Pre-built strategy templates: Covered Call, Protective Put, Bull Call Spread, Bear Put Spread, Iron Condor, Iron Butterfly, Straddle, Strangle, Calendar Spread, Diagonal Spread
- [ ] 2.9.4.3 Strategy template selector: grid of strategy cards with name, diagram, and one-line description
- [ ] 2.9.4.4 Strategy P&L diagram: interactive chart showing profit/loss at expiration across stock prices
- [ ] 2.9.4.5 Strategy max profit display: calculated and shown prominently
- [ ] 2.9.4.6 Strategy max loss display: calculated and shown prominently
- [ ] 2.9.4.7 Strategy breakeven points: marked on P&L diagram with labels
- [ ] 2.9.4.8 Strategy margin requirement: calculated for the full multi-leg position
- [ ] 2.9.4.9 Strategy order submission: all legs submitted as a single order (fill-or-kill)
- [ ] 2.9.4.10 Strategy modification: adjust individual legs before submission
- [ ] 2.9.4.11 Rolling options: close current expiration and open next expiration in one order
- [ ] 2.9.4.12 Strategy risk warning: Vestor explains the strategy risk in plain English before confirmation

### 2.9.5 Options Expiration & Exercise

- [ ] 2.9.5.1 Expiration countdown: days:hours:minutes until expiration on each options position
- [ ] 2.9.5.2 Expiration warning at 7 days: yellow badge on position
- [ ] 2.9.5.3 Expiration warning at 1 day: red badge + push notification
- [ ] 2.9.5.4 Auto-exercise: in-the-money options auto-exercise at expiration (simulate cash settlement)
- [ ] 2.9.5.5 Exercise button: manually exercise an option before expiration
- [ ] 2.9.5.6 Exercise confirmation: "Exercise 2 AAPL $180 Calls? This will buy 200 shares at $180.00 = $36,000"
- [ ] 2.9.5.7 Assignment simulation: short options may be assigned at any time (random probability model)
- [ ] 2.9.5.8 Assignment notification: "You have been assigned on 1 AAPL $180 Put -- 100 shares purchased at $180"
- [ ] 2.9.5.9 Out-of-the-money expiration: position removed, premium lost, with summary notification
- [ ] 2.9.5.10 Options P&L at expiration: calculate and display final P&L including premiums paid/received

## 2.10 Margin & Leverage

- [ ] 2.10.1 Margin account toggle: user must enable margin in settings with risk acknowledgment
- [ ] 2.10.2 Leverage selector: 1x (cash), 2x, 3x, 5x, 10x -- each with increasing risk warnings
- [ ] 2.10.3 Buying power calculation: cash balance x leverage multiplier
- [ ] 2.10.4 Margin interest simulation: charge daily interest on borrowed amount (annualized rate displayed)
- [ ] 2.10.5 Margin usage meter: horizontal bar showing used vs available margin (green/yellow/red zones)
- [ ] 2.10.6 Margin call threshold: triggered when equity falls below 25% of position value
- [ ] 2.10.7 Margin call notification: "MARGIN CALL: Deposit funds or close positions within 24 hours"
- [ ] 2.10.8 Margin call visual: red pulsing border around portfolio value, Vestor in worried state
- [ ] 2.10.9 Forced liquidation: if margin call not resolved in 24h, auto-sell positions starting with largest losers
- [ ] 2.10.10 Leverage P&L amplification display: "At 5x leverage, a 2% move = 10% P&L"
- [ ] 2.10.11 Margin interest accrual display: running total of interest charged
- [ ] 2.10.12 Leverage risk calculator: input a price move %, see amplified P&L at current leverage
- [ ] 2.10.13 Maximum leverage per asset class: stocks 10x, forex 50x, crypto 5x, options 1x (no margin on options buying)
- [ ] 2.10.14 Leverage badge on positions using margin: "2x" badge next to position row

## 2.11 Forex Trading

- [ ] 2.11.1 Major forex pairs: EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD
- [ ] 2.11.2 Minor forex pairs: EUR/GBP, EUR/JPY, GBP/JPY, AUD/JPY, EUR/AUD, GBP/AUD, EUR/CAD
- [ ] 2.11.3 Exotic forex pairs: USD/TRY, USD/ZAR, USD/MXN, EUR/TRY, USD/SGD
- [ ] 2.11.4 Forex quote format: 4 decimal places for most pairs, 2 for JPY pairs
- [ ] 2.11.5 Forex pip value calculation and display per lot size
- [ ] 2.11.6 Forex lot sizes: Standard (100K), Mini (10K), Micro (1K)
- [ ] 2.11.7 Forex spread display: show bid-ask spread in pips
- [ ] 2.11.8 Forex leverage: up to 50x for major pairs, 20x for minors, 10x for exotics
- [ ] 2.11.9 Forex market hours: 24/5 trading with session indicators (London, New York, Tokyo, Sydney)
- [ ] 2.11.10 Forex rollover/swap rates: charge or credit overnight positions at daily swap rate
- [ ] 2.11.11 Forex pair correlation matrix display
- [ ] 2.11.12 Currency strength meter: relative strength of each currency across all pairs

## 2.12 Futures Trading

- [ ] 2.12.1 Futures contracts: ES (S&P 500), NQ (Nasdaq), YM (Dow), CL (Crude Oil), GC (Gold), SI (Silver), ZB (Treasury Bonds), NG (Natural Gas)
- [ ] 2.12.2 Futures contract specs display: tick size, tick value, contract size, margin requirement
- [ ] 2.12.3 Futures expiration months: standard quarterly (Mar, Jun, Sep, Dec) with front-month indicator
- [ ] 2.12.4 Futures auto-roll: prompt user to roll position before expiration (close current, open next month)
- [ ] 2.12.5 Futures margin: display initial margin and maintenance margin per contract
- [ ] 2.12.6 Futures P&L: calculated in ticks x tick value x number of contracts
- [ ] 2.12.7 Futures settlement: daily mark-to-market settlement simulation
- [ ] 2.12.8 Futures trading hours: nearly 24/5 with brief daily maintenance windows shown on clock widget
- [ ] 2.12.9 Micro futures support: micro versions of all major contracts (1/10th size)
- [ ] 2.12.10 Futures basis display: difference between futures price and spot price

## 2.13 Crypto Trading

- [ ] 2.13.1 Crypto assets: BTC, ETH, SOL, ADA, DOT, AVAX, MATIC, LINK, UNI, DOGE, SHIB, XRP, BNB, ATOM, NEAR, ARB, OP
- [ ] 2.13.2 Crypto 24/7 trading: no market close, always executable
- [ ] 2.13.3 Crypto decimal precision: 8 decimal places for BTC pricing, 6 for others
- [ ] 2.13.4 Crypto minimum order: $1.00 equivalent
- [ ] 2.13.5 Crypto spread simulation: wider spreads (0.05-0.5%) reflecting real market conditions
- [ ] 2.13.6 Crypto portfolio percentage display: crypto vs traditional assets breakdown
- [ ] 2.13.7 Crypto gas fee simulation: display estimated network fee (even though simulated)
- [ ] 2.13.8 Crypto market cap and rank display on detail page
- [ ] 2.13.9 Crypto leverage: up to 5x with enhanced volatility warnings
- [ ] 2.13.10 Crypto staking simulation: lock tokens for simulated yield (APY display)

## 2.14 Commodities

- [ ] 2.14.1 Commodity trading: Gold, Silver, Platinum, Crude Oil, Natural Gas, Copper, Wheat, Corn, Soybeans, Coffee, Sugar, Cotton
- [ ] 2.14.2 Commodity unit display: $/oz for metals, $/barrel for oil, $/bushel for grains
- [ ] 2.14.3 Commodity contract specifications: size, tick, margin per contract
- [ ] 2.14.4 Commodity seasonal patterns indicator: historical seasonal trend overlay

## 2.15 Order Book Visualization

- [ ] 2.15.1 Order book display: bid orders on left (green), ask orders on right (red), spread in center
- [ ] 2.15.2 Order book depth: show top 10 price levels on each side
- [ ] 2.15.3 Order book size bars: horizontal bars proportional to order quantity at each level
- [ ] 2.15.4 Order book animation: new orders appear with fade-in (200ms), removed orders fade-out (150ms)
- [ ] 2.15.5 Order book spread display: absolute spread and percentage spread
- [ ] 2.15.6 Order book depth chart: area chart showing cumulative bid/ask volume at each price level
- [ ] 2.15.7 Order book simulated: generate realistic order book from real bid/ask data with random depth distribution
- [ ] 2.15.8 Order book update frequency: refresh every 500ms for real-time feel
- [ ] 2.15.9 Order book tap-to-trade: tap a price level to pre-fill a limit order at that price
- [ ] 2.15.10 Time & Sales (tape): scrolling list of recent trades with price, size, and timestamp

## 2.16 Commission & Fee Simulation

- [ ] 2.16.1 Commission mode selector in settings: "Free" (Robinhood-style), "Flat Rate" ($4.95/trade), "Per Share" ($0.005/share), or "Custom"
- [ ] 2.16.2 Commission display on order confirmation: line item showing commission amount
- [ ] 2.16.3 Options contract fee: $0.65/contract in flat rate mode
- [ ] 2.16.4 SEC fee simulation: $27.80 per $1M of sell transactions
- [ ] 2.16.5 TAF fee simulation: $0.000145 per share sold
- [ ] 2.16.6 Total fees display: commission + SEC + TAF aggregated
- [ ] 2.16.7 Fee impact calculator: show how fees affect breakeven price
- [ ] 2.16.8 Annual fee summary: total commissions paid YTD in account overview
- [ ] 2.16.9 Fee comparison mode: toggle between commission structures to see impact on returns

## 2.17 Extended Hours Trading

- [ ] 2.17.1 Pre-market trading: 4:00 AM - 9:30 AM ET (stocks and ETFs only)
- [ ] 2.17.2 After-hours trading: 4:00 PM - 8:00 PM ET
- [ ] 2.17.3 Extended hours indicator: "PRE-MARKET" or "AFTER HOURS" badge on trade screen during those periods
- [ ] 2.17.4 Extended hours pricing: show pre-market/after-hours price separately from last close
- [ ] 2.17.5 Extended hours risk warning: "Lower liquidity and wider spreads during extended hours"
- [ ] 2.17.6 Extended hours limit orders only: no market orders during extended sessions
- [ ] 2.17.7 Extended hours volume display: separate volume counter for extended session
- [ ] 2.17.8 Market session clock: visual countdown showing time to next session open/close

## 2.18 Order State Machine

- [ ] 2.18.1 Order states: Drafting -> Reviewing -> Submitted -> Pending -> Partially Filled -> Filled -> Settled
- [ ] 2.18.2 Order states (cancel path): Pending -> Cancel Requested -> Cancelled
- [ ] 2.18.3 Order states (reject path): Submitted -> Rejected (with reason)
- [ ] 2.18.4 Order states (expire path): Pending -> Expired (for day orders at market close)
- [ ] 2.18.5 State transition animations: smooth color transition on order status badge (300ms)
- [ ] 2.18.6 Order state history: full audit trail showing every state transition with timestamp
- [ ] 2.18.7 Order state push notification: notify on Filled, Partially Filled, Rejected, Expired, Margin Call
- [ ] 2.18.8 Order state polling: check pending order status every 1 second
- [ ] 2.18.9 Settlement simulation: T+1 for stocks, instant for crypto

## 2.19 Quick-Trade Features

- [ ] 2.19.1 Quick-trade widget: floating action button on stock detail page with preset buy amounts ($10, $50, $100, $500)
- [ ] 2.19.2 Quick-trade confirmation: single tap shows summary, second tap confirms (no full order form)
- [ ] 2.19.3 Quick-sell buttons on position: "Sell 25%", "Sell 50%", "Sell 75%", "Sell All"
- [ ] 2.19.4 Repeat last trade button: "Buy 10 more AAPL" shortcut based on most recent order
- [ ] 2.19.5 Keyboard shortcuts (desktop): B for Buy, S for Sell, Enter to confirm, Escape to cancel
- [ ] 2.19.6 Swipe-to-trade on watchlist: swipe right to quick-buy, swipe left to quick-sell (mobile)
- [ ] 2.19.7 Voice command: "Buy $100 of Apple" using speech recognition (stretch feature)

## 2.20 Dollar-Cost Averaging (DCA) Automation

- [ ] 2.20.1 DCA setup: select stock, amount, frequency (daily, weekly, bi-weekly, monthly)
- [ ] 2.20.2 DCA execution: auto-place market order at the scheduled time
- [ ] 2.20.3 DCA dashboard: list all active DCA plans with next execution date
- [ ] 2.20.4 DCA modification: change amount, frequency, or pause/resume
- [ ] 2.20.5 DCA cancellation with confirmation
- [ ] 2.20.6 DCA history: chart showing all DCA purchases over time with average cost line
- [ ] 2.20.7 DCA performance: compare DCA returns vs lump-sum investment at start date
- [ ] 2.20.8 DCA insufficient funds handling: skip the scheduled buy and notify user
- [ ] 2.20.9 DCA notification: "DCA executed: Bought $50 of AAPL @ $186.22" after each purchase
- [ ] 2.20.10 DCA max active plans: 20 simultaneous DCA schedules

## 2.21 Portfolio Accounts

- [ ] 2.21.1 Multiple portfolios: create up to 5 separate portfolios (e.g., "Growth", "Dividend", "YOLO")
- [ ] 2.21.2 Portfolio creation: name, starting balance ($1K to $10M), and optional description
- [ ] 2.21.3 Portfolio switching: dropdown selector in header, persistent across sessions
- [ ] 2.21.4 Portfolio isolation: positions, orders, and balances are completely independent per portfolio
- [ ] 2.21.5 Portfolio comparison: side-by-side performance chart of all portfolios
- [ ] 2.21.6 Portfolio reset: option to reset a portfolio to starting balance (with confirmation, data is archived)
- [ ] 2.21.7 Portfolio deletion: remove a portfolio entirely (with double confirmation)
- [ ] 2.21.8 Default starting balance: $100,000 for new portfolios
- [ ] 2.21.9 Portfolio performance export: CSV download of all transactions and daily balances

---

# SECTION 3: CHARTS & VISUALIZATION

Charts are the core experience. Every chart must feel like TradingView-quality at minimum. Every pixel, interaction, and animation is specified.

---

## 3.1 Chart Types

### 3.1.1 Candlestick Chart

- [ ] 3.1.1.1 Candlestick body: filled rectangle from open to close price
- [ ] 3.1.1.2 Bullish candle body color: #00C853 (green)
- [ ] 3.1.1.3 Bearish candle body color: #FF1744 (red)
- [ ] 3.1.1.4 Candlestick wick (shadow): thin vertical line from high to low, 1px width
- [ ] 3.1.1.5 Bullish wick color: #00C853 (same as body)
- [ ] 3.1.1.6 Bearish wick color: #FF1744 (same as body)
- [ ] 3.1.1.7 Doji candle: when open equals close, render as cross with horizontal line
- [ ] 3.1.1.8 Candle body minimum height: 1px even for very small price moves
- [ ] 3.1.1.9 Candle body width: 60% of available column width, centered
- [ ] 3.1.1.10 Candle spacing: 40% gap between candles
- [ ] 3.1.1.11 Candle hover state: increase opacity of all other candles to 40%, highlighted candle at 100%
- [ ] 3.1.1.12 Candle animation on load: candles grow from baseline upward (staggered 10ms each, 200ms duration per candle)

### 3.1.2 Line Chart

- [ ] 3.1.2.1 Line chart: single continuous line connecting close prices
- [ ] 3.1.2.2 Line color (positive): #00C853 when current price > first visible price
- [ ] 3.1.2.3 Line color (negative): #FF1744 when current price < first visible price
- [ ] 3.1.2.4 Line stroke width: 2px default, 1.5px on mobile
- [ ] 3.1.2.5 Line smoothing: slight cubic bezier interpolation between points (tension: 0.15)
- [ ] 3.1.2.6 Area fill below line: gradient from line color at 20% opacity to transparent at bottom
- [ ] 3.1.2.7 Line endpoint: pulsing dot at the rightmost (current) price (6px radius, pulse to 10px over 1.5s, infinite loop)
- [ ] 3.1.2.8 Line chart animation on load: draw from left to right (800ms, ease-out)

### 3.1.3 Bar Chart (OHLC)

- [ ] 3.1.3.1 OHLC bar: vertical line from low to high, horizontal tick left for open, horizontal tick right for close
- [ ] 3.1.3.2 Open tick: extends 30% of column width to the left
- [ ] 3.1.3.3 Close tick: extends 30% of column width to the right
- [ ] 3.1.3.4 Bullish bar color: #00C853
- [ ] 3.1.3.5 Bearish bar color: #FF1744
- [ ] 3.1.3.6 Bar stroke width: 1.5px

### 3.1.4 Heikin-Ashi Chart

- [ ] 3.1.4.1 Heikin-Ashi candles: calculated using HA formula (HA-Close = avg OHLC, HA-Open = avg prev HA-Open + prev HA-Close)
- [ ] 3.1.4.2 Same visual styling as regular candlesticks but with HA-calculated values
- [ ] 3.1.4.3 Heikin-Ashi toggle in chart type selector with "HA" label
- [ ] 3.1.4.4 Tooltip displays both HA values and real OHLC values

### 3.1.5 Area Chart

- [ ] 3.1.5.1 Area chart: filled region from close price line to x-axis
- [ ] 3.1.5.2 Fill gradient: primary color at 30% opacity at top, fading to 0% at bottom
- [ ] 3.1.5.3 Border line on top: 2px solid line matching line chart specs
- [ ] 3.1.5.4 Used as default chart type for portfolio overview

### 3.1.6 Baseline Chart

- [ ] 3.1.6.1 Baseline chart: area chart split by a horizontal reference line (open price or custom level)
- [ ] 3.1.6.2 Above baseline: green fill (#00C853 at 15% opacity)
- [ ] 3.1.6.3 Below baseline: red fill (#FF1744 at 15% opacity)
- [ ] 3.1.6.4 Baseline line: dashed 1px gray (#666)
- [ ] 3.1.6.5 User can drag baseline to any price level

### 3.1.7 Renko Chart

- [ ] 3.1.7.1 Renko bricks: fixed-size boxes that only form on price movements exceeding box size
- [ ] 3.1.7.2 Box size selector: auto (ATR-based) or manual input
- [ ] 3.1.7.3 Bullish brick: green filled box
- [ ] 3.1.7.4 Bearish brick: red filled box
- [ ] 3.1.7.5 Bricks stagger diagonally (bullish up-right, bearish down-right)

### 3.1.8 Point & Figure Chart

- [ ] 3.1.8.1 X columns for rising prices, O columns for falling prices
- [ ] 3.1.8.2 Box size and reversal amount configurable
- [ ] 3.1.8.3 X color: #00C853, O color: #FF1744
- [ ] 3.1.8.4 Column alternation rendered with proper spacing

### 3.1.9 Hollow Candles

- [ ] 3.1.9.1 Bullish and close > prior close: hollow green body with green border
- [ ] 3.1.9.2 Bullish and close < prior close: hollow red body with red border
- [ ] 3.1.9.3 Bearish and close > prior close: filled green body
- [ ] 3.1.9.4 Bearish and close < prior close: filled red body

## 3.2 Chart Timeframes

- [ ] 3.2.1 Intraday timeframes: 1m, 2m, 3m, 5m, 10m, 15m, 30m, 1h, 2h, 4h
- [ ] 3.2.2 Daily timeframe: 1D
- [ ] 3.2.3 Weekly timeframe: 1W
- [ ] 3.2.4 Monthly timeframe: 1M
- [ ] 3.2.5 Yearly timeframe: 1Y (one candle per year)
- [ ] 3.2.6 Timeframe selector: horizontal scrollable pill buttons below chart
- [ ] 3.2.7 Active timeframe pill: filled background (primary color), white text
- [ ] 3.2.8 Inactive timeframe pill: transparent background, muted text (#999)
- [ ] 3.2.9 Timeframe pill size: 36px height, auto-width with 12px horizontal padding
- [ ] 3.2.10 Custom timeframe input: user can type a custom interval (e.g., "6h", "3D")
- [ ] 3.2.11 Timeframe change animation: crossfade between old and new data (200ms)
- [ ] 3.2.12 Remember last-used timeframe per symbol
- [ ] 3.2.13 Default timeframe: 1D for stocks, 1h for crypto, 4h for forex

## 3.3 Technical Indicators

### 3.3.1 Moving Averages

- [ ] 3.3.1.1 Simple Moving Average (SMA): line overlay on chart, default periods: 20, 50, 200
- [ ] 3.3.1.2 Exponential Moving Average (EMA): line overlay, default periods: 9, 21, 50
- [ ] 3.3.1.3 Weighted Moving Average (WMA): line overlay
- [ ] 3.3.1.4 Hull Moving Average (HMA): line overlay
- [ ] 3.3.1.5 VWAP (Volume Weighted Average Price): line overlay, resets daily
- [ ] 3.3.1.6 Moving average line colors: customizable per MA, defaults -- SMA20: #FFD740, SMA50: #448AFF, SMA200: #E040FB
- [ ] 3.3.1.7 Moving average line width: 1.5px, dashed option
- [ ] 3.3.1.8 Moving average crossover alert: visual indicator when fast MA crosses slow MA
- [ ] 3.3.1.9 Moving average period edit: tap on MA label to change period via input
- [ ] 3.3.1.10 Moving average ribbon: display 8 EMAs (8,13,21,34,55,89,144,233) with gradient fill between

### 3.3.2 Oscillators

- [ ] 3.3.2.1 RSI (Relative Strength Index): separate panel below chart, default period 14, range 0-100
- [ ] 3.3.2.2 RSI overbought line: 70, dashed red (#FF1744, 0.5px)
- [ ] 3.3.2.3 RSI oversold line: 30, dashed green (#00C853, 0.5px)
- [ ] 3.3.2.4 RSI overbought/oversold zone fill: 10% opacity fill above 70 (red) and below 30 (green)
- [ ] 3.3.2.5 MACD: separate panel with MACD line (blue #448AFF), signal line (orange #FF6D00), histogram bars
- [ ] 3.3.2.6 MACD default parameters: 12, 26, 9
- [ ] 3.3.2.7 MACD histogram positive bars: green, negative bars: red
- [ ] 3.3.2.8 MACD zero line: thin gray dashed line
- [ ] 3.3.2.9 Stochastic Oscillator: %K and %D lines, default 14,3,3
- [ ] 3.3.2.10 Stochastic overbought (80) and oversold (20) zones
- [ ] 3.3.2.11 CCI (Commodity Channel Index): default period 20, +/-100 reference lines
- [ ] 3.3.2.12 Williams %R: range -100 to 0, default period 14
- [ ] 3.3.2.13 ROC (Rate of Change): default period 12
- [ ] 3.3.2.14 Momentum indicator: default period 10
- [ ] 3.3.2.15 ADX (Average Directional Index): with +DI and -DI lines, default period 14

### 3.3.3 Volatility Indicators

- [ ] 3.3.3.1 Bollinger Bands: upper, middle (SMA 20), lower bands with fill between
- [ ] 3.3.3.2 Bollinger Bands default: 20 period, 2 standard deviations
- [ ] 3.3.3.3 Bollinger Bands fill color: primary color at 5% opacity between upper and lower bands
- [ ] 3.3.3.4 Bollinger Band Width indicator: separate panel showing bandwidth as line
- [ ] 3.3.3.5 ATR (Average True Range): separate panel, default period 14
- [ ] 3.3.3.6 Keltner Channels: EMA-based bands using ATR for width, default 20 period, 2x ATR
- [ ] 3.3.3.7 Donchian Channels: highest high / lowest low over N periods, default 20
- [ ] 3.3.3.8 Standard Deviation indicator: separate panel
- [ ] 3.3.3.9 Implied Volatility overlay: for options-eligible stocks, show IV as a line

### 3.3.4 Volume Indicators

- [ ] 3.3.4.1 Volume bars: displayed in sub-panel below price chart
- [ ] 3.3.4.2 Volume bar color: green when close > open, red when close < open, matching candle color
- [ ] 3.3.4.3 Volume bar opacity: 60% default to not overwhelm price data
- [ ] 3.3.4.4 Volume bar height: proportional to volume, max height = sub-panel height
- [ ] 3.3.4.5 Volume moving average overlay: 20-period SMA line on volume bars
- [ ] 3.3.4.6 OBV (On-Balance Volume): cumulative volume line in separate panel
- [ ] 3.3.4.7 Volume Profile (VPVR): horizontal histogram on y-axis showing volume at each price level
- [ ] 3.3.4.8 Volume Profile POC (Point of Control): highlighted as thickest bar in volume profile
- [ ] 3.3.4.9 Volume Profile Value Area: shaded region containing 70% of volume
- [ ] 3.3.4.10 Accumulation/Distribution line: separate panel
- [ ] 3.3.4.11 Chaikin Money Flow: separate panel, default period 20
- [ ] 3.3.4.12 MFI (Money Flow Index): separate panel, default period 14, range 0-100

### 3.3.5 Trend Indicators

- [ ] 3.3.5.1 Parabolic SAR: dots above (bearish) or below (bullish) candles, default AF 0.02, max 0.2
- [ ] 3.3.5.2 Ichimoku Cloud: Tenkan-sen, Kijun-sen, Senkou Span A, Senkou Span B, Chikou Span
- [ ] 3.3.5.3 Ichimoku Cloud fill: green between Span A > Span B, red between Span A < Span B, 10% opacity
- [ ] 3.3.5.4 Ichimoku default parameters: 9, 26, 52
- [ ] 3.3.5.5 Supertrend indicator: line that flips between support (green) and resistance (red), default ATR period 10, multiplier 3
- [ ] 3.3.5.6 Linear Regression Channel: auto-drawn channel around linear regression line with 2 standard deviation bands
- [ ] 3.3.5.7 Pivot Points: auto-calculated support (S1, S2, S3) and resistance (R1, R2, R3) levels displayed as horizontal lines
- [ ] 3.3.5.8 Pivot Points type selector: Standard, Fibonacci, Woodie, Camarilla, DeMark

### 3.3.6 Indicator Management

- [ ] 3.3.6.1 Indicator search: type-ahead search from "Add Indicator" button
- [ ] 3.3.6.2 Indicator categories: Trend, Momentum, Volatility, Volume, Custom
- [ ] 3.3.6.3 Max 8 overlays and 4 separate panels simultaneously
- [ ] 3.3.6.4 Indicator settings gear icon: opens parameter editor per indicator
- [ ] 3.3.6.5 Indicator parameter editor: sliders and number inputs for each parameter
- [ ] 3.3.6.6 Indicator color picker: each indicator line can be recolored
- [ ] 3.3.6.7 Indicator visibility toggle: eye icon to show/hide without removing
- [ ] 3.3.6.8 Indicator removal: X button to remove from chart
- [ ] 3.3.6.9 Indicator templates: save a set of indicators as a reusable template ("My Swing Setup")
- [ ] 3.3.6.10 Active indicator labels: small pills at top-left of chart showing each active indicator and its key parameter

## 3.4 Drawing Tools

- [ ] 3.4.1 Drawing toolbar: vertical toolbar on left side of chart (desktop), bottom sheet selector on mobile
- [ ] 3.4.2 **Trend Line**: click two points, line extends to edges of visible chart
- [ ] 3.4.3 Trend line drag handles: 8px circles at each endpoint, draggable to adjust
- [ ] 3.4.4 Trend line snap-to-candle: magnetize endpoints to OHLC values when within 5px
- [ ] 3.4.5 Trend line color: default white (#FFFFFF), customizable
- [ ] 3.4.6 Trend line width: 1px default, options 0.5px, 1px, 2px, 3px
- [ ] 3.4.7 Trend line style: solid (default), dashed, dotted
- [ ] 3.4.8 Trend line extend: toggle to extend line infinitely in either/both directions
- [ ] 3.4.9 **Horizontal Line**: click one point, horizontal line extends across full chart
- [ ] 3.4.10 Horizontal line draggable: drag up/down to adjust price level
- [ ] 3.4.11 Horizontal line price label: small box on y-axis showing the price value
- [ ] 3.4.12 **Vertical Line**: click one point, vertical line extends top to bottom
- [ ] 3.4.13 **Ray**: like trend line but extends infinitely from second point in one direction
- [ ] 3.4.14 **Parallel Channel**: two parallel lines with fill between, drag to adjust width
- [ ] 3.4.15 Parallel channel fill: 8% opacity of line color
- [ ] 3.4.16 **Fibonacci Retracement**: click two points (swing high/low), auto-draw levels at 0%, 23.6%, 38.2%, 50%, 61.8%, 78.6%, 100%
- [ ] 3.4.17 Fibonacci level labels: show percentage and price value at each level
- [ ] 3.4.18 Fibonacci level colors: gradient from green (0%) to red (100%)
- [ ] 3.4.19 Fibonacci fill between levels: alternating light/dark bands at 3% opacity
- [ ] 3.4.20 **Fibonacci Extension**: levels at 127.2%, 161.8%, 200%, 261.8%
- [ ] 3.4.21 **Rectangle**: click two corners, draws a rectangle selection
- [ ] 3.4.22 Rectangle fill: 5% opacity of border color
- [ ] 3.4.23 **Ellipse/Circle**: click center and drag to set radius
- [ ] 3.4.24 **Text annotation**: click to place, type text, font size 12-24px selectable
- [ ] 3.4.25 Text annotation background: optional rounded rectangle background
- [ ] 3.4.26 **Arrow**: line with arrowhead at endpoint
- [ ] 3.4.27 **Pitchfork (Andrew's)**: three-point tool drawing median line with upper/lower parallels
- [ ] 3.4.28 **Gann Fan**: set of lines from origin at Gann angles (1x1, 1x2, 2x1, etc.)
- [ ] 3.4.29 **Measure tool**: click two points to see price change ($, %), bars elapsed, and angle
- [ ] 3.4.30 **Long Position tool**: visual box showing entry, take-profit, stop-loss with R:R ratio
- [ ] 3.4.31 **Short Position tool**: same as long position but inverted
- [ ] 3.4.32 Drawing selection: click to select, show bounding box with handles
- [ ] 3.4.33 Drawing delete: press Delete/Backspace when selected, or tap trash icon
- [ ] 3.4.34 Drawing duplicate: Ctrl/Cmd+D to duplicate selected drawing
- [ ] 3.4.35 Drawing lock: right-click > Lock to prevent accidental moves
- [ ] 3.4.36 Drawing z-order: bring to front / send to back
- [ ] 3.4.37 Drawing undo: Ctrl/Cmd+Z to undo last drawing action, up to 20 steps
- [ ] 3.4.38 Drawing redo: Ctrl/Cmd+Shift+Z
- [ ] 3.4.39 "Delete all drawings" button with confirmation dialog
- [ ] 3.4.40 Drawings persist per symbol and per timeframe
- [ ] 3.4.41 Drawing opacity slider: 10-100% for any drawing
- [ ] 3.4.42 Drawing color picker: 12 preset colors + custom hex input

## 3.5 Chart Interactions

- [ ] 3.5.1 **Crosshair**: follows cursor/touch, vertical + horizontal dashed lines (1px, #666)
- [ ] 3.5.2 Crosshair x-axis label: time/date in box at bottom of vertical line
- [ ] 3.5.3 Crosshair y-axis label: price in box at right side of horizontal line
- [ ] 3.5.4 Crosshair data tooltip: OHLCV values displayed at top-left of chart, updating with cursor position
- [ ] 3.5.5 Crosshair tooltip format: "O: 185.20 H: 186.50 L: 184.90 C: 186.10 V: 12.3M"
- [ ] 3.5.6 **Pan**: click-and-drag (desktop) or single-finger-drag (mobile) to scroll chart horizontally
- [ ] 3.5.7 Pan momentum: release with velocity to coast-scroll with deceleration (300ms ease-out)
- [ ] 3.5.8 Pan vertical: drag on y-axis to scale price range
- [ ] 3.5.9 **Zoom**: scroll wheel (desktop), pinch gesture (mobile)
- [ ] 3.5.10 Zoom: each scroll tick changes visible candle count by ~10%
- [ ] 3.5.11 Zoom minimum: at least 10 candles visible
- [ ] 3.5.12 Zoom maximum: at most 500 candles visible
- [ ] 3.5.13 Zoom animation: smooth 150ms transition between zoom levels
- [ ] 3.5.14 Zoom to fit: double-tap/double-click on chart to auto-fit all loaded data
- [ ] 3.5.15 **Auto-scroll**: chart auto-scrolls right as new candles appear (toggle-able, on by default)
- [ ] 3.5.16 Auto-scroll resumes when user scrolls back to the rightmost candle
- [ ] 3.5.17 "Scroll to latest" button: arrow icon at bottom-right of chart when user has scrolled left
- [ ] 3.5.18 **Tap on candle** (mobile): shows OHLCV tooltip above the candle
- [ ] 3.5.19 **Long-press** (mobile): activates crosshair mode, finger drag to scan across candles
- [ ] 3.5.20 **Right-click** (desktop): context menu with "Add Alert", "Add to Watchlist", "Trade from Chart"
- [ ] 3.5.21 **Chart fullscreen**: button to expand chart to full viewport, press Escape to exit
- [ ] 3.5.22 Chart fullscreen animation: expand from current position (300ms, ease-out)

## 3.6 Chart Layouts

- [ ] 3.6.1 Single chart layout: one chart fills the available area (default)
- [ ] 3.6.2 Split horizontal: two charts side-by-side (50/50 width)
- [ ] 3.6.3 Split vertical: two charts stacked (50/50 height)
- [ ] 3.6.4 Quad layout: four charts in a 2x2 grid
- [ ] 3.6.5 Triple layout: one large chart on left, two stacked on right (60/40 split)
- [ ] 3.6.6 Each chart in a multi-layout can display a different symbol
- [ ] 3.6.7 Each chart in a multi-layout can display a different timeframe
- [ ] 3.6.8 Sync crosshair across multi-layout charts (toggle)
- [ ] 3.6.9 Sync timeframe across multi-layout charts (toggle)
- [ ] 3.6.10 Layout selector: grid icon button in chart toolbar
- [ ] 3.6.11 Resizable dividers between charts in multi-layout: drag to adjust proportions
- [ ] 3.6.12 Multi-layout only available on desktop/tablet (screen width >= 768px)

## 3.7 Chart Comparison Mode

- [ ] 3.7.1 Compare button: "+" icon to overlay additional symbols on the same chart
- [ ] 3.7.2 Comparison mode: normalize all symbols to percentage change from start of visible range
- [ ] 3.7.3 Each comparison symbol gets a unique color from a palette of 8 distinct colors
- [ ] 3.7.4 Comparison legend: symbol name + color swatch + current % change, positioned at top-right
- [ ] 3.7.5 Maximum 5 symbols in comparison mode
- [ ] 3.7.6 Remove comparison symbol: click X on legend item
- [ ] 3.7.7 Comparison symbol search: same search-as-you-type as main symbol search

## 3.8 Chart Themes & Styling

- [ ] 3.8.1 Chart background: default #0A0A1A (near-black with blue tint)
- [ ] 3.8.2 Chart grid lines: #1A1A2E, 0.5px, dashed with 4px dash and 4px gap
- [ ] 3.8.3 Chart grid line toggle: show/hide gridlines
- [ ] 3.8.4 Y-axis labels: 11px, monospace, #888, right-aligned
- [ ] 3.8.5 X-axis labels: 11px, monospace, #888, center-aligned under grid lines
- [ ] 3.8.6 Y-axis price scale: auto-fit with 10% padding above highest and below lowest visible data
- [ ] 3.8.7 Y-axis log scale toggle: switch between linear and logarithmic price axis
- [ ] 3.8.8 Y-axis percentage scale toggle: show y-axis as % change from period start
- [ ] 3.8.9 Chart border: 1px solid #1A1A2E around chart area
- [ ] 3.8.10 Chart corner radius: 12px when displayed as a card widget
- [ ] 3.8.11 Chart toolbar: row of icon buttons above chart (timeframe, chart type, indicators, drawings, compare, settings, fullscreen)
- [ ] 3.8.12 Chart toolbar icon size: 20px, color #AAA, hover color #FFF
- [ ] 3.8.13 Chart toolbar background: transparent, border-bottom 1px solid #1A1A2E
- [ ] 3.8.14 Chart toolbar height: 40px
- [ ] 3.8.15 Current price line: horizontal dashed line at current market price, extending full width, with price label box
- [ ] 3.8.16 Current price label box: background matching bullish/bearish color, white text, 4px padding, right edge of chart
- [ ] 3.8.17 Pre/post-market data: shown as lighter-opacity candles to the right of main session data
- [ ] 3.8.18 Session dividers: subtle vertical lines marking market open/close times

## 3.9 Real-Time Price Animation

- [ ] 3.9.1 Live price tick: current price updates in real-time (or simulated at 1-5 second intervals)
- [ ] 3.9.2 Price tick flash: price label flashes green (up-tick) or red (down-tick) for 200ms on each update
- [ ] 3.9.3 Price tick counter animation: digits roll up/down like an odometer (300ms, ease-out)
- [ ] 3.9.4 Last candle grows in real-time as new ticks arrive (no redraw of entire chart)
- [ ] 3.9.5 New candle creation: when timeframe boundary crosses, old candle finalizes and new candle begins with smooth appearance
- [ ] 3.9.6 Bid/Ask ticker: small text below main price showing best bid x ask ("185.20 x 185.22")
- [ ] 3.9.7 Spread display: calculated spread in cents and basis points
- [ ] 3.9.8 Volume tick: volume updates incrementally with each price tick

## 3.10 Sparklines

- [ ] 3.10.1 Watchlist sparkline: 60px wide x 24px tall mini line chart, last 24h of data
- [ ] 3.10.2 Sparkline color: green if positive, red if negative (matching the stock's daily change)
- [ ] 3.10.3 Sparkline stroke width: 1px
- [ ] 3.10.4 Sparkline no axes or labels: pure line only
- [ ] 3.10.5 Portfolio position sparkline: 80px wide x 32px tall, last 5 days
- [ ] 3.10.6 Sparkline hover (desktop): expand to 120x48px with tooltip showing % change
- [ ] 3.10.7 Sparkline in notifications: 48px wide inline sparkline next to price change
- [ ] 3.10.8 Sparkline animation on load: draw left-to-right in 400ms

## 3.11 Heatmap

- [ ] 3.11.1 Market sector heatmap: treemap layout where rectangle size = market cap, color = daily % change
- [ ] 3.11.2 Heatmap green scale: 0 to +5% maps to #004D00 (dark green) to #00FF00 (bright green)
- [ ] 3.11.3 Heatmap red scale: 0 to -5% maps to #4D0000 (dark red) to #FF0000 (bright red)
- [ ] 3.11.4 Heatmap neutral: 0% = #333333 (dark gray)
- [ ] 3.11.5 Heatmap labels: stock ticker centered in each rectangle, font size scales with rectangle size (min 8px, max 16px)
- [ ] 3.11.6 Heatmap secondary label: % change below ticker in 2px smaller font
- [ ] 3.11.7 Heatmap sector grouping: visible borders between sectors (2px gap)
- [ ] 3.11.8 Heatmap sector labels: sector name at top-left of each sector group in 10px bold text
- [ ] 3.11.9 Heatmap tap/click: navigate to stock detail page
- [ ] 3.11.10 Heatmap tooltip on hover: full name, price, change $, change %, market cap
- [ ] 3.11.11 Heatmap timeframe selector: 1D, 1W, 1M, YTD
- [ ] 3.11.12 Heatmap animation on load: rectangles fade in from center outward (staggered 30ms, 200ms each)
- [ ] 3.11.13 Heatmap animation on timeframe change: colors smoothly transition to new values (400ms)
- [ ] 3.11.14 Heatmap filter: by sector (Technology, Healthcare, Financial, Energy, etc.)
- [ ] 3.11.15 Heatmap for portfolio: show own positions in treemap layout with performance colors
- [ ] 3.11.16 Heatmap zoom: pinch to zoom into a sector, showing individual stocks larger

## 3.12 Treemap (Portfolio View)

- [ ] 3.12.1 Portfolio treemap: rectangle size = position value, color = position P&L %
- [ ] 3.12.2 Treemap label: ticker, share count, P&L %
- [ ] 3.12.3 Treemap coloring: same green/red scale as heatmap
- [ ] 3.12.4 Treemap tap: open position detail bottom sheet
- [ ] 3.12.5 Treemap empty state: single gray rectangle with "No positions yet -- Start trading!"

## 3.13 Chart Loading, Error, and Empty States

- [ ] 3.13.1 Chart loading skeleton: gray pulsing rectangle matching chart dimensions, with faint candlestick silhouettes
- [ ] 3.13.2 Chart loading spinner: small circular spinner (20px) at center of chart area, primary color
- [ ] 3.13.3 Chart loading text: "Loading chart data..." in 12px, #888, centered below spinner
- [ ] 3.13.4 Chart error state: icon (warning triangle, 32px, #FF6D00) + "Chart data unavailable" + "Tap to retry" button
- [ ] 3.13.5 Chart error offline: "You're offline -- Chart will update when connected"
- [ ] 3.13.6 Chart empty state: "No data available for this timeframe" with illustration of flat line
- [ ] 3.13.7 Chart empty IPO stock: "Trading begins on [date]" message
- [ ] 3.13.8 Chart partial data: render available data with a "Data starts here" marker at the oldest point
- [ ] 3.13.9 Chart stale data indicator: "Delayed 15 min" badge if using delayed data

## 3.14 Chart Export & Sharing

- [ ] 3.14.1 Screenshot chart button: camera icon in chart toolbar
- [ ] 3.14.2 Chart screenshot: capture chart as PNG with all overlays and indicators
- [ ] 3.14.3 Chart screenshot watermark: small "Kind-Vest" logo + username in bottom-right corner
- [ ] 3.14.4 Chart screenshot share sheet: native OS share dialog (mobile) or download (desktop)
- [ ] 3.14.5 Chart screenshot resolution: 2x for retina quality
- [ ] 3.14.6 Chart screenshot includes date range and symbol as header text

## 3.15 Price Alerts on Charts

- [ ] 3.15.1 Price alert line: horizontal line on chart at alert price level
- [ ] 3.15.2 Price alert line style: dotted, 1.5px, yellow (#FFD740)
- [ ] 3.15.3 Price alert label: small badge on y-axis showing "Alert: $185.00" with bell icon
- [ ] 3.15.4 Create alert by right-click > "Add alert at $X" on chart
- [ ] 3.15.5 Create alert by dragging the alert line tool from toolbar
- [ ] 3.15.6 Edit alert: drag the alert line to a new price level
- [ ] 3.15.7 Delete alert: right-click alert line > "Remove alert", or drag off chart
- [ ] 3.15.8 Alert triggered visual: line flashes and pulses for 3 seconds, then changes to solid gray (triggered)
- [ ] 3.15.9 Multiple alert lines per chart: up to 10 per symbol

---

# SECTION 4: UI DESIGN SYSTEM

Every design token, component variant, animation, and interaction pattern. This is the single source of truth for the visual language of Kind-Vest.

---

## 4.1 Color System

### 4.1.1 Primary Palette (Dark Mode -- Default)

- [ ] 4.1.1.1 Background Primary: #0A0A1A (app background, main surfaces)
- [ ] 4.1.1.2 Background Secondary: #111128 (cards, panels, elevated surfaces)
- [ ] 4.1.1.3 Background Tertiary: #1A1A3A (input fields, inset surfaces)
- [ ] 4.1.1.4 Surface: #16162E (floating elements, dropdowns, modals)
- [ ] 4.1.1.5 Surface Hover: #1E1E42 (interactive surface on hover)
- [ ] 4.1.1.6 Surface Active: #252550 (interactive surface on press)
- [ ] 4.1.1.7 Border Default: rgba(255, 255, 255, 0.08)
- [ ] 4.1.1.8 Border Strong: rgba(255, 255, 255, 0.16)
- [ ] 4.1.1.9 Border Focus: #6C5CE7 (focus ring color, 2px solid)

### 4.1.2 Text Colors

- [ ] 4.1.2.1 Text Primary: #EEEEF5 (headings, important text)
- [ ] 4.1.2.2 Text Secondary: #A0A0C0 (body text, descriptions)
- [ ] 4.1.2.3 Text Tertiary: #6B6B8A (labels, captions, placeholders)
- [ ] 4.1.2.4 Text Disabled: #44445E (disabled buttons, inactive labels)
- [ ] 4.1.2.5 Text Inverse: #0A0A1A (text on light backgrounds, like within buttons)
- [ ] 4.1.2.6 Text Link: #8B7CF7 (clickable links, underlined on hover)

### 4.1.3 Accent Colors

- [ ] 4.1.3.1 Primary (Brand): #6C5CE7 (main actions, active states, focus rings)
- [ ] 4.1.3.2 Primary Hover: #7D6FF0
- [ ] 4.1.3.3 Primary Active: #5A4BD4
- [ ] 4.1.3.4 Primary Muted: rgba(108, 92, 231, 0.15) (backgrounds tinted with primary)
- [ ] 4.1.3.5 Success: #00C853 (profit, positive change, confirmations)
- [ ] 4.1.3.6 Success Hover: #00E676
- [ ] 4.1.3.7 Success Muted: rgba(0, 200, 83, 0.12)
- [ ] 4.1.3.8 Error / Danger: #FF1744 (loss, negative change, errors, destructive actions)
- [ ] 4.1.3.9 Error Hover: #FF4569
- [ ] 4.1.3.10 Error Muted: rgba(255, 23, 68, 0.12)
- [ ] 4.1.3.11 Warning: #FF9100 (caution, pending states, margin warnings)
- [ ] 4.1.3.12 Warning Muted: rgba(255, 145, 0, 0.12)
- [ ] 4.1.3.13 Info: #448AFF (informational notices, tips)
- [ ] 4.1.3.14 Info Muted: rgba(68, 138, 255, 0.12)
- [ ] 4.1.3.15 Gold: #FFD740 (premium, achievements, rank-up highlights)
- [ ] 4.1.3.16 Cyan: #00E5FF (special accents, crypto theme, futuristic UI elements)

### 4.1.4 Light Mode Palette

- [ ] 4.1.4.1 Background Primary: #F8F8FC
- [ ] 4.1.4.2 Background Secondary: #FFFFFF
- [ ] 4.1.4.3 Background Tertiary: #EDEDF5
- [ ] 4.1.4.4 Surface: #FFFFFF
- [ ] 4.1.4.5 Surface Hover: #F0F0FA
- [ ] 4.1.4.6 Surface Active: #E5E5F0
- [ ] 4.1.4.7 Border Default: rgba(0, 0, 0, 0.08)
- [ ] 4.1.4.8 Border Strong: rgba(0, 0, 0, 0.16)
- [ ] 4.1.4.9 Text Primary: #1A1A2E
- [ ] 4.1.4.10 Text Secondary: #555570
- [ ] 4.1.4.11 Text Tertiary: #8888A0
- [ ] 4.1.4.12 All accent colors remain the same between dark and light mode

### 4.1.5 Color-Blind Mode

- [ ] 4.1.5.1 Profit color (replaces green): #0077B6 (blue)
- [ ] 4.1.5.2 Loss color (replaces red): #E07000 (orange)
- [ ] 4.1.5.3 All chart bullish/bearish colors swap to blue/orange
- [ ] 4.1.5.4 Toggle: "Color-blind friendly" in Settings > Accessibility
- [ ] 4.1.5.5 Pattern fills: add diagonal hatching to loss bars/candles for additional distinction

### 4.1.6 High Contrast Mode

- [ ] 4.1.6.1 Background: pure #000000
- [ ] 4.1.6.2 Text: pure #FFFFFF
- [ ] 4.1.6.3 Borders: all borders become 2px solid #FFFFFF
- [ ] 4.1.6.4 Minimum contrast ratio: 7:1 for all text (WCAG AAA)
- [ ] 4.1.6.5 Toggle: "High contrast" in Settings > Accessibility

## 4.2 Typography

- [ ] 4.2.1 Primary font family: "Inter" (loaded via Google Fonts or self-hosted, with system fallbacks: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)
- [ ] 4.2.2 Monospace font family: "JetBrains Mono" for prices, numbers, code (fallback: "SF Mono", "Fira Code", monospace)
- [ ] 4.2.3 Display XL: 48px / 700 weight / 56px line-height / -0.02em letter-spacing (splash screens, giant portfolio value)
- [ ] 4.2.4 Display L: 36px / 700 / 44px / -0.015em (section hero headings)
- [ ] 4.2.5 Display M: 28px / 700 / 36px / -0.01em (page titles)
- [ ] 4.2.6 Heading 1: 24px / 600 / 32px / -0.01em (section headings)
- [ ] 4.2.7 Heading 2: 20px / 600 / 28px / -0.005em (card titles, sub-section headings)
- [ ] 4.2.8 Heading 3: 16px / 600 / 24px / 0em (widget headings, list section headers)
- [ ] 4.2.9 Body L: 16px / 400 / 24px / 0em (primary body text)
- [ ] 4.2.10 Body M: 14px / 400 / 20px / 0em (secondary body text, descriptions)
- [ ] 4.2.11 Body S: 12px / 400 / 16px / 0.01em (captions, labels, helper text)
- [ ] 4.2.12 Label L: 14px / 500 / 20px / 0.02em (button labels, nav items, form labels)
- [ ] 4.2.13 Label M: 12px / 500 / 16px / 0.02em (badges, tags, small buttons)
- [ ] 4.2.14 Label S: 10px / 500 / 14px / 0.04em (overline labels, timestamps)
- [ ] 4.2.15 Price Display: JetBrains Mono, 24px / 700 / 32px / -0.02em (stock detail page current price)
- [ ] 4.2.16 Price Inline: JetBrains Mono, 14px / 500 / 20px / 0em (prices in lists, tables)
- [ ] 4.2.17 Price Change: JetBrains Mono, 14px / 600 / 20px / 0em + color (green/red per direction)
- [ ] 4.2.18 Max line width: 720px for body text to ensure readability
- [ ] 4.2.19 Truncation: single-line text truncates with ellipsis, multi-line clamps at 3 lines with "...more" link
- [ ] 4.2.20 Font loading strategy: font-display: swap, preload critical weights (400, 500, 600, 700)

## 4.3 Spacing Scale

- [ ] 4.3.1 Spacing 0: 0px
- [ ] 4.3.2 Spacing 1: 4px (tight internal padding, inline spacing)
- [ ] 4.3.3 Spacing 2: 8px (compact list item gaps, icon-to-text gap)
- [ ] 4.3.4 Spacing 3: 12px (standard internal padding, between related elements)
- [ ] 4.3.5 Spacing 4: 16px (card internal padding, form field gap, standard component spacing)
- [ ] 4.3.6 Spacing 5: 20px (between card body sections)
- [ ] 4.3.7 Spacing 6: 24px (between major content blocks within a page)
- [ ] 4.3.8 Spacing 7: 32px (between page sections, major groups)
- [ ] 4.3.9 Spacing 8: 40px (between page-level sections on desktop)
- [ ] 4.3.10 Spacing 9: 48px (top/bottom page padding)
- [ ] 4.3.11 Spacing 10: 64px (major layout gaps, hero section padding)
- [ ] 4.3.12 Page horizontal padding: 16px mobile, 24px tablet, 32px desktop
- [ ] 4.3.13 Content max width: 1200px, centered, with auto margins on wider screens

## 4.4 Border Radius Scale

- [ ] 4.4.1 Radius 0: 0px (sharp corners, used sparingly)
- [ ] 4.4.2 Radius XS: 4px (small badges, tags, inline code blocks)
- [ ] 4.4.3 Radius S: 8px (buttons, input fields, small cards)
- [ ] 4.4.4 Radius M: 12px (standard cards, dialogs, dropdown menus)
- [ ] 4.4.5 Radius L: 16px (large cards, bottom sheets, chart containers)
- [ ] 4.4.6 Radius XL: 24px (floating action buttons, prominent CTAs, search bars)
- [ ] 4.4.7 Radius Full: 9999px (pills, circular avatars, toggle switches)

## 4.5 Shadow / Elevation Scale

- [ ] 4.5.1 Elevation 0: none (flat elements, resting surfaces)
- [ ] 4.5.2 Elevation 1: 0 1px 3px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.12) (subtle card lift)
- [ ] 4.5.3 Elevation 2: 0 4px 6px rgba(0, 0, 0, 0.25), 0 2px 4px rgba(0, 0, 0, 0.15) (cards, dropdowns)
- [ ] 4.5.4 Elevation 3: 0 10px 20px rgba(0, 0, 0, 0.3), 0 3px 6px rgba(0, 0, 0, 0.18) (modals, popovers)
- [ ] 4.5.5 Elevation 4: 0 20px 40px rgba(0, 0, 0, 0.35), 0 5px 10px rgba(0, 0, 0, 0.2) (overlay sheets, nav drawers)
- [ ] 4.5.6 Glow effect (primary): 0 0 20px rgba(108, 92, 231, 0.3) (used on primary CTA hover, focus ring glow)
- [ ] 4.5.7 Glow effect (success): 0 0 15px rgba(0, 200, 83, 0.25) (profit indicators, success states)
- [ ] 4.5.8 Glow effect (danger): 0 0 15px rgba(255, 23, 68, 0.25) (loss indicators, error states)

## 4.6 Glassmorphism Specifications

- [ ] 4.6.1 Glass background: rgba(17, 17, 40, 0.7) (dark glass)
- [ ] 4.6.2 Glass backdrop-filter: blur(16px) saturate(180%)
- [ ] 4.6.3 Glass border: 1px solid rgba(255, 255, 255, 0.08)
- [ ] 4.6.4 Glass inner highlight: inset box-shadow 0 1px 0 rgba(255, 255, 255, 0.05) (top edge shine)
- [ ] 4.6.5 Glass border-radius: Radius M (12px) for cards, Radius L (16px) for large panels
- [ ] 4.6.6 Used on: floating navigation, order confirmation overlays, chart tooltips, Vestor speech bubbles
- [ ] 4.6.7 Fallback for no backdrop-filter support: solid rgba(17, 17, 40, 0.95)

## 4.7 Button Components

### 4.7.1 Button Sizes

- [ ] 4.7.1.1 Button XL: height 56px, padding 0 32px, font Label L (14px/500), border-radius Radius S (8px)
- [ ] 4.7.1.2 Button L: height 48px, padding 0 24px, font Label L (14px/500), border-radius Radius S (8px)
- [ ] 4.7.1.3 Button M: height 40px, padding 0 20px, font Label M (12px/500), border-radius Radius S (8px)
- [ ] 4.7.1.4 Button S: height 32px, padding 0 16px, font Label M (12px/500), border-radius Radius XS (4px)
- [ ] 4.7.1.5 Button XS: height 24px, padding 0 12px, font Label S (10px/500), border-radius Radius XS (4px)
- [ ] 4.7.1.6 Icon button: square (same height and width), icon centered, sizes match above

### 4.7.2 Button Variants

- [ ] 4.7.2.1 Primary: background #6C5CE7, text #FFFFFF, border none
- [ ] 4.7.2.2 Primary hover: background #7D6FF0, glow effect (primary)
- [ ] 4.7.2.3 Primary active (pressed): background #5A4BD4, scale(0.98), no glow
- [ ] 4.7.2.4 Primary disabled: background #6C5CE7 at 30% opacity, text at 50% opacity, cursor not-allowed
- [ ] 4.7.2.5 Primary loading: text replaced with spinner (16px, white), button width stays fixed
- [ ] 4.7.2.6 Secondary: background transparent, text #6C5CE7, border 1px solid #6C5CE7
- [ ] 4.7.2.7 Secondary hover: background rgba(108, 92, 231, 0.1), border color #7D6FF0
- [ ] 4.7.2.8 Secondary active: background rgba(108, 92, 231, 0.2)
- [ ] 4.7.2.9 Secondary disabled: border and text at 30% opacity
- [ ] 4.7.2.10 Ghost: background transparent, text Text Secondary, border none
- [ ] 4.7.2.11 Ghost hover: background Surface Hover
- [ ] 4.7.2.12 Ghost active: background Surface Active
- [ ] 4.7.2.13 Danger: background #FF1744, text #FFFFFF
- [ ] 4.7.2.14 Danger hover: background #FF4569
- [ ] 4.7.2.15 Danger active: background #D50032
- [ ] 4.7.2.16 Success: background #00C853, text #0A0A1A
- [ ] 4.7.2.17 Success hover: background #00E676

### 4.7.3 Button States & Interactions

- [ ] 4.7.3.1 Focus state: 2px solid #6C5CE7 focus ring with 2px offset, plus glow effect
- [ ] 4.7.3.2 Hover transition: background-color 150ms ease, box-shadow 150ms ease
- [ ] 4.7.3.3 Active (press) transition: transform 50ms ease, background-color 50ms ease
- [ ] 4.7.3.4 Ripple effect on tap (mobile): radial gradient expands from touch point, 300ms, then fades out 200ms
- [ ] 4.7.3.5 Button with leading icon: icon (16px in M/L buttons, 12px in S/XS) + 8px gap + label
- [ ] 4.7.3.6 Button with trailing icon: label + 8px gap + icon
- [ ] 4.7.3.7 Full-width button: width 100%, used for form submission and bottom-of-sheet CTAs

## 4.8 Card Components

- [ ] 4.8.1 Card background: Background Secondary (#111128)
- [ ] 4.8.2 Card border: 1px solid Border Default (rgba(255,255,255,0.08))
- [ ] 4.8.3 Card border-radius: Radius M (12px)
- [ ] 4.8.4 Card padding: Spacing 4 (16px) on all sides
- [ ] 4.8.5 Card shadow: Elevation 1
- [ ] 4.8.6 Card hover: border-color shifts to Border Strong, Elevation 2, transition 150ms
- [ ] 4.8.7 Card active (pressed): scale(0.99), Elevation 1, transition 50ms
- [ ] 4.8.8 Card focus: focus ring 2px solid Primary, 2px offset
- [ ] 4.8.9 Card selected: border-color Primary (#6C5CE7), Primary Muted background
- [ ] 4.8.10 Card spacing between stacked cards: Spacing 3 (12px)
- [ ] 4.8.11 Card header area: bottom border 1px solid Border Default, padding-bottom Spacing 3
- [ ] 4.8.12 Card footer area: top border, padding-top Spacing 3, typically contains action buttons

## 4.9 Input Fields

- [ ] 4.9.1 Input height: 48px (L), 40px (M), 32px (S)
- [ ] 4.9.2 Input background: Background Tertiary (#1A1A3A)
- [ ] 4.9.3 Input border: 1px solid Border Default
- [ ] 4.9.4 Input border-radius: Radius S (8px)
- [ ] 4.9.5 Input padding: 12px horizontal
- [ ] 4.9.6 Input text: Body M (14px/400), Text Primary color
- [ ] 4.9.7 Input placeholder: Body M (14px/400), Text Tertiary color
- [ ] 4.9.8 Input focus: border-color Primary, glow effect (primary) at 50% intensity, transition 150ms
- [ ] 4.9.9 Input error: border-color Error, glow effect (danger) at 50% intensity
- [ ] 4.9.10 Input error message: Body S (12px), Error color, 4px below input, with warning icon (12px)
- [ ] 4.9.11 Input disabled: opacity 0.5, cursor not-allowed, background slightly darker
- [ ] 4.9.12 Input filled (has value): label floats above (12px, Text Tertiary), value text is Primary
- [ ] 4.9.13 Input with leading icon: icon at left (20px), 8px gap to text, padding-left 40px
- [ ] 4.9.14 Input with trailing icon (clear button): X icon at right, appears when input has value, tap clears
- [ ] 4.9.15 Input character counter: right-aligned below input "23/140" in Label S, Text Tertiary
- [ ] 4.9.16 Input helper text: Body S, Text Tertiary, 4px below input (opposite side from error if both shown)
- [ ] 4.9.17 Search input: Radius XL (24px), leading magnifying glass icon, trailing clear button

## 4.10 Toggle / Switch

- [ ] 4.10.1 Switch track: 44px wide x 24px tall, Radius Full
- [ ] 4.10.2 Switch track off: Background Tertiary (#1A1A3A) with Border Default
- [ ] 4.10.3 Switch track on: Primary (#6C5CE7)
- [ ] 4.10.4 Switch thumb: 20px circle, white, centered vertically, 2px from edge
- [ ] 4.10.5 Switch thumb shadow: Elevation 1
- [ ] 4.10.6 Switch animation: thumb slides 20px (left-to-right or right-to-left), 200ms, cubic-bezier(0.4, 0, 0.2, 1)
- [ ] 4.10.7 Switch track color transition: 200ms ease
- [ ] 4.10.8 Switch disabled: opacity 0.4
- [ ] 4.10.9 Switch focus ring: 2px solid Primary with 2px offset around entire switch

## 4.11 Checkbox & Radio

- [ ] 4.11.1 Checkbox unchecked: 20px square, Radius XS (4px), Border Strong, Background Tertiary
- [ ] 4.11.2 Checkbox checked: Primary background, white checkmark icon (12px), scale bounce animation (1.0 -> 1.15 -> 1.0, 200ms)
- [ ] 4.11.3 Checkbox indeterminate: Primary background, white horizontal dash (12px)
- [ ] 4.11.4 Checkbox disabled: opacity 0.4
- [ ] 4.11.5 Checkbox focus: 2px Primary focus ring
- [ ] 4.11.6 Radio unchecked: 20px circle, Border Strong, Background Tertiary
- [ ] 4.11.7 Radio checked: Primary border (2px), white fill (6px inner circle), scale bounce animation
- [ ] 4.11.8 Radio disabled: opacity 0.4
- [ ] 4.11.9 Checkbox/radio label: Body M, 8px gap from box, clickable area extends to label text

## 4.12 Tabs

- [ ] 4.12.1 Tab bar: horizontal row, bottom border 1px solid Border Default
- [ ] 4.12.2 Tab item: padding 12px 16px, Label L text
- [ ] 4.12.3 Tab active: Text Primary color, 2px solid Primary bottom border (active indicator)
- [ ] 4.12.4 Tab inactive: Text Tertiary color, no bottom border
- [ ] 4.12.5 Tab hover: Text Secondary color, background Surface Hover
- [ ] 4.12.6 Tab active indicator animation: slides horizontally from previous tab to current (250ms, ease-out)
- [ ] 4.12.7 Tab with badge: notification count badge (6px red dot or number badge) on tab label
- [ ] 4.12.8 Scrollable tabs: horizontal scroll when tabs overflow container width, with fade-out edge indicators
- [ ] 4.12.9 Tab icon + label variant: 16px icon above label text, centered

## 4.13 Modal / Dialog

- [ ] 4.13.1 Modal overlay: rgba(0, 0, 0, 0.6), backdrop-filter: blur(4px)
- [ ] 4.13.2 Modal container: max-width 480px, Background Secondary, Radius L (16px), Elevation 4
- [ ] 4.13.3 Modal padding: Spacing 6 (24px) all sides
- [ ] 4.13.4 Modal title: Heading 2 (20px/600), Text Primary, centered or left-aligned
- [ ] 4.13.5 Modal body: Body M (14px/400), Text Secondary
- [ ] 4.13.6 Modal actions: right-aligned buttons with 12px gap, or full-width stacked on mobile
- [ ] 4.13.7 Modal close button: X icon, 24px, top-right corner, Ghost button style
- [ ] 4.13.8 Modal entrance animation: overlay fades in (200ms), container scales from 0.95 to 1.0 and fades in (250ms, ease-out)
- [ ] 4.13.9 Modal exit animation: reverse of entrance (200ms)
- [ ] 4.13.10 Modal tap outside to dismiss (configurable, on by default)
- [ ] 4.13.11 Modal trap focus: keyboard focus cycles within modal while open
- [ ] 4.13.12 Modal scroll: body scrolls if content exceeds viewport, actions stay fixed at bottom
- [ ] 4.13.13 Destructive confirmation modal: danger-colored action button, "Type DELETE to confirm" for irreversible actions

## 4.14 Toast Notifications

- [ ] 4.14.1 Toast position: top-center on mobile (below status bar), top-right on desktop
- [ ] 4.14.2 Toast max width: 400px on desktop, full-width minus 32px on mobile
- [ ] 4.14.3 Toast height: auto, min 48px
- [ ] 4.14.4 Toast border-radius: Radius M (12px)
- [ ] 4.14.5 Toast shadow: Elevation 3
- [ ] 4.14.6 Toast success: left accent bar 4px solid #00C853, icon green checkmark
- [ ] 4.14.7 Toast error: left accent bar 4px solid #FF1744, icon red X circle
- [ ] 4.14.8 Toast warning: left accent bar 4px solid #FF9100, icon orange warning triangle
- [ ] 4.14.9 Toast info: left accent bar 4px solid #448AFF, icon blue info circle
- [ ] 4.14.10 Toast background: glassmorphism (Glass background + blur)
- [ ] 4.14.11 Toast text: Body M (14px), Text Primary for title, Text Secondary for description
- [ ] 4.14.12 Toast entrance: slide down from top + fade in (300ms, ease-out)
- [ ] 4.14.13 Toast exit: slide up + fade out (200ms, ease-in)
- [ ] 4.14.14 Toast auto-dismiss: 4 seconds for success/info, 6 seconds for warning, persistent for error (until dismissed)
- [ ] 4.14.15 Toast dismiss: swipe up (mobile), click X (desktop)
- [ ] 4.14.16 Toast stacking: max 3 visible, older toasts shift down, 8px gap between
- [ ] 4.14.17 Toast action button: small text-button link at right side (e.g., "Undo", "View")
- [ ] 4.14.18 Toast progress bar: thin 2px bar at bottom that shrinks over the auto-dismiss duration

## 4.15 Bottom Sheet (Mobile)

- [ ] 4.15.1 Bottom sheet background: Surface (#16162E) with glassmorphism
- [ ] 4.15.2 Bottom sheet border-radius: Radius L (16px) on top-left and top-right, 0 on bottom
- [ ] 4.15.3 Bottom sheet drag handle: 40px x 4px rounded bar, centered at top, 8px from top edge, #555 color
- [ ] 4.15.4 Bottom sheet snap points: 25% viewport height, 50%, 90% (configurable per sheet)
- [ ] 4.15.5 Bottom sheet drag gesture: drag handle or content area to resize, spring physics (damping 0.8, stiffness 300)
- [ ] 4.15.6 Bottom sheet dismiss: drag below 15% viewport height, or tap overlay
- [ ] 4.15.7 Bottom sheet overlay: rgba(0, 0, 0, 0.4) behind sheet
- [ ] 4.15.8 Bottom sheet entrance: slides up from bottom (300ms, ease-out)
- [ ] 4.15.9 Bottom sheet exit: slides down (200ms, ease-in)
- [ ] 4.15.10 Bottom sheet scroll: internal content scrolls when sheet is at max height, sheet drag only from handle

## 4.16 Navigation

### 4.16.1 Bottom Navigation (Mobile)

- [ ] 4.16.1.1 Bottom nav bar height: 56px + safe area inset bottom
- [ ] 4.16.1.2 Bottom nav background: Background Secondary with glassmorphism
- [ ] 4.16.1.3 Bottom nav top border: 1px solid Border Default
- [ ] 4.16.1.4 Bottom nav items: 5 items (Home, Markets, Trade, Social, Profile)
- [ ] 4.16.1.5 Bottom nav icon: 24px, Text Tertiary when inactive
- [ ] 4.16.1.6 Bottom nav label: Label S (10px), 2px below icon, Text Tertiary when inactive
- [ ] 4.16.1.7 Bottom nav active icon: Primary color (#6C5CE7)
- [ ] 4.16.1.8 Bottom nav active label: Primary color
- [ ] 4.16.1.9 Bottom nav active indicator: small dot (4px circle, Primary) below icon or pill background behind icon
- [ ] 4.16.1.10 Bottom nav tap animation: icon scales 0.9 -> 1.0 (100ms) on tap
- [ ] 4.16.1.11 Bottom nav notification badge: red dot (8px) on top-right of icon for unread notifications
- [ ] 4.16.1.12 Center "Trade" button: slightly elevated (raised 8px), circular (56px), Primary background, white icon -- stands out from other nav items

### 4.16.2 Sidebar Navigation (Desktop)

- [ ] 4.16.2.1 Sidebar width: 240px expanded, 64px collapsed
- [ ] 4.16.2.2 Sidebar background: Background Secondary (#111128)
- [ ] 4.16.2.3 Sidebar border-right: 1px solid Border Default
- [ ] 4.16.2.4 Sidebar logo area: top 64px, Kind-Vest logo + Vestor icon
- [ ] 4.16.2.5 Sidebar nav items: icon (20px) + label (Label L), padding 12px 16px, Radius S (8px)
- [ ] 4.16.2.6 Sidebar active item: Primary Muted background, Primary text color, left accent bar 3px
- [ ] 4.16.2.7 Sidebar hover item: Surface Hover background
- [ ] 4.16.2.8 Sidebar collapse toggle: chevron button at bottom of sidebar, rotates 180deg on collapse/expand
- [ ] 4.16.2.9 Sidebar collapse animation: width transitions 240px -> 64px (250ms, ease-out), labels fade out (150ms)
- [ ] 4.16.2.10 Sidebar in collapsed state: show icons only with tooltip on hover

## 4.17 Loading States

- [ ] 4.17.1 Skeleton loader: gray (#1A1A3A) rectangles with shimmer animation (gradient sweep left-to-right, 1.5s infinite)
- [ ] 4.17.2 Skeleton for text: rounded rectangles matching expected text line height, random widths (60-100%)
- [ ] 4.17.3 Skeleton for avatar: circle matching avatar size
- [ ] 4.17.4 Skeleton for card: full card outline with skeleton lines inside
- [ ] 4.17.5 Skeleton for chart: skeleton candlestick silhouettes (8-12 bars of varying heights)
- [ ] 4.17.6 Spinner: circular, 24px default size, 2px stroke, Primary color, 75% arc, 800ms per rotation
- [ ] 4.17.7 Spinner sizes: 16px (inline), 24px (button), 40px (card center), 64px (full page)
- [ ] 4.17.8 Full-page loading: centered spinner (64px) + "Loading..." text + Vestor idle animation below
- [ ] 4.17.9 Pull-to-refresh (mobile): pull down 80px to trigger, spinner appears at top, data reloads
- [ ] 4.17.10 Pull-to-refresh arrow: rotates 180deg as user pulls past threshold, then becomes spinner
- [ ] 4.17.11 Infinite scroll loader: spinner (24px) at bottom of list when loading more items
- [ ] 4.17.12 Progress bar: horizontal, 4px height, Primary color fill, used for multi-step processes

## 4.18 Empty States

- [ ] 4.18.1 Empty portfolio: illustration of Vestor looking at an empty chart + "Your portfolio is empty" heading + "Start trading to see your investments here" body + "Explore Markets" primary button
- [ ] 4.18.2 Empty watchlist: Vestor with binoculars + "No stocks on your watchlist" + "Add stocks you want to track" + "Browse Markets" button
- [ ] 4.18.3 Empty order history: Vestor with a blank notepad + "No orders yet" + "Place your first trade to see it here"
- [ ] 4.18.4 Empty search results: Vestor shrugging + "No results for '[query]'" + "Try a different search term"
- [ ] 4.18.5 Empty notifications: Vestor sleeping + "All caught up!" + "No new notifications"
- [ ] 4.18.6 Empty leagues: Vestor with a trophy + "Join a league to compete!" + "Find League" button
- [ ] 4.18.7 Empty state illustration: 120px x 120px, centered, muted colors matching theme
- [ ] 4.18.8 Empty state heading: Heading 2, Text Primary, centered
- [ ] 4.18.9 Empty state description: Body M, Text Secondary, centered, max 280px width
- [ ] 4.18.10 Empty state CTA: Primary button, centered, 16px below description

## 4.19 Error States

- [ ] 4.19.1 Network error: wifi-off icon (40px, Error color) + "No internet connection" + "Check your connection and try again" + "Retry" button
- [ ] 4.19.2 Server error: server icon with X (40px) + "Something went wrong" + "Our servers are having issues. Please try again later." + "Retry" button
- [ ] 4.19.3 404 / Not found: Vestor confused + "Page not found" + "Back to Home" button
- [ ] 4.19.4 Permission denied: lock icon + "Access denied" + explanation
- [ ] 4.19.5 Session expired: Vestor waving + "Session expired" + "Sign in again" button
- [ ] 4.19.6 Error boundary (crash): "Oops, something broke" + "Restart App" button + small "Report Issue" link
- [ ] 4.19.7 Inline error: red text below failed element with retry link
- [ ] 4.19.8 Error state retry button: Secondary button style, includes loading spinner when retrying

## 4.20 Animation Specifications

### 4.20.1 Timing Functions

- [ ] 4.20.1.1 ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1) -- default for most transitions
- [ ] 4.20.1.2 ease-enter: cubic-bezier(0.0, 0.0, 0.2, 1) -- elements entering the screen
- [ ] 4.20.1.3 ease-exit: cubic-bezier(0.4, 0.0, 1, 1) -- elements leaving the screen
- [ ] 4.20.1.4 ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1) -- playful bounces (Vestor, celebrations)
- [ ] 4.20.1.5 spring: damping 0.7, stiffness 400 -- bottom sheets, drag interactions

### 4.20.2 Duration Scale

- [ ] 4.20.2.1 Duration instant: 50ms (active states, press feedback)
- [ ] 4.20.2.2 Duration fast: 150ms (hover states, color changes, opacity changes)
- [ ] 4.20.2.3 Duration normal: 250ms (standard transitions, tab switches, accordion open/close)
- [ ] 4.20.2.4 Duration slow: 400ms (page transitions, modal enter/exit, complex animations)
- [ ] 4.20.2.5 Duration deliberate: 600ms (chart draw animations, celebration effects)

### 4.20.3 Specific Animations

- [ ] 4.20.3.1 Page transition: outgoing page fades out + slides left 20px (200ms), incoming page fades in + slides from right 20px (250ms)
- [ ] 4.20.3.2 List item stagger: items appear with 30ms stagger, each fades in + slides up 8px (200ms)
- [ ] 4.20.3.3 Card entrance: fade in + scale from 0.97 to 1.0 (250ms, ease-enter)
- [ ] 4.20.3.4 Number counter: digits animate up/down to new value (300ms, ease-standard)
- [ ] 4.20.3.5 Confetti celebration: 50 particles, random colors from accent palette, burst from center, gravity fall, 2s duration, used for milestones
- [ ] 4.20.3.6 Progress ring fill: animated arc that sweeps from 0 to target angle (600ms, ease-standard)
- [ ] 4.20.3.7 Shake animation (error): translateX +/-4px, 3 shakes, 300ms total -- used on invalid form submission
- [ ] 4.20.3.8 Pulse animation: scale 1.0 -> 1.05 -> 1.0, 1.5s infinite -- used on live price dot, notifications

### 4.20.4 Reduced Motion

- [ ] 4.20.4.1 Respect prefers-reduced-motion media query: all animations replaced with instant transitions
- [ ] 4.20.4.2 Essential state changes still use 150ms crossfade for context
- [ ] 4.20.4.3 Vestor animations disabled, replaced with static pose
- [ ] 4.20.4.4 Confetti and particle effects completely removed
- [ ] 4.20.4.5 "Reduce motion" manual toggle in Settings > Accessibility (overrides OS setting to always reduce)

## 4.21 Icon System

- [ ] 4.21.1 Icon library: Lucide icons (open source, consistent stroke style)
- [ ] 4.21.2 Icon sizes: 12px (inline), 16px (small actions), 20px (standard), 24px (primary actions), 32px (featured)
- [ ] 4.21.3 Icon stroke width: 1.5px at 20px+ sizes, 2px at 16px and below
- [ ] 4.21.4 Icon color: inherits from parent text color by default
- [ ] 4.21.5 Custom icons: create custom SVG icons for trading-specific concepts (candlestick, options chain, margin, P&L, bull, bear)
- [ ] 4.21.6 Animated icons: checkmark draws itself on success (300ms), X shakes on error (300ms)

## 4.22 Avatar System

- [ ] 4.22.1 Avatar sizes: 24px (inline mention), 32px (list items), 40px (comments, chat), 48px (profile card), 64px (profile page), 96px (settings)
- [ ] 4.22.2 Avatar shape: circle with Radius Full
- [ ] 4.22.3 Avatar border: 2px solid Border Default (optional, on for profile views)
- [ ] 4.22.4 Avatar fallback: user's initials in circle with hashed background color from username
- [ ] 4.22.5 Avatar fallback colors: 8 preset background colors deterministically assigned based on username hash
- [ ] 4.22.6 Avatar loading state: gray circle placeholder with shimmer
- [ ] 4.22.7 Avatar with status indicator: 8px colored dot at bottom-right (green = online, gray = offline)
- [ ] 4.22.8 Avatar with rank badge: small rank icon (16px) overlaid at bottom-right

## 4.23 Badge System

- [ ] 4.23.1 Notification dot: 8px circle, Error color (#FF1744), no text, positioned top-right of parent
- [ ] 4.23.2 Count badge: min 16px circle (expands for 2+ digits), Error background, white text (10px bold)
- [ ] 4.23.3 Count badge max: "99+" for counts over 99
- [ ] 4.23.4 Status badge: pill shape, 6px vertical padding, 10px horizontal, Label S text
- [ ] 4.23.5 Status badge colors: Success (green bg + text), Warning (orange bg + text), Error (red bg + text), Info (blue bg + text), Neutral (gray bg + text)
- [ ] 4.23.6 Badge entrance animation: scale from 0 to 1 with bounce (300ms, ease-bounce)
- [ ] 4.23.7 Badge update animation: brief scale pulse (1.0 -> 1.2 -> 1.0, 200ms) when count changes

## 4.24 Dividers

- [ ] 4.24.1 Horizontal divider: 1px solid Border Default, full width
- [ ] 4.24.2 Horizontal divider with label: "or" text centered, lines on either side
- [ ] 4.24.3 Vertical divider: 1px solid Border Default, full height
- [ ] 4.24.4 Section divider: 8px solid Background Primary (thicker gap between major sections)

## 4.25 Number & Date Formatting

- [ ] 4.25.1 Currency: $1,234.56 (USD with 2 decimal places, comma thousands separator)
- [ ] 4.25.2 Currency (crypto): 0.00345678 BTC (up to 8 decimal places, no comma)
- [ ] 4.25.3 Percentage: +12.34% or -5.67% (always show sign, 2 decimal places)
- [ ] 4.25.4 Compact numbers: 1.2K, 45.3M, 1.8B, 2.1T (for market cap, volume)
- [ ] 4.25.5 Share quantity: up to 6 decimal places for fractional, no trailing zeros
- [ ] 4.25.6 Date: "Apr 11, 2026" format for full dates
- [ ] 4.25.7 Time: "9:30 AM ET" format with timezone
- [ ] 4.25.8 Relative time: "2m ago", "1h ago", "Yesterday", "Apr 9" (degrades with age)
- [ ] 4.25.9 Countdown: "2d 14h 32m" format for expirations and events

## 4.26 Responsive Breakpoints

- [ ] 4.26.1 Mobile: 0 - 639px (single column, bottom nav, full-width cards)
- [ ] 4.26.2 Tablet: 640 - 1023px (sidebar + content, 2-column grids)
- [ ] 4.26.3 Desktop: 1024 - 1439px (sidebar + content + side panel, 3-column grids)
- [ ] 4.26.4 Desktop XL: 1440px+ (max-width container centered, larger charts)
- [ ] 4.26.5 Breakpoint transitions: layout shifts are instant (no animation between breakpoints)

## 4.27 Touch & Accessibility Targets

- [ ] 4.27.1 Minimum touch target: 44px x 44px (WCAG 2.5.5 AAA)
- [ ] 4.27.2 Touch target spacing: minimum 8px between adjacent interactive elements
- [ ] 4.27.3 Safe area: respect device safe area insets (notch, home indicator, status bar)
- [ ] 4.27.4 Keyboard navigation: all interactive elements reachable via Tab key
- [ ] 4.27.5 Focus order: logical tab order matching visual layout (left-to-right, top-to-bottom)
- [ ] 4.27.6 Skip-to-content link: first focusable element, hidden until focused
- [ ] 4.27.7 ARIA labels: all icon-only buttons have aria-label describing their action
- [ ] 4.27.8 ARIA live regions: price updates, toast notifications, and trade confirmations announced to screen readers
- [ ] 4.27.9 Screen reader: chart data available as accessible table alternative
- [ ] 4.27.10 Keyboard avoidance (mobile): when keyboard opens, scroll active input into view with 16px clearance above keyboard
- [ ] 4.27.11 Haptic feedback: light tap for button press, medium for toggle, heavy for trade confirmation (iOS Taptic Engine / Android vibration)
- [ ] 4.27.12 Sound effects: subtle click for buttons (disabled by default), cash register for successful trade, alert chime for notifications -- all togglable in settings

## 4.28 Scroll Behavior

- [ ] 4.28.1 Smooth scroll: scroll-behavior: smooth for anchor links and programmatic scrolls
- [ ] 4.28.2 Scroll snap (horizontal): snap to card boundaries in horizontally scrolling carousels
- [ ] 4.28.3 Scroll indicator: thin 2px scrollbar, Primary color thumb, transparent track, auto-hide after 1s of no scroll
- [ ] 4.28.4 Overscroll bounce: elastic overscroll on mobile (native behavior), none on desktop
- [ ] 4.28.5 Scroll-to-top: floating button appears after scrolling down 200px, tapping smoothly scrolls to top (400ms)

---

> **End of PART 1**
>
> **Total features specified**: 758
> **Sections covered**: Owl Mascot System, Trading Engine, Charts & Visualization, UI Design System
>
> **PART 2** will cover: Social & Leagues, Education & Learning, Notifications, Onboarding, Portfolio Analytics, Research & Screeners, Settings, Scenarios, Achievements, and Platform-Specific (iOS/Android/Web).


---
---

# PART 2 — EXPANDED FEATURE SPECIFICATION

The following sections expand Kind-Vest from a functional simulator into a full social-competitive, gamified, AI-powered investment learning platform. Every feature below is scoped as a Jira ticket: specific, actionable, and implementable.

---

## 5. SOCIAL & COMPETITIVE SYSTEM

### 5.1 User Profiles
- [ ] 5.1.1 Username selection (3-20 chars, alphanumeric + underscores, unique, profanity filter)
- [ ] 5.1.2 Display name (separate from username, supports Unicode, max 50 chars)
- [ ] 5.1.3 Avatar upload (crop/resize tool, max 2MB, JPEG/PNG/WebP)
- [ ] 5.1.4 Default avatar library (30+ owl-themed pixel-art avatars)
- [ ] 5.1.5 Avatar frame — unlockable decorative border tied to rank/achievement
- [ ] 5.1.6 Bio text field (280 char max, supports emoji, link auto-detection)
- [ ] 5.1.7 Profile banner image (1500x500, upload or choose from presets)
- [ ] 5.1.8 Investing style tag (value, growth, momentum, swing, day trader, passive — select up to 3)
- [ ] 5.1.9 Favorite asset class badge (stocks, crypto, ETFs, bonds — auto-calculated or manual)
- [ ] 5.1.10 Join date display
- [ ] 5.1.11 Country/region flag (optional, 200+ countries)
- [ ] 5.1.12 Current level and XP bar on profile card
- [ ] 5.1.13 Current league badge display (Bronze-Diamond icon)
- [ ] 5.1.14 Current season rank display
- [ ] 5.1.15 Achievement showcase (pin up to 6 achievements to profile)
- [ ] 5.1.16 Badge showcase (pin up to 3 badges)
- [ ] 5.1.17 Total trades counter
- [ ] 5.1.18 Total scenarios completed counter
- [ ] 5.1.19 Best scenario grade display
- [ ] 5.1.20 Win rate percentage
- [ ] 5.1.21 Portfolio performance chart (public/private toggle)
- [ ] 5.1.22 Current streak display (flame icon + number)
- [ ] 5.1.23 Follower count
- [ ] 5.1.24 Following count
- [ ] 5.1.25 Profile view counter (visible only to profile owner)
- [ ] 5.1.26 "Online now" status indicator (green dot)
- [ ] 5.1.27 Last active timestamp ("Active 2h ago")
- [ ] 5.1.28 Profile completeness progress bar (incentivize filling all fields)
- [ ] 5.1.29 Profile share button (generates link, QR code)
- [ ] 5.1.30 Profile card preview (how others see you)

### 5.2 Profile Privacy Settings
- [ ] 5.2.1 Portfolio visibility toggle (public / friends-only / private)
- [ ] 5.2.2 Trade history visibility toggle
- [ ] 5.2.3 P&L visibility toggle (show/hide actual dollar amounts)
- [ ] 5.2.4 Online status visibility toggle
- [ ] 5.2.5 Profile discoverability toggle (appear in search / don't)
- [ ] 5.2.6 Allow copy trading toggle (let others mirror your trades)
- [ ] 5.2.7 Show country toggle
- [ ] 5.2.8 Show achievements toggle
- [ ] 5.2.9 Block profile from non-followers toggle
- [ ] 5.2.10 Activity feed opt-in/opt-out per activity type (trades, achievements, comments)

### 5.3 Follow System
- [ ] 5.3.1 Follow button on profiles (instant, no approval needed)
- [ ] 5.3.2 Unfollow with confirmation dialog
- [ ] 5.3.3 Followers list page (paginated, 50 per page)
- [ ] 5.3.4 Following list page (paginated, 50 per page)
- [ ] 5.3.5 Mutual follow indicator ("Follows you" badge)
- [ ] 5.3.6 Follow notification to target user
- [ ] 5.3.7 Suggested users to follow (based on similar investing style)
- [ ] 5.3.8 "People you may know" carousel (based on league, activity)
- [ ] 5.3.9 Follow limit (max 5,000 following to prevent spam)
- [ ] 5.3.10 Bulk follow management (search, sort, filter following list)
- [ ] 5.3.11 Top traders "featured follow" section (weekly rotation)

### 5.4 Social Feed
- [ ] 5.4.1 Unified activity feed (home tab) showing followed users' activity
- [ ] 5.4.2 Trade activity post (auto-generated: "bought 10 shares of AAPL at $185")
- [ ] 5.4.3 Achievement unlocked post (auto-generated with achievement card)
- [ ] 5.4.4 Scenario completed post (auto-generated with grade card)
- [ ] 5.4.5 Level up post (auto-generated with new level badge)
- [ ] 5.4.6 Manual text post (user-authored, 500 char max, supports $TICKER mentions)
- [ ] 5.4.7 $TICKER auto-link (clicking $AAPL navigates to stock page)
- [ ] 5.4.8 Trade idea post template (ticker, direction, thesis, target price, stop loss)
- [ ] 5.4.9 Image attachment on posts (one image, max 5MB)
- [ ] 5.4.10 Chart screenshot attachment (auto-captured from chart view)
- [ ] 5.4.11 Poll post type (2-4 options, 24h/48h/7d duration, results after vote)
- [ ] 5.4.12 Like button on posts (heart icon, count display)
- [ ] 5.4.13 Comment on posts (threaded, 280 char limit, supports $TICKER)
- [ ] 5.4.14 Reply to comments (one level of nesting)
- [ ] 5.4.15 Like on comments
- [ ] 5.4.16 Share post (repost to own feed with optional commentary)
- [ ] 5.4.17 Bookmark post (save for later, bookmarks list in profile)
- [ ] 5.4.18 Pin post (pin one post to top of own profile)
- [ ] 5.4.19 Delete own post (with confirmation, removes from all feeds)
- [ ] 5.4.20 Edit own post (within 5 minutes of posting, shows "edited" tag)
- [ ] 5.4.21 Feed sorting (latest, trending, top today)
- [ ] 5.4.22 Feed filter (all, trades only, ideas only, achievements only)
- [ ] 5.4.23 Infinite scroll with lazy loading (20 posts per batch)
- [ ] 5.4.24 "New posts available" banner (click to load without losing scroll position)
- [ ] 5.4.25 Post timestamp (relative: "2h ago", absolute on hover)
- [ ] 5.4.26 Post engagement metrics (views, likes, comments, shares)
- [ ] 5.4.27 Trending hashtags sidebar (auto-extracted from posts)
- [ ] 5.4.28 @mention users in posts and comments (autocomplete dropdown)
- [ ] 5.4.29 @mention notification to mentioned user
- [ ] 5.4.30 Report post button (spam, misinformation, harassment — dropdown)

### 5.5 Leagues
- [ ] 5.5.1 Five league tiers: Bronze, Silver, Gold, Platinum, Diamond
- [ ] 5.5.2 League icon design (distinct color and symbol per tier)
- [ ] 5.5.3 League assignment based on weekly performance score
- [ ] 5.5.4 Weekly league period (Monday 00:00 UTC to Sunday 23:59 UTC)
- [ ] 5.5.5 League size: 30 users per league instance
- [ ] 5.5.6 League leaderboard showing all 30 members ranked by weekly XP
- [ ] 5.5.7 Promotion zone: top 5 in league advance to next tier
- [ ] 5.5.8 Demotion zone: bottom 5 in league drop to previous tier
- [ ] 5.5.9 Safe zone: middle 20 stay in current tier
- [ ] 5.5.10 Promotion animation (confetti + tier-up fanfare)
- [ ] 5.5.11 Demotion warning at 48h remaining if in danger zone
- [ ] 5.5.12 League-specific XP multiplier (Bronze 1x, Silver 1.1x, Gold 1.2x, Platinum 1.3x, Diamond 1.5x)
- [ ] 5.5.13 League-specific avatar frame color
- [ ] 5.5.14 League-specific chat room (only members of that tier)
- [ ] 5.5.15 Diamond league top 3 get exclusive monthly badge
- [ ] 5.5.16 League history tab (see past week placements)
- [ ] 5.5.17 League opt-out option (stops competitive placement but loses multiplier)
- [ ] 5.5.18 League matchmaking (group users with similar activity levels)
- [ ] 5.5.19 Late-joiner handling (pro-rated scoring for users who start mid-week)
- [ ] 5.5.20 League reset at season end (everyone drops 1 tier)

### 5.6 Head-to-Head Duels
- [ ] 5.6.1 Challenge button on any user profile
- [ ] 5.6.2 Challenge request notification (accept/decline, 24h expiry)
- [ ] 5.6.3 Random matchmaking queue ("Find Opponent" button)
- [ ] 5.6.4 Duel format selection: same scenario, same starting cash, same time limit
- [ ] 5.6.5 Scenario pool for duels (curated balanced scenarios, 3 difficulty tiers)
- [ ] 5.6.6 Duel duration options: 5 min blitz, 15 min standard, 30 min extended
- [ ] 5.6.7 Simultaneous play (both players trade same scenario independently)
- [ ] 5.6.8 Live opponent progress bar (portfolio value indicator, no trade details)
- [ ] 5.6.9 Duel scoring: final portfolio value comparison
- [ ] 5.6.10 Duel result screen: side-by-side performance comparison
- [ ] 5.6.11 Duel result: winner gets 2x XP, loser gets 1x XP (no punishment)
- [ ] 5.6.12 Duel win/loss record on profile
- [ ] 5.6.13 Duel Elo rating (hidden, used for matchmaking fairness)
- [ ] 5.6.14 Duel rematch button
- [ ] 5.6.15 Duel history page (all past duels with results)
- [ ] 5.6.16 Duel streak counter (consecutive wins)
- [ ] 5.6.17 Anti-abuse: max 10 duels per day per user
- [ ] 5.6.18 Duel spectator mode (watch live with 30s delay)

### 5.7 Seasons
- [ ] 5.7.1 Season duration: 3 calendar months (Q1, Q2, Q3, Q4)
- [ ] 5.7.2 Season theme (e.g., "Bull Run", "Bear Survival", "Crypto Winter")
- [ ] 5.7.3 Season splash screen with countdown timer before launch
- [ ] 5.7.4 Season pass (free track + premium track)
- [ ] 5.7.5 Season XP accumulation (separate from lifetime XP)
- [ ] 5.7.6 Season level (1-50, resets each season)
- [ ] 5.7.7 Free track rewards at each level (avatars, frames, XP boosts)
- [ ] 5.7.8 Premium track rewards (exclusive owl skins, badges, profile effects)
- [ ] 5.7.9 Season leaderboard (global, country, league)
- [ ] 5.7.10 End-of-season summary report (personal stats, highlights, ranking)
- [ ] 5.7.11 Season rewards claim screen (animated reveal per tier)
- [ ] 5.7.12 Season exclusive achievements (only earnable during that season)
- [ ] 5.7.13 Season badge on profile (permanent, shows participation)
- [ ] 5.7.14 Season-specific scenarios unlocked only during that season
- [ ] 5.7.15 Mid-season event (special 1-week challenge with bonus rewards)

### 5.8 Tournaments
- [ ] 5.8.1 Weekly mini-tournament (auto-entry for active users)
- [ ] 5.8.2 Monthly major tournament (registration required)
- [ ] 5.8.3 Tournament bracket visualization (single elimination tree)
- [ ] 5.8.4 Tournament bracket: 8, 16, 32, or 64 players
- [ ] 5.8.5 Tournament rounds (each round = one scenario duel)
- [ ] 5.8.6 Round timer (48h to complete each round match)
- [ ] 5.8.7 Auto-advance on opponent no-show after timer expires
- [ ] 5.8.8 Tournament lobby (see all participants, bracket, schedule)
- [ ] 5.8.9 Tournament live bracket updates (real-time as matches complete)
- [ ] 5.8.10 Tournament prizes: 1st = exclusive avatar + 5000 XP, 2nd = 3000 XP, 3rd = 1500 XP
- [ ] 5.8.11 Tournament history page (past tournaments, placements)
- [ ] 5.8.12 Tournament spectator mode (watch any active match)
- [ ] 5.8.13 Tournament MVP award (best individual trade in tournament)
- [ ] 5.8.14 Invitational tournaments (host creates, invites specific users)
- [ ] 5.8.15 Tournament entry fee option (XP buy-in, winner-takes-pool)

### 5.9 Team Competitions
- [ ] 5.9.1 Team creation (name, logo, description, max 10 members)
- [ ] 5.9.2 Team join request flow (request then captain approves)
- [ ] 5.9.3 Team roles: Captain, Co-captain, Member
- [ ] 5.9.4 Captain can kick members, promote co-captains, disband team
- [ ] 5.9.5 Team roster page (members, roles, individual stats)
- [ ] 5.9.6 Team combined score (average of top 5 members' weekly performance)
- [ ] 5.9.7 Team leaderboard (ranked by combined score)
- [ ] 5.9.8 Team vs team challenge (aggregate performance over shared scenario)
- [ ] 5.9.9 Team chat (in-app messaging for team members only)
- [ ] 5.9.10 Team achievements (unlock as a group)
- [ ] 5.9.11 Team season score (accumulates across the season)
- [ ] 5.9.12 Team badge on member profiles
- [ ] 5.9.13 Team recruitment board (post looking-for-team / looking-for-members)
- [ ] 5.9.14 Max 1 team per user
- [ ] 5.9.15 Team disband cooldown (7 days before captain can create new team)

### 5.10 Copy Trading
- [ ] 5.10.1 "Copy Trader" toggle on profiles (opt-in to allow copying)
- [ ] 5.10.2 Copy button on eligible profiles
- [ ] 5.10.3 Copy allocation setting (% of portfolio to allocate to copied trades)
- [ ] 5.10.4 Auto-mirror: when copied trader buys/sells, follower executes same trade proportionally
- [ ] 5.10.5 Copy trade notification ("You bought 5 shares of AAPL via copy of @TraderJoe")
- [ ] 5.10.6 Copy P&L tracking (separate view for copied vs self-directed trades)
- [ ] 5.10.7 Copy leaderboard (most-copied traders)
- [ ] 5.10.8 Copy trader stats card (win rate, avg return, risk score, trade frequency)
- [ ] 5.10.9 Stop copying button (close all copied positions or keep them)
- [ ] 5.10.10 Max 5 traders to copy simultaneously
- [ ] 5.10.11 Copy delay (1 minute delay before executing copied trade)
- [ ] 5.10.12 Copy trade history log (all auto-executed trades with source attribution)
- [ ] 5.10.13 Copy performance comparison (your returns vs if you only copied)

### 5.11 Chat & Messaging
- [ ] 5.11.1 Direct messages between users (text, 1000 char limit)
- [ ] 5.11.2 DM request system for non-followers (accept/decline)
- [ ] 5.11.3 DM read receipts (optional, toggleable)
- [ ] 5.11.4 DM typing indicator
- [ ] 5.11.5 Group chat creation (2-20 members, named)
- [ ] 5.11.6 Group chat admin controls (add/remove members, rename)
- [ ] 5.11.7 Stock-specific chat rooms (auto-created for top 100 symbols)
- [ ] 5.11.8 League chat room (auto-created per league instance)
- [ ] 5.11.9 Chat message reactions (6 emoji options: fire, rocket, chart up, chart down, thinking, laugh)
- [ ] 5.11.10 Share stock link in chat (renders inline preview card)
- [ ] 5.11.11 Share portfolio snapshot in chat
- [ ] 5.11.12 Chat message search
- [ ] 5.11.13 Chat notification badge (unread count)
- [ ] 5.11.14 Mute conversation (no notifications, still accessible)
- [ ] 5.11.15 Chat profanity filter (auto-censor with option to disable in settings)

### 5.12 Sentiment Voting
- [ ] 5.12.1 Bull/Bear vote button on every stock page
- [ ] 5.12.2 One vote per user per stock per day
- [ ] 5.12.3 Aggregate sentiment bar (green-red gradient, % bullish / % bearish)
- [ ] 5.12.4 Total vote count display
- [ ] 5.12.5 Sentiment trend chart (7-day rolling average of bull/bear ratio)
- [ ] 5.12.6 User's own vote indicator (highlighted state)
- [ ] 5.12.7 Change vote option (switch bull to bear or vice versa, once per day)
- [ ] 5.12.8 Sentiment accuracy score (did the crowd predict the move? displayed next week)
- [ ] 5.12.9 "Hot Stocks" page (most-voted stocks this week)
- [ ] 5.12.10 Sentiment notification (when stock you voted on moves 5%+)

### 5.13 Community Challenges
- [ ] 5.13.1 Daily challenge (new every 24h, identical for all users)
- [ ] 5.13.2 Daily challenge types: "Trade 3 stocks", "End the day green", "Buy a dividend stock"
- [ ] 5.13.3 Daily challenge reward: 50-200 XP based on difficulty
- [ ] 5.13.4 Daily challenge streak bonus (7-day streak = 2x XP reward)
- [ ] 5.13.5 Weekly challenge (new every Monday, higher difficulty)
- [ ] 5.13.6 Weekly challenge types: "Outperform S&P 500", "Trade only tech stocks", "Maximum Sharpe ratio"
- [ ] 5.13.7 Weekly challenge reward: 500-1000 XP + exclusive badge
- [ ] 5.13.8 Themed event challenges (Black Friday crash sim, Earnings season, Fed day)
- [ ] 5.13.9 Community goal (collective target: "100,000 total trades this week")
- [ ] 5.13.10 Community goal progress bar (live counter)
- [ ] 5.13.11 Community goal reward (everyone gets reward if target met)
- [ ] 5.13.12 Challenge leaderboard (ranked by performance within challenge)
- [ ] 5.13.13 Challenge history (past challenges with user's results)
- [ ] 5.13.14 Challenge reminder notification (12h before daily reset)

### 5.14 Referral System
- [ ] 5.14.1 Unique referral link per user (kindvest.app/ref/username)
- [ ] 5.14.2 Referral link copy button with tooltip confirmation
- [ ] 5.14.3 Referral QR code (downloadable PNG)
- [ ] 5.14.4 Referral reward: 500 XP for referrer per successful referral
- [ ] 5.14.5 Referral reward: 200 XP bonus for referee on signup
- [ ] 5.14.6 Successful referral = referee completes first scenario (not just signup)
- [ ] 5.14.7 Referral tracking dashboard (total referrals, pending, completed, XP earned)
- [ ] 5.14.8 Referral milestones (5 referrals = badge, 10 = exclusive avatar, 25 = legendary frame)
- [ ] 5.14.9 Referral leaderboard (top referrers this month)
- [ ] 5.14.10 Social share buttons (Twitter, Reddit, Discord, WhatsApp, copy link)
- [ ] 5.14.11 Anti-abuse: referral must come from unique device/IP, max 50 referrals per month

### 5.15 Moderation Tools
- [ ] 5.15.1 Block user (hides all their content, prevents DMs, mutual invisibility)
- [ ] 5.15.2 Unblock user (from settings, blocked users list)
- [ ] 5.15.3 Mute user (hides from feed, they don't know)
- [ ] 5.15.4 Report user (reason categories: spam, harassment, impersonation, other)
- [ ] 5.15.5 Report post (reason categories: spam, misinformation, hate speech, scam)
- [ ] 5.15.6 Report confirmation ("Thanks for reporting, we'll review this")
- [ ] 5.15.7 Auto-moderation: profanity filter on all user-generated text
- [ ] 5.15.8 Auto-moderation: spam detection (repeated identical posts)
- [ ] 5.15.9 Auto-moderation: rate limit on posting (max 20 posts/day)
- [ ] 5.15.10 Blocked users list in settings (with unblock option)
- [ ] 5.15.11 Muted users list in settings (with unmute option)
- [ ] 5.15.12 Content moderation queue (admin panel for reviewing reports)

### 5.16 Portfolio Sharing
- [ ] 5.16.1 Portfolio card generator (summary image: total value, top holdings, return %)
- [ ] 5.16.2 Portfolio card themes (light, dark, cyberpunk, minimal)
- [ ] 5.16.3 Portfolio card download as PNG (1080x1080 for Instagram)
- [ ] 5.16.4 Portfolio card download as story format (1080x1920)
- [ ] 5.16.5 OG image generation (portfolio card used as link preview)
- [ ] 5.16.6 Portfolio share link (kindvest.app/portfolio/username — public if enabled)
- [ ] 5.16.7 QR code for portfolio (scannable, leads to share link)
- [ ] 5.16.8 Watermark with Kind-Vest branding on shared cards
- [ ] 5.16.9 Achievement card generator (achievement name, date, rarity)
- [ ] 5.16.10 Scenario result card generator (grade, score, scenario name)

### 5.17 Social Notifications
- [ ] 5.17.1 New follower notification
- [ ] 5.17.2 Post liked notification
- [ ] 5.17.3 Post commented notification
- [ ] 5.17.4 Post shared notification
- [ ] 5.17.5 @mentioned in post/comment notification
- [ ] 5.17.6 Duel challenge received notification
- [ ] 5.17.7 Duel result notification
- [ ] 5.17.8 Team invite notification
- [ ] 5.17.9 Copy trade executed notification
- [ ] 5.17.10 League promotion/demotion notification
- [ ] 5.17.11 Tournament match ready notification
- [ ] 5.17.12 DM received notification
- [ ] 5.17.13 Community challenge completed notification
- [ ] 5.17.14 Notification grouping (e.g., "5 people liked your post")
- [ ] 5.17.15 Notification center (bell icon, unread count badge, paginated list)
- [ ] 5.17.16 Mark all notifications as read
- [ ] 5.17.17 Notification click navigates to relevant content
- [ ] 5.17.18 Notification preferences per type (on/off toggle for each category)

---

## 6. GAMIFICATION

### 6.1 XP System
- [ ] 6.1.1 XP earned: Complete a trade — 25 XP
- [ ] 6.1.2 XP earned: Close a profitable trade — 50 XP
- [ ] 6.1.3 XP earned: Complete a scenario — 100-500 XP (scaled by grade)
- [ ] 6.1.4 XP earned: Win a duel — 200 XP
- [ ] 6.1.5 XP earned: Lose a duel (participation) — 75 XP
- [ ] 6.1.6 XP earned: Daily login — 25 XP
- [ ] 6.1.7 XP earned: Complete daily challenge — 50-200 XP
- [ ] 6.1.8 XP earned: Complete weekly challenge — 500-1000 XP
- [ ] 6.1.9 XP earned: Complete a lesson — 30 XP
- [ ] 6.1.10 XP earned: Pass a quiz — 50 XP (first attempt), 25 XP (retry)
- [ ] 6.1.11 XP earned: Unlock an achievement — 50-500 XP (by rarity)
- [ ] 6.1.12 XP earned: Refer a friend — 500 XP
- [ ] 6.1.13 XP earned: Comment on a post — 5 XP
- [ ] 6.1.14 XP earned: Create a post — 10 XP
- [ ] 6.1.15 XP earned: Vote on stock sentiment — 5 XP
- [ ] 6.1.16 XP earned: Add stock to watchlist — 5 XP (first time per stock)
- [ ] 6.1.17 XP earned: Use a technical indicator for first time — 15 XP
- [ ] 6.1.18 XP earned: Complete profile (100% filled) — 100 XP
- [ ] 6.1.19 XP earned: First trade ever — 100 XP (one-time bonus)
- [ ] 6.1.20 XP earned: 7-day login streak — 100 XP bonus
- [ ] 6.1.21 XP earned: 30-day login streak — 500 XP bonus
- [ ] 6.1.22 XP earned: Win tournament match — 300 XP
- [ ] 6.1.23 XP earned: Win tournament (1st place) — 2000 XP
- [ ] 6.1.24 XP animation on earn (floating "+50 XP" text, particle effect)
- [ ] 6.1.25 XP daily cap: 5000 XP per day (prevents grinding exploits)
- [ ] 6.1.26 XP multiplier from league tier (see 5.5.12)
- [ ] 6.1.27 XP history log (see every XP transaction with source and timestamp)
- [ ] 6.1.28 XP breakdown chart (pie chart: trading, learning, social, challenges)

### 6.2 Levels
- [ ] 6.2.1 Level 1 "Egg" — 0 XP (starting level)
- [ ] 6.2.2 Level 2 "Hatchling" — 100 XP — Unlocks: social feed access
- [ ] 6.2.3 Level 3 "Owlet" — 300 XP — Unlocks: post creation
- [ ] 6.2.4 Level 4 "Fledgling" — 600 XP — Unlocks: watchlist (up to 10 symbols)
- [ ] 6.2.5 Level 5 "Scout" — 1,000 XP — Unlocks: basic chart indicators (SMA, EMA)
- [ ] 6.2.6 Level 6 "Apprentice" — 1,500 XP — Unlocks: limit orders
- [ ] 6.2.7 Level 7 "Student" — 2,200 XP — Unlocks: direct messages
- [ ] 6.2.8 Level 8 "Analyst" — 3,000 XP — Unlocks: advanced indicators (MACD, RSI, Bollinger)
- [ ] 6.2.9 Level 9 "Trader" — 4,000 XP — Unlocks: stop orders, drawing tools
- [ ] 6.2.10 Level 10 "Strategist" — 5,200 XP — Unlocks: custom screener, unlimited watchlist
- [ ] 6.2.11 Level 11 "Specialist" — 6,500 XP — Unlocks: copy trading (follow others)
- [ ] 6.2.12 Level 12 "Expert" — 8,000 XP — Unlocks: team creation
- [ ] 6.2.13 Level 13 "Veteran" — 10,000 XP — Unlocks: Ichimoku cloud, Fibonacci tools
- [ ] 6.2.14 Level 14 "Master" — 12,500 XP — Unlocks: tournament hosting
- [ ] 6.2.15 Level 15 "Guru" — 15,000 XP — Unlocks: AI portfolio advisor
- [ ] 6.2.16 Level 16 "Sage" — 18,000 XP — Unlocks: custom scenario builder
- [ ] 6.2.17 Level 17 "Oracle" — 22,000 XP — Unlocks: Monte Carlo simulator
- [ ] 6.2.18 Level 18 "Legend" — 27,000 XP — Unlocks: options chain viewer
- [ ] 6.2.19 Level 19 "Titan" — 33,000 XP — Unlocks: allow copy trading (be copied)
- [ ] 6.2.20 Level 20 "Ascended" — 40,000 XP — Unlocks: prestige system, all features
- [ ] 6.2.21 Level-up animation (owl evolves, confetti burst, level badge reveal)
- [ ] 6.2.22 Level-up sound effect (unique per milestone: 5, 10, 15, 20)
- [ ] 6.2.23 Level badge on profile (dynamically changes with level)
- [ ] 6.2.24 Level progress bar in sidebar/header (current XP / next level XP)

### 6.3 Achievements (105 achievements)
#### Trading Achievements
- [ ] 6.3.1 "First Blood" — Execute your first trade
- [ ] 6.3.2 "Penny Pincher" — Buy a stock under $5
- [ ] 6.3.3 "Big Spender" — Buy a stock over $500
- [ ] 6.3.4 "Diversified" — Hold 5 different assets simultaneously
- [ ] 6.3.5 "Well Rounded" — Hold stocks, ETFs, and crypto simultaneously
- [ ] 6.3.6 "Diamond Hands" — Hold a single position for 30+ simulated days
- [ ] 6.3.7 "Paper Hands" — Sell within 1 hour of buying
- [ ] 6.3.8 "Profit Machine" — Close 10 profitable trades in a row
- [ ] 6.3.9 "Risk Manager" — Set a stop loss on 5 trades
- [ ] 6.3.10 "Day Trader" — Execute 10 trades in a single day
- [ ] 6.3.11 "Swing Trader" — Hold a position for exactly 5-10 days, sell for profit
- [ ] 6.3.12 "Value Hunter" — Buy a stock with P/E under 15 that rises 10%+
- [ ] 6.3.13 "Dividend Collector" — Hold 3 dividend-paying stocks
- [ ] 6.3.14 "Short Squeeze" — Short a stock and close at a loss (educational)
- [ ] 6.3.15 "Limit Master" — Fill 10 limit orders
- [ ] 6.3.16 "Trailing Pro" — Set and successfully trigger a trailing stop
- [ ] 6.3.17 "Century Club" — Execute 100 total trades
- [ ] 6.3.18 "Thousand Trades" — Execute 1,000 total trades
- [ ] 6.3.19 "All-In" — Invest 95%+ of cash in a single trade
- [ ] 6.3.20 "Cautious Owl" — Never invest more than 20% in a single stock

#### Portfolio Achievements
- [ ] 6.3.21 "Green Day" — End a trading day with positive P&L
- [ ] 6.3.22 "Green Week" — End 5 consecutive days green
- [ ] 6.3.23 "Green Month" — End 20 consecutive trading days green
- [ ] 6.3.24 "Doubler" — Double your starting capital in a scenario
- [ ] 6.3.25 "10x Bagger" — 10x return on a single position
- [ ] 6.3.26 "Millionaire" — Reach $1,000,000 portfolio value
- [ ] 6.3.27 "Recovery King" — Recover from a 20% drawdown to positive P&L
- [ ] 6.3.28 "Steady Eddie" — Maintain a Sharpe ratio above 1.5 for a full scenario
- [ ] 6.3.29 "Low Volatility" — Keep portfolio beta under 0.8 for an entire scenario
- [ ] 6.3.30 "Max Diversification" — Hold 20+ different assets

#### Scenario Achievements
- [ ] 6.3.31 "Scenario Rookie" — Complete first scenario
- [ ] 6.3.32 "Scenario Veteran" — Complete 10 scenarios
- [ ] 6.3.33 "Scenario Master" — Complete all available scenarios
- [ ] 6.3.34 "Perfect Score" — Score S rank on any scenario
- [ ] 6.3.35 "All S Ranks" — S rank on every scenario
- [ ] 6.3.36 "Crash Survivor" — Complete a crash scenario with positive return
- [ ] 6.3.37 "Bear Tamer" — Profit during a bear market scenario
- [ ] 6.3.38 "Bubble Rider" — Profit during a bubble scenario by selling before crash
- [ ] 6.3.39 "Speed Runner" — Complete a scenario in under 5 minutes
- [ ] 6.3.40 "Perfectionist" — Replay a scenario and improve your grade

#### Social Achievements
- [ ] 6.3.41 "First Follow" — Follow another user
- [ ] 6.3.42 "Popular" — Reach 10 followers
- [ ] 6.3.43 "Influencer" — Reach 100 followers
- [ ] 6.3.44 "Celebrity" — Reach 1,000 followers
- [ ] 6.3.45 "Social Butterfly" — Post 50 times
- [ ] 6.3.46 "Helpful" — Receive 100 likes across all posts
- [ ] 6.3.47 "Mentor" — Be copied by 5 different users
- [ ] 6.3.48 "Team Player" — Join a team
- [ ] 6.3.49 "Team Captain" — Create a team
- [ ] 6.3.50 "Recruiter" — Refer 5 friends who complete onboarding

#### Competitive Achievements
- [ ] 6.3.51 "Duel Victor" — Win first duel
- [ ] 6.3.52 "Winning Streak" — Win 5 duels in a row
- [ ] 6.3.53 "Undefeated" — Win 10 duels in a row
- [ ] 6.3.54 "Silver League" — Reach Silver league
- [ ] 6.3.55 "Gold League" — Reach Gold league
- [ ] 6.3.56 "Platinum League" — Reach Platinum league
- [ ] 6.3.57 "Diamond League" — Reach Diamond league
- [ ] 6.3.58 "Champion" — Finish first in any league week
- [ ] 6.3.59 "Tournament Winner" — Win a tournament
- [ ] 6.3.60 "Tournament Regular" — Participate in 10 tournaments

#### Learning Achievements
- [ ] 6.3.61 "Curious Owl" — Complete first lesson
- [ ] 6.3.62 "Bookworm" — Complete 10 lessons
- [ ] 6.3.63 "Scholar" — Complete 50 lessons
- [ ] 6.3.64 "Encyclopedia" — Complete all available lessons
- [ ] 6.3.65 "Quiz Ace" — Score 100% on 5 quizzes
- [ ] 6.3.66 "Ask the Oracle" — Use AI chat for the first time
- [ ] 6.3.67 "Charting Pro" — Use all 5 main chart types
- [ ] 6.3.68 "Indicator Collector" — Use 10 different technical indicators
- [ ] 6.3.69 "Fundamentals Fan" — View fundamentals page for 20 different stocks
- [ ] 6.3.70 "Glossary Guru" — Look up 50 terms in the glossary

#### Streak & Dedication Achievements
- [ ] 6.3.71 "On Fire" — 3-day login streak
- [ ] 6.3.72 "Committed" — 7-day login streak
- [ ] 6.3.73 "Dedicated" — 30-day login streak
- [ ] 6.3.74 "Iron Will" — 100-day login streak
- [ ] 6.3.75 "Year of the Owl" — 365-day login streak
- [ ] 6.3.76 "Daily Grinder" — Complete daily challenges 7 days in a row
- [ ] 6.3.77 "Weekly Warrior" — Complete 4 weekly challenges in a row
- [ ] 6.3.78 "Night Owl" — Trade after 10 PM local time
- [ ] 6.3.79 "Early Bird" — Trade before 7 AM local time
- [ ] 6.3.80 "Weekend Warrior" — Log in on both Saturday and Sunday

#### Hidden/Secret Achievements
- [ ] 6.3.81 "Moon Shot" — A single trade returns 100%+
- [ ] 6.3.82 "Flash Crash" — Lose 50% of portfolio value in one day (educational about risk)
- [ ] 6.3.83 "Buy the Dip" — Buy a stock within 1 day of its 52-week low
- [ ] 6.3.84 "Sell the Top" — Sell within 1 day of a stock's 52-week high
- [ ] 6.3.85 "Round Trip" — Buy and sell the same stock at the exact same price
- [ ] 6.3.86 "Lucky Number" — Portfolio value hits exactly $77,777
- [ ] 6.3.87 "Full House" — Hold exactly 5 positions, all profitable
- [ ] 6.3.88 "Easter Egg" — Click the owl mascot 10 times rapidly
- [ ] 6.3.89 "Contrarian" — Vote bearish on stock with 90%+ bullish sentiment, and be right
- [ ] 6.3.90 "Patience" — Place a limit order that fills 7+ days later

#### Meta / Collection Achievements
- [ ] 6.3.91 "Achievement Hunter" — Unlock 25 achievements
- [ ] 6.3.92 "Completionist" — Unlock 50 achievements
- [ ] 6.3.93 "Obsessed" — Unlock 100 achievements
- [ ] 6.3.94 "Trading Collection" — Unlock all trading achievements
- [ ] 6.3.95 "Portfolio Collection" — Unlock all portfolio achievements
- [ ] 6.3.96 "Scenario Collection" — Unlock all scenario achievements
- [ ] 6.3.97 "Social Collection" — Unlock all social achievements
- [ ] 6.3.98 "Learning Collection" — Unlock all learning achievements
- [ ] 6.3.99 Achievement display case in profile (grid with locked/unlocked states)
- [ ] 6.3.100 Achievement rarity display (% of users who unlocked)
- [ ] 6.3.101 Achievement unlock timestamp
- [ ] 6.3.102 Achievement notification toast with animation and sound
- [ ] 6.3.103 Achievement sharing card (image generator with achievement art)
- [ ] 6.3.104 Achievement points (separate from XP — each has point value by rarity)
- [ ] 6.3.105 Achievement categories tab (filter: trading, social, learning, etc.)

### 6.4 Daily Challenges (33 templates)
- [ ] 6.4.1 Template: "Execute N trades today" (N = 1, 3, 5, 10)
- [ ] 6.4.2 Template: "Buy a stock in the [sector] sector" (11 sectors rotated)
- [ ] 6.4.3 Template: "End the day with positive P&L"
- [ ] 6.4.4 Template: "Use a [specific indicator] on a chart"
- [ ] 6.4.5 Template: "Add N stocks to your watchlist" (N = 1, 3, 5)
- [ ] 6.4.6 Template: "Read the fundamentals of N different stocks"
- [ ] 6.4.7 Template: "Complete a lesson in [topic]"
- [ ] 6.4.8 Template: "Place a limit order"
- [ ] 6.4.9 Template: "Buy an ETF"
- [ ] 6.4.10 Template: "Buy a cryptocurrency"
- [ ] 6.4.11 Template: "Set a stop loss on a trade"
- [ ] 6.4.12 Template: "Diversify — hold at least N asset classes" (N = 2, 3)
- [ ] 6.4.13 Template: "Close a profitable trade"
- [ ] 6.4.14 Template: "Vote bull or bear on 3 stocks"
- [ ] 6.4.15 Template: "Post a trade idea in the feed"
- [ ] 6.4.16 Template: "Comment on another user's post"
- [ ] 6.4.17 Template: "Complete a scenario"
- [ ] 6.4.18 Template: "Earn at least N XP today" (N = 100, 200, 500)
- [ ] 6.4.19 Template: "Use a drawing tool on a chart"
- [ ] 6.4.20 Template: "Check the market overview page"
- [ ] 6.4.21 Template: "Compare two stocks using chart overlay"
- [ ] 6.4.22 Template: "Buy a stock with a P/E ratio under 20"
- [ ] 6.4.23 Template: "Buy a dividend-paying stock"
- [ ] 6.4.24 Template: "Look up 3 terms in the glossary"
- [ ] 6.4.25 Template: "Win a duel"
- [ ] 6.4.26 Template: "Buy the day's biggest loser (contrarian challenge)"
- [ ] 6.4.27 Template: "Sell your worst-performing position"
- [ ] 6.4.28 Template: "Use the AI chat to ask a question"
- [ ] 6.4.29 Template: "Achieve a portfolio Sharpe ratio above 1.0"
- [ ] 6.4.30 Template: "Hold fewer than 3 positions (concentration challenge)"
- [ ] 6.4.31 Daily challenge rotation logic (no repeat within 7 days)
- [ ] 6.4.32 Daily challenge difficulty auto-scaling (harder as user levels up)
- [ ] 6.4.33 Daily challenge timer display (hours remaining until reset)

### 6.5 Streaks
- [ ] 6.5.1 Login streak — increment by logging in each calendar day
- [ ] 6.5.2 Login streak counter display (flame icon + number in header)
- [ ] 6.5.3 Login streak freeze (1 free freeze per 7 days, skip 1 day without breaking streak)
- [ ] 6.5.4 Login streak freeze purchase (spend 500 XP for extra freeze)
- [ ] 6.5.5 Login streak milestones: 3, 7, 14, 30, 60, 100, 200, 365 (bonus XP at each)
- [ ] 6.5.6 Trading streak — increment by executing at least 1 trade per day
- [ ] 6.5.7 Trading streak display (separate counter)
- [ ] 6.5.8 Learning streak — increment by completing at least 1 lesson per day
- [ ] 6.5.9 Learning streak display
- [ ] 6.5.10 Streak broken notification ("Your 15-day streak ended! Start a new one today.")
- [ ] 6.5.11 Streak recovery window (log in within 1h of reset to preserve streak, once per month)
- [ ] 6.5.12 Streak leaderboard (longest current streaks)
- [ ] 6.5.13 Streak history chart (calendar heatmap showing active days)

### 6.6 Badges
- [ ] 6.6.1 Badge rarity tiers: Common (gray), Uncommon (green), Rare (blue), Epic (purple), Legendary (gold)
- [ ] 6.6.2 Badge visual design: pixel-art style, consistent with cyberpunk theme
- [ ] 6.6.3 Badge showcase slot on profile (3 slots, drag to reorder)
- [ ] 6.6.4 Badge tooltip (name, description, date earned, rarity)
- [ ] 6.6.5 Badge collection page (grid view, earned vs locked)
- [ ] 6.6.6 New badge notification toast with badge art
- [ ] 6.6.7 Badge earned from: achievements, leagues, tournaments, seasons, events, referrals
- [ ] 6.6.8 Limited-time event badges (only available during specific events)
- [ ] 6.6.9 Legacy badges (early adopter, beta tester — never available again)
- [ ] 6.6.10 Badge count display on profile

### 6.7 Owl Mascot Reactions
- [ ] 6.7.1 Owl celebrates on level up (dance animation)
- [ ] 6.7.2 Owl cheers on profitable trade (wing pump)
- [ ] 6.7.3 Owl cries on big loss (teardrop animation)
- [ ] 6.7.4 Owl sleeps on idle (zzz animation after 2 min no interaction)
- [ ] 6.7.5 Owl excited on achievement unlock (sparkle eyes)
- [ ] 6.7.6 Owl nervous during high-volatility scenario (shaking animation)
- [ ] 6.7.7 Owl proud on scenario S-rank (sunglasses + thumbs up)
- [ ] 6.7.8 Owl confused on first visit to complex feature (question mark animation)
- [ ] 6.7.9 Owl waving on daily login (greeting animation)
- [ ] 6.7.10 Owl teaching pose during lessons (professor hat)
- [ ] 6.7.11 Owl customization: unlock skins via achievements/seasons (pirate owl, space owl, ninja owl)
- [ ] 6.7.12 Owl click interaction (tapping owl triggers random reaction + fun fact tooltip)

### 6.8 Leaderboards
- [ ] 6.8.1 Global XP leaderboard (all time)
- [ ] 6.8.2 Weekly XP leaderboard
- [ ] 6.8.3 Monthly XP leaderboard
- [ ] 6.8.4 Portfolio return leaderboard (% return, current session)
- [ ] 6.8.5 Scenario high score leaderboard (per scenario)
- [ ] 6.8.6 Duel win rate leaderboard
- [ ] 6.8.7 Streak leaderboard (longest current)
- [ ] 6.8.8 Referral leaderboard (most referrals this month)
- [ ] 6.8.9 Achievement points leaderboard
- [ ] 6.8.10 Country filter on all leaderboards
- [ ] 6.8.11 Friends-only filter (show only people you follow)
- [ ] 6.8.12 "Your rank" highlight row (auto-scroll to your position)
- [ ] 6.8.13 Top 3 display (gold/silver/bronze podium icons)
- [ ] 6.8.14 Leaderboard pagination (100 per page, infinite scroll)
- [ ] 6.8.15 Leaderboard profile preview (hover/tap to see mini profile card)

### 6.9 Quests / Mission Chains
- [ ] 6.9.1 Quest: "First Steps" — Buy a stock, Set a stop loss, Close the trade, Review P&L (500 XP)
- [ ] 6.9.2 Quest: "Fundamentals Master" — Read fundamentals of 5 stocks, Compare 2, Buy the one with better metrics (750 XP)
- [ ] 6.9.3 Quest: "Technical Analyst" — Add SMA to chart, Add RSI, Identify overbought signal, Trade based on it (750 XP)
- [ ] 6.9.4 Quest: "Diversification Journey" — Buy stock, Buy ETF, Buy crypto, Buy bond ETF, Check allocation chart (1000 XP)
- [ ] 6.9.5 Quest: "Social Trader" — Follow 3 users, Like a post, Comment, Create a trade idea post (500 XP)
- [ ] 6.9.6 Quest: "Scenario Champion" — Complete 3 different scenarios with B or better (1500 XP)
- [ ] 6.9.7 Quest: "Risk Manager" — Set stop loss, Use position sizing calculator, Keep all positions under 20%, End green (1000 XP)
- [ ] 6.9.8 Quest: "Market Explorer" — Visit market overview, Check 3 sectors, Find top gainer, Trade it (500 XP)
- [ ] 6.9.9 Quest progress tracker (step N of M, progress bar per quest)
- [ ] 6.9.10 Quest reward claim button (animated reveal)
- [ ] 6.9.11 Quest list page (active quests, completed quests, available quests)
- [ ] 6.9.12 Quest prerequisite system (some quests unlock after completing others)

### 6.10 Season Pass Rewards
- [ ] 6.10.1 Free tier level 1: 100 XP
- [ ] 6.10.2 Free tier level 5: Common avatar "Season Owl"
- [ ] 6.10.3 Free tier level 10: 500 XP + common badge
- [ ] 6.10.4 Free tier level 15: Uncommon avatar frame
- [ ] 6.10.5 Free tier level 20: 1000 XP + uncommon badge
- [ ] 6.10.6 Free tier level 25: Rare avatar "Season Elite"
- [ ] 6.10.7 Free tier level 30: XP boost token (2x XP for 24h)
- [ ] 6.10.8 Free tier level 35: Rare badge
- [ ] 6.10.9 Free tier level 40: 2000 XP
- [ ] 6.10.10 Free tier level 50: Epic badge + season title
- [ ] 6.10.11 Premium tier level 1: Exclusive owl skin
- [ ] 6.10.12 Premium tier level 10: Animated avatar frame
- [ ] 6.10.13 Premium tier level 20: Exclusive profile banner
- [ ] 6.10.14 Premium tier level 30: Legendary owl skin
- [ ] 6.10.15 Premium tier level 40: Profile particle effect
- [ ] 6.10.16 Premium tier level 50: Legendary badge + animated profile card
- [ ] 6.10.17 Season pass progress page (visual track with free/premium lanes)
- [ ] 6.10.18 Season pass reward preview (see all rewards before purchase decision)

### 6.11 Rank System
- [ ] 6.11.1 Rank is separate from level — based on competitive Elo rating
- [ ] 6.11.2 Rank tiers: Unranked, Iron, Bronze, Silver, Gold, Platinum, Diamond, Master, Grandmaster
- [ ] 6.11.3 Rank icon per tier (distinct design from league icons)
- [ ] 6.11.4 Rank MMR (matchmaking rating) — hidden numerical value, Elo-based
- [ ] 6.11.5 Rank gains from duel wins (variable based on opponent rank)
- [ ] 6.11.6 Rank losses from duel losses (variable based on opponent rank)
- [ ] 6.11.7 Rank gain from tournament placement
- [ ] 6.11.8 Rank displayed on profile card
- [ ] 6.11.9 Rank leaderboard (top ranked users)
- [ ] 6.11.10 Rank season reset (soft reset — decay toward median each season)

### 6.12 Prestige System
- [ ] 6.12.1 Prestige available at Level 20 (max level)
- [ ] 6.12.2 Prestige resets level to 1 but keeps all unlocks
- [ ] 6.12.3 Prestige star counter on profile (1 star per prestige, displayed next to level)
- [ ] 6.12.4 Prestige rewards: exclusive avatar frame (per prestige level)
- [ ] 6.12.5 Prestige 1: Bronze star + "Reborn" badge
- [ ] 6.12.6 Prestige 2: Silver star + exclusive owl skin
- [ ] 6.12.7 Prestige 3: Gold star + animated name effect
- [ ] 6.12.8 Prestige 5: Platinum star + profile particle effect
- [ ] 6.12.9 Prestige 10: Diamond star + legendary title "The Eternal"
- [ ] 6.12.10 Prestige leaderboard (most prestiges)

### 6.13 Collection System
- [ ] 6.13.1 Collection category: "All Trading Achievements" — bonus 1000 XP on completion
- [ ] 6.13.2 Collection category: "All Scenario Achievements" — bonus 1000 XP + exclusive badge
- [ ] 6.13.3 Collection category: "All Social Achievements" — bonus 1000 XP + exclusive avatar
- [ ] 6.13.4 Collection category: "All Learning Achievements" — bonus 1000 XP + exclusive frame
- [ ] 6.13.5 Collection category: "All Hidden Achievements" — bonus 2000 XP + legendary badge
- [ ] 6.13.6 Collection progress display (N/M completed per category)
- [ ] 6.13.7 Collection reward claim screen (animated treasure chest opening)
- [ ] 6.13.8 Master collection: "All Collections Complete" — 5000 XP + animated profile border

### 6.14 Milestone Celebrations
- [ ] 6.14.1 Milestone: First trade — confetti + owl celebration + XP popup
- [ ] 6.14.2 Milestone: 100 trades — trophy animation + achievement unlock
- [ ] 6.14.3 Milestone: 500 trades — special badge + shareable card
- [ ] 6.14.4 Milestone: 1,000 trades — legendary badge + profile effect
- [ ] 6.14.5 Milestone: $100K portfolio — silver plaque animation
- [ ] 6.14.6 Milestone: $500K portfolio — gold plaque animation
- [ ] 6.14.7 Milestone: $1M portfolio — diamond plaque + "Millionaire" title
- [ ] 6.14.8 Milestone: All scenarios S-rank — "Scenario God" title
- [ ] 6.14.9 Milestone: 365-day streak — "Year One" animated badge
- [ ] 6.14.10 Milestone celebration auto-share to feed (opt-in)

### 6.15 Weekly Recap
- [ ] 6.15.1 Weekly recap generated every Sunday at 23:59 UTC
- [ ] 6.15.2 Recap: trades executed this week
- [ ] 6.15.3 Recap: total P&L this week ($ and %)
- [ ] 6.15.4 Recap: best trade this week
- [ ] 6.15.5 Recap: worst trade this week
- [ ] 6.15.6 Recap: XP earned this week
- [ ] 6.15.7 Recap: achievements unlocked this week
- [ ] 6.15.8 Recap: league standing and movement
- [ ] 6.15.9 Recap: current streak status
- [ ] 6.15.10 Recap: scenarios completed
- [ ] 6.15.11 Recap: comparison to previous week
- [ ] 6.15.12 Recap: "Week in review" shareable card (image format)
- [ ] 6.15.13 Recap: email delivery option (opt-in)
- [ ] 6.15.14 Recap: in-app notification with link to recap page

---

## 7. EDUCATION & AI

### 7.1 Owl-Guided Tutorial
- [ ] 7.1.1 Tutorial trigger on first app launch (auto-start unless user clicks "Skip")
- [ ] 7.1.2 Tutorial step 1: Welcome screen — owl introduces self ("Hi, I'm Owliver!")
- [ ] 7.1.3 Tutorial step 2: "This is your portfolio" — spotlight on portfolio value display
- [ ] 7.1.4 Tutorial step 3: "Let's find a stock" — spotlight on search bar, prompt to type "AAPL"
- [ ] 7.1.5 Tutorial step 4: Stock page tour — spotlight on price, chart, fundamentals tabs
- [ ] 7.1.6 Tutorial step 5: "Read the numbers" — spotlight on P/E, market cap with mini-explanation
- [ ] 7.1.7 Tutorial step 6: "Let's buy!" — spotlight on trade button, walk through order form
- [ ] 7.1.8 Tutorial step 7: Order confirmation — explain what just happened, show position
- [ ] 7.1.9 Tutorial step 8: "Watch your investment" — explain P&L display, unrealized gains
- [ ] 7.1.10 Tutorial step 9: "Use the chart" — show how to add an indicator (SMA)
- [ ] 7.1.11 Tutorial step 10: "Set a stop loss" — explain risk management, walk through stop order
- [ ] 7.1.12 Tutorial step 11: "Let's sell" — walk through sell flow, show realized P&L
- [ ] 7.1.13 Tutorial step 12: "Review your trade" — show trade history, explain metrics
- [ ] 7.1.14 Tutorial step 13: "Try a scenario" — navigate to scenarios, explain the concept
- [ ] 7.1.15 Tutorial step 14: Tutorial complete — 200 XP bonus, achievement "First Steps"
- [ ] 7.1.16 Tutorial progress dots (step N of 14 at top)
- [ ] 7.1.17 Tutorial back button (go to previous step)
- [ ] 7.1.18 Tutorial skip individual step button
- [ ] 7.1.19 Tutorial skip all button (with "Are you sure?" confirmation)
- [ ] 7.1.20 Tutorial replay option (Settings, "Replay Tutorial")
- [ ] 7.1.21 Owl speech bubble animation (text typed out character by character)
- [ ] 7.1.22 Owl position adapts per step (appears near relevant UI element)

### 7.2 AI-Adaptive Learning Path
- [ ] 7.2.1 Skill assessment quiz on first use (10 questions, determines starting level)
- [ ] 7.2.2 Skill categories: Stocks Basics, Technical Analysis, Fundamental Analysis, Risk Management, Portfolio Theory, Crypto, Fixed Income, Derivatives Basics, Behavioral Finance, Macroeconomics
- [ ] 7.2.3 Skill level per category: Beginner, Intermediate, Advanced (tracked independently)
- [ ] 7.2.4 Skill radar chart visualization (10-axis spider chart)
- [ ] 7.2.5 Adaptive lesson recommendation engine (prioritizes weakest skills)
- [ ] 7.2.6 Gap detection: if user trades stocks but never ETFs, suggest ETF lesson
- [ ] 7.2.7 Gap detection: if user never uses stop losses, recommend risk management module
- [ ] 7.2.8 Gap detection: if user only trades tech, suggest sector diversification lesson
- [ ] 7.2.9 Lesson difficulty auto-adjustment (increase if user aces quizzes, decrease if failing)
- [ ] 7.2.10 "Recommended for you" lesson carousel on home page
- [ ] 7.2.11 Learning path progress bar (overall curriculum completion %)
- [ ] 7.2.12 Learning path milestones (certificates at 25%, 50%, 75%, 100%)

### 7.3 Lesson Format
- [ ] 7.3.1 Bite-sized lesson format (max 5 minutes per lesson)
- [ ] 7.3.2 Lesson structure: Introduction, Key Concepts, Interactive Example, Quiz, Summary
- [ ] 7.3.3 Text content with highlighted key terms (tap to see glossary definition)
- [ ] 7.3.4 Inline interactive charts (e.g., "Here's a stock with high P/E. See how it differs?")
- [ ] 7.3.5 Animated diagram/infographic per lesson
- [ ] 7.3.6 Real-world example per lesson (actual stock, actual scenario)
- [ ] 7.3.7 "Try it yourself" interactive exercise within lesson
- [ ] 7.3.8 Video placeholder slot (for future video content integration)
- [ ] 7.3.9 Lesson completion checkmark
- [ ] 7.3.10 Lesson bookmark (save to revisit)
- [ ] 7.3.11 Lesson rating (thumbs up/down)
- [ ] 7.3.12 Lesson estimated read time display
- [ ] 7.3.13 Lesson difficulty label (Beginner/Intermediate/Advanced)

### 7.4 Topic Coverage (60 Lessons)
- [ ] 7.4.1 Lesson: What is a stock?
- [ ] 7.4.2 Lesson: How stock exchanges work (NYSE, NASDAQ)
- [ ] 7.4.3 Lesson: Market orders vs limit orders
- [ ] 7.4.4 Lesson: Bid/ask spread and liquidity
- [ ] 7.4.5 Lesson: Reading a stock quote
- [ ] 7.4.6 Lesson: Understanding candlestick charts
- [ ] 7.4.7 Lesson: What is market capitalization?
- [ ] 7.4.8 Lesson: P/E ratio explained
- [ ] 7.4.9 Lesson: EPS and earnings
- [ ] 7.4.10 Lesson: Dividends and dividend yield
- [ ] 7.4.11 Lesson: What are ETFs?
- [ ] 7.4.12 Lesson: Index funds vs active management
- [ ] 7.4.13 Lesson: What is cryptocurrency?
- [ ] 7.4.14 Lesson: Bitcoin and blockchain basics
- [ ] 7.4.15 Lesson: What are bonds?
- [ ] 7.4.16 Lesson: Interest rates and bond prices
- [ ] 7.4.17 Lesson: Commodities (gold, oil, agriculture)
- [ ] 7.4.18 Lesson: REITs (Real Estate Investment Trusts)
- [ ] 7.4.19 Lesson: Options basics (calls and puts)
- [ ] 7.4.20 Lesson: What is short selling?
- [ ] 7.4.21 Lesson: Technical analysis introduction
- [ ] 7.4.22 Lesson: Moving averages (SMA, EMA)
- [ ] 7.4.23 Lesson: RSI (Relative Strength Index)
- [ ] 7.4.24 Lesson: MACD explained
- [ ] 7.4.25 Lesson: Bollinger Bands
- [ ] 7.4.26 Lesson: Support and resistance levels
- [ ] 7.4.27 Lesson: Chart patterns (head and shoulders, double top/bottom, triangles)
- [ ] 7.4.28 Lesson: Volume analysis
- [ ] 7.4.29 Lesson: Fundamental analysis overview
- [ ] 7.4.30 Lesson: Reading financial statements
- [ ] 7.4.31 Lesson: Revenue vs profit vs cash flow
- [ ] 7.4.32 Lesson: Debt-to-equity ratio
- [ ] 7.4.33 Lesson: Return on equity (ROE)
- [ ] 7.4.34 Lesson: Free cash flow
- [ ] 7.4.35 Lesson: Valuation methods (DCF, comparables, multiples)
- [ ] 7.4.36 Lesson: Risk management fundamentals
- [ ] 7.4.37 Lesson: Position sizing
- [ ] 7.4.38 Lesson: Stop losses and take profits
- [ ] 7.4.39 Lesson: Portfolio diversification
- [ ] 7.4.40 Lesson: Asset allocation strategies
- [ ] 7.4.41 Lesson: Modern Portfolio Theory basics
- [ ] 7.4.42 Lesson: The efficient frontier
- [ ] 7.4.43 Lesson: Beta and volatility
- [ ] 7.4.44 Lesson: Sharpe ratio explained
- [ ] 7.4.45 Lesson: Maximum drawdown
- [ ] 7.4.46 Lesson: Dollar-cost averaging (DCA)
- [ ] 7.4.47 Lesson: Behavioral finance — loss aversion
- [ ] 7.4.48 Lesson: Behavioral finance — confirmation bias
- [ ] 7.4.49 Lesson: Behavioral finance — herd mentality
- [ ] 7.4.50 Lesson: Behavioral finance — anchoring bias
- [ ] 7.4.51 Lesson: Behavioral finance — recency bias
- [ ] 7.4.52 Lesson: The Federal Reserve and interest rates
- [ ] 7.4.53 Lesson: Inflation and its impact on investments
- [ ] 7.4.54 Lesson: GDP and economic indicators
- [ ] 7.4.55 Lesson: Sector rotation
- [ ] 7.4.56 Lesson: Market cycles (bull/bear markets)
- [ ] 7.4.57 Lesson: Famous market crashes (1929, 1987, 2000, 2008, 2020)
- [ ] 7.4.58 Lesson: Cryptocurrency DeFi basics
- [ ] 7.4.59 Lesson: NFTs and digital assets
- [ ] 7.4.60 Lesson: ESG investing

### 7.5 Knowledge Assessment
- [ ] 7.5.1 Pre-test: 10-question assessment before starting curriculum
- [ ] 7.5.2 Pre-test question types: multiple choice (4 options)
- [ ] 7.5.3 Pre-test adaptive difficulty (starts medium, adjusts per answer)
- [ ] 7.5.4 Pre-test result: skill level assigned per category
- [ ] 7.5.5 Post-lesson quiz: 3-5 questions per lesson
- [ ] 7.5.6 Quiz question types: multiple choice, true/false, fill-in-the-blank (numeric)
- [ ] 7.5.7 Quiz immediate feedback (correct: green + explanation, wrong: red + correct answer + explanation)
- [ ] 7.5.8 Quiz score display (X/Y correct, %)
- [ ] 7.5.9 Quiz retry option (unlimited attempts, best score kept)
- [ ] 7.5.10 Post-module assessment (covers all lessons in a module, 10 questions)
- [ ] 7.5.11 Skill radar update after each assessment (animated transition)
- [ ] 7.5.12 Knowledge gap report (list of weak areas with lesson recommendations)

### 7.6 In-Context Education
- [ ] 7.6.1 Info icon (circled "i") on every financial metric across the app
- [ ] 7.6.2 Tooltip content: term name, 1-sentence definition, "Why it matters", healthy range
- [ ] 7.6.3 "Learn Mode" toggle (global setting: show all tooltips expanded)
- [ ] 7.6.4 Learn Mode visual indicator (pulsing blue border on educational elements)
- [ ] 7.6.5 Contextual "Learn More" link (opens full lesson for that topic)
- [ ] 7.6.6 First-time feature hints ("This is the RSI indicator. It measures...")
- [ ] 7.6.7 Trade confirmation educational panel ("You're buying a large-cap tech stock with a P/E of 28...")
- [ ] 7.6.8 Post-trade educational tip (after selling at a loss: "Tip: Consider setting stop losses...")
- [ ] 7.6.9 Chart annotation education (when user adds indicator, explain what it shows)
- [ ] 7.6.10 Scenario event educational callout (during scenario: "This Fed rate hike means...")

### 7.7 AI Chat Interface
- [ ] 7.7.1 Chat panel accessible from any page (floating button, bottom-right)
- [ ] 7.7.2 Chat input (text, 500 char max)
- [ ] 7.7.3 Chat response format: clear paragraphs, bullet points, highlighted terms
- [ ] 7.7.4 Suggested questions carousel ("What does P/E mean?", "Is AAPL a good buy?", "Explain RSI")
- [ ] 7.7.5 Context-aware suggestions (on stock page: questions about that stock)
- [ ] 7.7.6 Chat history (scrollable, persisted per session)
- [ ] 7.7.7 Chat clear button (wipe history)
- [ ] 7.7.8 Chat response with inline $TICKER links (clickable)
- [ ] 7.7.9 Chat response with inline metric explanations
- [ ] 7.7.10 Chat rate limit: 50 questions per day
- [ ] 7.7.11 Chat disclaimer: "This is educational only, not financial advice"
- [ ] 7.7.12 Chat fallback for unknown questions: "I'm not sure about that. Try asking about [related topic]."
- [ ] 7.7.13 Chat feedback buttons per response (helpful / not helpful)
- [ ] 7.7.14 Chat typing indicator (owl thinking animation)

### 7.8 AI Trade Reviewer
- [ ] 7.8.1 Auto-trigger after every closed trade (optional, toggleable in settings)
- [ ] 7.8.2 Trade review card: entry price, exit price, P&L, hold duration
- [ ] 7.8.3 Trade review: "What went well" analysis
- [ ] 7.8.4 Trade review: "What could improve" analysis
- [ ] 7.8.5 Trade review: timing analysis (did you buy at support? sell at resistance?)
- [ ] 7.8.6 Trade review: position sizing assessment (was this an appropriate % of portfolio?)
- [ ] 7.8.7 Trade review: risk/reward evaluation (was there a stop loss? was R:R favorable?)
- [ ] 7.8.8 Trade review: comparison to holding (what if you just held?)
- [ ] 7.8.9 Trade review: comparison to benchmark (did the trade beat the market?)
- [ ] 7.8.10 Trade review: educational link (lesson related to the trade's key concept)
- [ ] 7.8.11 Trade review: rating (A/B/C/D/F based on process, not outcome)
- [ ] 7.8.12 Trade review history page (all reviewed trades with ratings)

### 7.9 AI Portfolio Advisor
- [ ] 7.9.1 Portfolio analysis dashboard (AI-generated insights panel)
- [ ] 7.9.2 Concentration warning ("40% of your portfolio is in AAPL — consider diversifying")
- [ ] 7.9.3 Sector imbalance alert ("You're 70% in tech — other sectors are underrepresented")
- [ ] 7.9.4 Risk assessment ("Your portfolio beta is 1.8 — this is significantly more volatile than the market")
- [ ] 7.9.5 Correlation analysis ("AAPL and MSFT are highly correlated — you may not be as diversified as you think")
- [ ] 7.9.6 Rebalancing suggestion ("Consider reducing tech and adding some bond exposure")
- [ ] 7.9.7 Performance attribution ("80% of your gains came from 2 positions")
- [ ] 7.9.8 Drawdown warning ("Your portfolio has dropped 15% from its peak")
- [ ] 7.9.9 Idle cash warning ("You have 60% in cash — consider investing to avoid opportunity cost")
- [ ] 7.9.10 Advisor refresh button (regenerate analysis on demand)
- [ ] 7.9.11 Advisor disclaimer ("Educational analysis only, not investment advice")

### 7.10 AI Behavioral Analysis
- [ ] 7.10.1 Trading pattern detection (frequency, time of day, average hold period)
- [ ] 7.10.2 Loss aversion detection ("You tend to hold losers 3x longer than winners")
- [ ] 7.10.3 Confirmation bias detection ("You've only bought stocks mentioned in your feed")
- [ ] 7.10.4 FOMO detection ("You bought after a 20%+ run-up 4 times this month")
- [ ] 7.10.5 Overtrading detection ("You've made 50 trades this week — more isn't always better")
- [ ] 7.10.6 Revenge trading detection ("After a big loss, you immediately made a larger trade")
- [ ] 7.10.7 Anchoring bias detection ("You keep buying AAPL at higher prices hoping to get back to your first entry")
- [ ] 7.10.8 Behavioral bias report (monthly summary with bias scores)
- [ ] 7.10.9 Behavioral improvement suggestions (specific, actionable tips)
- [ ] 7.10.10 Behavioral score (0-100, higher = fewer detected biases)

### 7.11 Glossary
- [ ] 7.11.1 Searchable glossary page (A-Z index + search bar)
- [ ] 7.11.2 Glossary: 200+ financial terms
- [ ] 7.11.3 Each entry: term, definition, example, related terms
- [ ] 7.11.4 Glossary term linking from anywhere in app (tap highlighted term navigates to glossary)
- [ ] 7.11.5 Glossary "term of the day" on home page
- [ ] 7.11.6 Glossary categories (Trading, Indicators, Fundamentals, Crypto, Macro, Behavioral)
- [ ] 7.11.7 Glossary bookmark (save terms to personal list)
- [ ] 7.11.8 Glossary flashcard mode (term to definition, swipe right = know, swipe left = review)
- [ ] 7.11.9 Glossary quiz (random 10 terms, match definition)
- [ ] 7.11.10 Glossary completion tracking (% of terms viewed)

### 7.12 Certificate System
- [ ] 7.12.1 Certificate: "Stock Market Basics" — complete all beginner stock lessons
- [ ] 7.12.2 Certificate: "Technical Analysis Fundamentals" — complete all TA lessons + pass assessment
- [ ] 7.12.3 Certificate: "Fundamental Analysis" — complete all FA lessons + pass assessment
- [ ] 7.12.4 Certificate: "Risk Management" — complete all risk lessons + pass assessment
- [ ] 7.12.5 Certificate: "Crypto Foundations" — complete all crypto lessons + pass assessment
- [ ] 7.12.6 Certificate: "Behavioral Finance" — complete all behavioral lessons + pass assessment
- [ ] 7.12.7 Certificate: "Kind-Vest Master" — earn all other certificates
- [ ] 7.12.8 Certificate visual: shareable image with user name, date, owl seal
- [ ] 7.12.9 Certificate download as PDF
- [ ] 7.12.10 Certificate share to social media (generates OG image)
- [ ] 7.12.11 Certificate display on profile
- [ ] 7.12.12 Certificate verification link (unique URL confirming authenticity)

---

## 8. SCENARIO & SIMULATION (Expanded)

### 8.1 Scenario Types (15 scenarios)
- [ ] 8.1.1 Scenario: 2008 Financial Crisis (Lehman collapse, bank failures, market freefall)
- [ ] 8.1.2 Scenario: Dot-Com Bubble (1999-2001 tech mania and crash)
- [ ] 8.1.3 Scenario: COVID-19 Crash & Recovery (Feb-Aug 2020)
- [ ] 8.1.4 Scenario: 2022 Bear Market (inflation, rate hikes, tech selloff)
- [ ] 8.1.5 Scenario: 2021 Meme Stock Mania (GME, AMC retail frenzy)
- [ ] 8.1.6 Scenario: 2017 Crypto Boom & Bust (Bitcoin to $20K then crash)
- [ ] 8.1.7 Scenario: Flash Crash of 2010 (1000-point DOW drop in minutes)
- [ ] 8.1.8 Scenario: Brexit Vote (June 2016 market shock)
- [ ] 8.1.9 Scenario: Black Monday 1987 (22% single-day crash)
- [ ] 8.1.10 Scenario: Fed Pivot 2023 (rate pause, soft landing narrative)
- [ ] 8.1.11 Scenario: Oil Crisis 2014-2016 (oil crash from $100 to $26)
- [ ] 8.1.12 Scenario: China Trade War 2018-2019 (tariff escalation)
- [ ] 8.1.13 Scenario: European Debt Crisis 2011-2012 (Greece, PIIGS)
- [ ] 8.1.14 Scenario: Japan Lost Decade (Nikkei 1989-1999)
- [ ] 8.1.15 Scenario: Roaring 2024-2025 (AI-driven tech rally)
- [ ] 8.1.16 Scenario category tags (Crash, Bull Run, Sector Rotation, Macro Event, Geopolitical)
- [ ] 8.1.17 Scenario preview card (title, date range, difficulty, category, thumbnail chart)
- [ ] 8.1.18 Scenario lock/unlock based on user level

### 8.2 Bar Replay Mode
- [ ] 8.2.1 Bar replay for any stock on any date range (not just scenarios)
- [ ] 8.2.2 Start date picker (calendar widget)
- [ ] 8.2.3 End date picker
- [ ] 8.2.4 Replay speed control (1 bar/sec, 2, 5, 10, 25 — adjustable during replay)
- [ ] 8.2.5 Play/pause toggle
- [ ] 8.2.6 Step forward 1 bar button
- [ ] 8.2.7 Step backward 1 bar button
- [ ] 8.2.8 Scrub bar (drag to any point in replay timeline)
- [ ] 8.2.9 Hidden future data (chart only shows up to current replay position)
- [ ] 8.2.10 Paper trade during replay (buy/sell at current replay price)
- [ ] 8.2.11 Replay P&L tracking
- [ ] 8.2.12 Replay results summary after reaching end date
- [ ] 8.2.13 Replay comparison: user performance vs buy-and-hold
- [ ] 8.2.14 Replay save/resume (bookmark position and return later)

### 8.3 What-If Calculator
- [ ] 8.3.1 "What if I invested $X in [ticker] on [date]?" calculator
- [ ] 8.3.2 Input: ticker symbol, start date, investment amount
- [ ] 8.3.3 Output: current value, total return %, annualized return
- [ ] 8.3.4 Output: chart of investment growth over time
- [ ] 8.3.5 Output: comparison to S&P 500 same period
- [ ] 8.3.6 Output: dividends received (if applicable)
- [ ] 8.3.7 Multi-stock what-if (compare up to 5 tickers side by side)
- [ ] 8.3.8 Shareable what-if result card (image format)

### 8.4 DCA Simulator
- [ ] 8.4.1 Input: ticker, start date, recurring amount ($), frequency (weekly/bi-weekly/monthly)
- [ ] 8.4.2 Output: total invested, current value, total return
- [ ] 8.4.3 Output: chart of DCA investment growth vs lump sum
- [ ] 8.4.4 Output: average cost basis from DCA
- [ ] 8.4.5 Output: number of shares accumulated over time
- [ ] 8.4.6 Output: worst/best monthly purchase
- [ ] 8.4.7 Comparison: DCA vs lump sum for same period and amount

### 8.5 Monte Carlo Projections
- [ ] 8.5.1 Input: current portfolio composition, time horizon (1-30 years)
- [ ] 8.5.2 Simulation: 1,000 random return paths based on historical distribution
- [ ] 8.5.3 Output: fan chart showing 10th, 25th, 50th, 75th, 90th percentile outcomes
- [ ] 8.5.4 Output: probability of reaching target value
- [ ] 8.5.5 Output: median projected value at end of horizon
- [ ] 8.5.6 Output: worst-case scenario (5th percentile)
- [ ] 8.5.7 Input: add monthly contribution amount to projection
- [ ] 8.5.8 Input: adjust expected return and volatility assumptions

### 8.6 Flash Crash Mode
- [ ] 8.6.1 Simulated real-time price feed (prices update every 1 second)
- [ ] 8.6.2 Extreme volatility events (price swings of 5-20% in minutes)
- [ ] 8.6.3 Decision timer (must act within 30 seconds or miss opportunity)
- [ ] 8.6.4 Panic selling detection (educational: "You sold at the bottom — here's what happened next")
- [ ] 8.6.5 Flash crash scenarios: 2010 Flash Crash, March 2020 circuit breakers, VIX spike
- [ ] 8.6.6 Score based on calmness (fewer panic trades = higher score)
- [ ] 8.6.7 Post-flash-crash analysis (what happened, what was the right move)

### 8.7 Custom Scenario Builder
- [ ] 8.7.1 Select ticker(s) for scenario
- [ ] 8.7.2 Select date range
- [ ] 8.7.3 Set starting cash
- [ ] 8.7.4 Add custom events (date, title, description, impact tag)
- [ ] 8.7.5 Set difficulty label (Easy/Medium/Hard)
- [ ] 8.7.6 Write scenario briefing text
- [ ] 8.7.7 Save custom scenario
- [ ] 8.7.8 Share custom scenario with others (via link)
- [ ] 8.7.9 Community scenario library (browse user-created scenarios)
- [ ] 8.7.10 Rate community scenarios (1-5 stars)
- [ ] 8.7.11 Featured community scenarios (curated by admin)

### 8.8 Scenario Scoring (Detailed)
- [ ] 8.8.1 Return score: 0-30 points (linear scale: 0% return = 10pts, 50%+ = 30pts)
- [ ] 8.8.2 Risk score: 0-20 points (Sharpe ratio: below 0.5 = 5pts, above 2.0 = 20pts)
- [ ] 8.8.3 Drawdown score: 0-20 points (max drawdown: above 50% = 0pts, below 10% = 20pts)
- [ ] 8.8.4 Diversification score: 0-15 points (HHI: concentrated = 5pts, diversified = 15pts)
- [ ] 8.8.5 Activity score: 0-15 points (traded at all = 5pts, used stop losses = 10pts, rebalanced = 15pts)
- [ ] 8.8.6 Total: 0-100 composite score
- [ ] 8.8.7 Grade mapping: S=90-100, A=80-89, B=70-79, C=60-69, D=50-59, F=0-49
- [ ] 8.8.8 Score breakdown visual (bar chart per category)
- [ ] 8.8.9 Score comparison to average user on same scenario
- [ ] 8.8.10 Score improvement tracking (replay same scenario, see improvement)

### 8.9 Pre-Scenario Briefing
- [ ] 8.9.1 Briefing screen with scenario title, date range, difficulty badge
- [ ] 8.9.2 Market context paragraph (what was happening before the scenario starts)
- [ ] 8.9.3 Key players/stocks list (recommended symbols to watch)
- [ ] 8.9.4 Strategy hints (e.g., "Watch for Fed announcements", "Tech stocks are volatile here")
- [ ] 8.9.5 Available indicators recommendation (which tools might help)
- [ ] 8.9.6 Historical performance chart (2 years before scenario, for context)
- [ ] 8.9.7 Difficulty warning for hard scenarios ("This is a challenging scenario with extreme volatility")
- [ ] 8.9.8 "Start Scenario" CTA button (prominent, centered)

### 8.10 Post-Scenario Analysis
- [ ] 8.10.1 Performance chart: portfolio value over scenario duration
- [ ] 8.10.2 Benchmark comparison: portfolio vs S&P 500 over same period
- [ ] 8.10.3 Trade log: every trade made during scenario with entry/exit/P&L
- [ ] 8.10.4 Best trade highlight
- [ ] 8.10.5 Worst trade highlight
- [ ] 8.10.6 "What actually happened" section (historical narrative of the event)
- [ ] 8.10.7 "What experts did" section (how professional fund managers handled it)
- [ ] 8.10.8 Key lessons panel (3 educational takeaways from this scenario)
- [ ] 8.10.9 "Replay" button (redo the scenario)
- [ ] 8.10.10 "Next Scenario" recommendation

### 8.11 Scenario Difficulty Modifiers
- [ ] 8.11.1 Modifier: Starting cash adjustment ($10K easy, $50K medium, $100K hard)
- [ ] 8.11.2 Modifier: Limited symbols (only 5 stocks available in hard mode)
- [ ] 8.11.3 Modifier: No stop losses allowed (disable stop orders for extra difficulty)
- [ ] 8.11.4 Modifier: Commission fees enabled ($5 per trade on hard mode)
- [ ] 8.11.5 Modifier: Delayed quotes (15-minute delay on hard mode, simulated)
- [ ] 8.11.6 Modifier: No fundamentals data (trade blind on price action only)
- [ ] 8.11.7 Modifier: Time pressure (scenario runs at 5x speed minimum)
- [ ] 8.11.8 Modifier toggle UI (checkboxes before starting scenario)

---

## 9. MOBILE-FIRST DESIGN

### 9.1 Bottom Navigation
- [ ] 9.1.1 5-tab bottom navigation bar (Home, Markets, Trade, Learn, Profile)
- [ ] 9.1.2 Active tab indicator (filled icon + label, accent color)
- [ ] 9.1.3 Inactive tab style (outline icon, muted color)
- [ ] 9.1.4 Tab badge for notifications (red dot on relevant tab)
- [ ] 9.1.5 Bottom nav height: 56px (iOS safe area aware)
- [ ] 9.1.6 Bottom nav auto-hide on scroll down, show on scroll up
- [ ] 9.1.7 Bottom nav haptic feedback on tab switch (light impact)
- [ ] 9.1.8 Middle "Trade" button elevated/highlighted (FAB-style for primary action)

### 9.2 Bottom Sheet Patterns
- [ ] 9.2.1 Bottom sheet for trade order form (slide up from bottom)
- [ ] 9.2.2 Bottom sheet for stock actions (Buy, Sell, Watchlist, Alert, Share)
- [ ] 9.2.3 Bottom sheet for filter/sort panels
- [ ] 9.2.4 Bottom sheet for quick settings
- [ ] 9.2.5 Bottom sheet drag handle (visual grabber, 40px wide, centered)
- [ ] 9.2.6 Bottom sheet snap points (half screen, full screen, dismiss)
- [ ] 9.2.7 Bottom sheet backdrop (60% black overlay, tap to dismiss)
- [ ] 9.2.8 Bottom sheet keyboard-aware (pushes up when keyboard opens)
- [ ] 9.2.9 Bottom sheet animation (spring physics, 300ms duration)

### 9.3 Swipe Gestures
- [ ] 9.3.1 Swipe left on watchlist item to remove
- [ ] 9.3.2 Swipe right on watchlist item to quick-trade
- [ ] 9.3.3 Swipe between stock detail tabs (Overview, Chart, Fundamentals, News)
- [ ] 9.3.4 Swipe down to dismiss bottom sheets
- [ ] 9.3.5 Swipe between chart timeframes (swipe left/right on chart)
- [ ] 9.3.6 Swipe to navigate between portfolio positions
- [ ] 9.3.7 Swipe gesture visual feedback (rubber-band effect at edges)
- [ ] 9.3.8 Gesture conflict prevention (no swipe when pinch-zooming chart)

### 9.4 Pull-to-Refresh
- [ ] 9.4.1 Pull-to-refresh on portfolio page (refreshes all quotes)
- [ ] 9.4.2 Pull-to-refresh on watchlist (refreshes prices)
- [ ] 9.4.3 Pull-to-refresh on social feed (loads new posts)
- [ ] 9.4.4 Pull-to-refresh on market overview (refreshes all data)
- [ ] 9.4.5 Pull-to-refresh animation (owl spinning, or custom loader)
- [ ] 9.4.6 Pull-to-refresh haptic feedback (medium impact at trigger point)
- [ ] 9.4.7 Pull-to-refresh cooldown (no more than once per 5 seconds)

### 9.5 Haptic Feedback
- [ ] 9.5.1 Haptic on trade execution (success vibration pattern)
- [ ] 9.5.2 Haptic on order fill notification (notification pattern)
- [ ] 9.5.3 Haptic on achievement unlock (celebration pattern)
- [ ] 9.5.4 Haptic on level up (long success pattern)
- [ ] 9.5.5 Haptic on button tap (light impact)
- [ ] 9.5.6 Haptic on error (error pattern — 3 short pulses)
- [ ] 9.5.7 Haptic on pull-to-refresh threshold (medium impact)
- [ ] 9.5.8 Haptic settings toggle (enable/disable all haptics)
- [ ] 9.5.9 Haptic intensity setting (light, medium, strong)

### 9.6 Touch Targets
- [ ] 9.6.1 Minimum touch target: 44x44px (Apple HIG compliance)
- [ ] 9.6.2 Spacing between interactive elements: minimum 8px
- [ ] 9.6.3 Button padding: minimum 12px vertical, 16px horizontal
- [ ] 9.6.4 Tab bar icons: 24x24px minimum, 48px touch area
- [ ] 9.6.5 Checkbox/radio: 24px visual, 44px touch area
- [ ] 9.6.6 Text input fields: 48px minimum height
- [ ] 9.6.7 Close/dismiss buttons: 44x44px touch area (even if icon is 16px)
- [ ] 9.6.8 Thumb zone optimization (critical actions in bottom 1/3 of screen)

### 9.7 Mobile Chart Interactions
- [ ] 9.7.1 Pinch-to-zoom on chart (smooth, 60fps)
- [ ] 9.7.2 Single-finger pan (horizontal scroll through time)
- [ ] 9.7.3 Long-press for crosshair (shows price/time at finger position)
- [ ] 9.7.4 Double-tap to reset zoom (auto-fit all data)
- [ ] 9.7.5 Chart fullscreen mode (landscape orientation, hide all chrome)
- [ ] 9.7.6 Auto-rotate to landscape when entering fullscreen chart
- [ ] 9.7.7 Chart toolbar: compact icon row (indicators, timeframe, type)
- [ ] 9.7.8 Chart indicator panel: swipe up from bottom of chart area
- [ ] 9.7.9 Chart time range pills (scrollable horizontal, below chart)
- [ ] 9.7.10 Chart performance: maintain 60fps on mobile devices
- [ ] 9.7.11 Chart data thinning for mobile (reduce candle density on small screens)

### 9.8 PWA Specifications
- [ ] 9.8.1 Web app manifest (name, short_name, icons, theme_color, background_color)
- [ ] 9.8.2 App icons: 192x192, 512x512 (PNG, maskable)
- [ ] 9.8.3 Splash screen (owl logo centered, brand color background)
- [ ] 9.8.4 Service worker registration
- [ ] 9.8.5 Cache strategy: network-first for API, cache-first for static assets
- [ ] 9.8.6 Installable prompt ("Add to Home Screen" banner)
- [ ] 9.8.7 Standalone display mode (no browser chrome)
- [ ] 9.8.8 Status bar theme color (matches app header)
- [ ] 9.8.9 Orientation: portrait primary, landscape allowed for charts
- [ ] 9.8.10 PWA update notification ("New version available — refresh to update")

### 9.9 Offline Mode
- [ ] 9.9.1 Offline indicator banner ("You're offline — data may be stale")
- [ ] 9.9.2 Cached portfolio view (last known positions and values)
- [ ] 9.9.3 Cached watchlist (last known prices)
- [ ] 9.9.4 Cached lessons (previously viewed lessons available offline)
- [ ] 9.9.5 Cached glossary (all terms available offline)
- [ ] 9.9.6 Queue actions while offline (trades, posts — sync when back online)
- [ ] 9.9.7 Offline-capable scenario replay (if data previously cached)
- [ ] 9.9.8 Connection restore sync (automatic background sync)
- [ ] 9.9.9 Sync conflict resolution (server wins for price data, client wins for user actions)

### 9.10 Push Notifications
- [ ] 9.10.1 Push notification permission request (after first achievement, not on first load)
- [ ] 9.10.2 Push for price alerts triggered
- [ ] 9.10.3 Push for order fills
- [ ] 9.10.4 Push for duel challenges
- [ ] 9.10.5 Push for league promotion/demotion
- [ ] 9.10.6 Push for streak at risk ("Log in before midnight to keep your 14-day streak!")
- [ ] 9.10.7 Push for daily challenge reminder (morning, configurable time)
- [ ] 9.10.8 Push for tournament match ready
- [ ] 9.10.9 Push notification icon (owl silhouette, monochrome)
- [ ] 9.10.10 Push notification sound (short, pleasant chime — custom)
- [ ] 9.10.11 Push deep linking (tap notification navigates to relevant screen)
- [ ] 9.10.12 Push preferences granular control (toggle per notification type)

### 9.11 App Identity
- [ ] 9.11.1 App icon: owl face, cyberpunk style, works at 1024x1024 down to 16x16
- [ ] 9.11.2 Adaptive icon (Android: foreground owl on separate background layer)
- [ ] 9.11.3 Favicon: 16x16, 32x32, owl silhouette
- [ ] 9.11.4 Apple touch icon: 180x180
- [ ] 9.11.5 Splash screen: centered owl logo, "Kind-Vest" text below, gradient background
- [ ] 9.11.6 Loading spinner: owl animation (blinking eyes, rotating)
- [ ] 9.11.7 App Store metadata title: "Kind-Vest: Learn to Invest"
- [ ] 9.11.8 App Store description: 170 chars (short), 4000 chars (full)
- [ ] 9.11.9 App Store screenshots: 6.5" (iPhone), 12.9" (iPad) — showing key features
- [ ] 9.11.10 App Store category: Finance, Education

### 9.12 Responsive Breakpoints
- [ ] 9.12.1 Mobile: 320px-767px (single column, bottom nav)
- [ ] 9.12.2 Tablet: 768px-1023px (two column where appropriate, sidebar nav)
- [ ] 9.12.3 Desktop: 1024px-1439px (full layout, sidebar + content + aside)
- [ ] 9.12.4 Wide: 1440px+ (max-width container, centered, extra chart space)
- [ ] 9.12.5 Font scaling: 14px base mobile, 16px desktop
- [ ] 9.12.6 Grid system: 4-column mobile, 8-column tablet, 12-column desktop
- [ ] 9.12.7 Image responsive loading (srcset for different densities)
- [ ] 9.12.8 Table responsive pattern (horizontal scroll on mobile, full on desktop)
- [ ] 9.12.9 Navigation responsive pattern (bottom tabs mobile, sidebar desktop)
- [ ] 9.12.10 Chart responsive (full-width mobile, constrained desktop with sidebar)

---

## 10. NOTIFICATIONS & ALERTS

### 10.1 Price Alerts
- [ ] 10.1.1 Create price alert: select stock, condition (above/below), price level
- [ ] 10.1.2 Alert creation from chart (tap price level, "Set Alert Here")
- [ ] 10.1.3 Alert creation from stock page (dedicated "Set Alert" button)
- [ ] 10.1.4 Alert types: Price crosses above, Price crosses below, Price change % (daily)
- [ ] 10.1.5 Alert frequency: once (auto-delete after trigger), repeating
- [ ] 10.1.6 Alert management page (list all active alerts, sortable)
- [ ] 10.1.7 Edit existing alert (change price level or condition)
- [ ] 10.1.8 Delete alert (swipe-to-delete on mobile, delete button on desktop)
- [ ] 10.1.9 Alert trigger notification (in-app toast + push + optional email)
- [ ] 10.1.10 Alert trigger timestamp and price at trigger
- [ ] 10.1.11 Alert limit: max 50 active alerts per user
- [ ] 10.1.12 Alert visual on chart (horizontal dashed line at alert price)
- [ ] 10.1.13 Alert sound when triggered (distinct from other notification sounds)

### 10.2 Portfolio Alerts
- [ ] 10.2.1 Portfolio milestone alert: value reaches $X (configurable targets)
- [ ] 10.2.2 Daily P&L threshold alert: portfolio up/down more than X% in a day
- [ ] 10.2.3 Drawdown alert: portfolio drops X% from peak (configurable: 5%, 10%, 20%)
- [ ] 10.2.4 Concentration alert: single position exceeds X% of portfolio
- [ ] 10.2.5 Cash level alert: cash balance drops below X% of portfolio
- [ ] 10.2.6 New high alert: portfolio reaches all-time high value
- [ ] 10.2.7 Inactivity alert: no trades in X days (reminder to stay active)

### 10.3 Social Alerts
- [ ] 10.3.1 New follower alert
- [ ] 10.3.2 Post engagement alert (first like, 10 likes, 50 likes thresholds)
- [ ] 10.3.3 New comment on your post alert
- [ ] 10.3.4 @mention alert
- [ ] 10.3.5 Duel challenge received alert
- [ ] 10.3.6 Duel result alert
- [ ] 10.3.7 Team invitation alert
- [ ] 10.3.8 Copy trade executed alert
- [ ] 10.3.9 Followed user made a notable trade alert (optional, off by default)
- [ ] 10.3.10 League standing change alert (moved up/down 5+ positions)

### 10.4 Education Alerts
- [ ] 10.4.1 Daily lesson reminder (configurable time of day)
- [ ] 10.4.2 Streak at risk reminder (6 hours before daily reset)
- [ ] 10.4.3 New lesson available alert
- [ ] 10.4.4 Quiz score improvement opportunity ("You scored 60% on Risk Management — try again!")
- [ ] 10.4.5 Certificate almost earned ("Complete 2 more lessons for your Technical Analysis certificate!")
- [ ] 10.4.6 AI insight available ("Your portfolio has a new AI analysis ready")

### 10.5 System Alerts
- [ ] 10.5.1 Maintenance window alert (24h advance notice)
- [ ] 10.5.2 App update available alert
- [ ] 10.5.3 Market hours reminder (market opens in 30 min)
- [ ] 10.5.4 Rate limit warning ("You're approaching the daily API limit")
- [ ] 10.5.5 Data sync error alert
- [ ] 10.5.6 Session expiry warning (if account-based auth implemented)
- [ ] 10.5.7 New feature announcement (one-time banner for major updates)

### 10.6 Alert Delivery Channels
- [ ] 10.6.1 In-app toast notification (slides in from top, 5s auto-dismiss)
- [ ] 10.6.2 Toast action button ("View", "Dismiss", "Trade")
- [ ] 10.6.3 Toast stacking (multiple toasts queue, max 3 visible)
- [ ] 10.6.4 Push notification (mobile, via service worker)
- [ ] 10.6.5 Email notification (opt-in, daily digest or immediate)
- [ ] 10.6.6 Email notification unsubscribe link in every email
- [ ] 10.6.7 Notification sound toggle (on/off)
- [ ] 10.6.8 Custom notification sounds per category (trade, social, alert)

### 10.7 Alert Preferences UI
- [ ] 10.7.1 Alert preferences page (Settings, Notifications)
- [ ] 10.7.2 Master toggle: enable/disable all notifications
- [ ] 10.7.3 Category toggles: Price, Portfolio, Social, Education, System
- [ ] 10.7.4 Per-type toggle within each category
- [ ] 10.7.5 Channel preference per type (in-app only, in-app + push, in-app + push + email)
- [ ] 10.7.6 Quiet hours schedule (start time, end time — suppress non-critical alerts)
- [ ] 10.7.7 Quiet hours exceptions (critical alerts like drawdown still come through)
- [ ] 10.7.8 Weekend notification preference (suppress market-related on weekends)

---

## 11. RESEARCH & ANALYSIS TOOLS (Expanded)

### 11.1 Stock Screener (Advanced)
- [ ] 11.1.1 Screener filters: market cap (micro/small/mid/large/mega)
- [ ] 11.1.2 Screener filters: P/E ratio (range slider)
- [ ] 11.1.3 Screener filters: dividend yield (range slider)
- [ ] 11.1.4 Screener filters: price range ($min-$max)
- [ ] 11.1.5 Screener filters: sector (11 GICS sectors, multi-select)
- [ ] 11.1.6 Screener filters: industry (sub-sectors, multi-select)
- [ ] 11.1.7 Screener filters: 52-week high/low proximity (%)
- [ ] 11.1.8 Screener filters: average volume (range)
- [ ] 11.1.9 Screener filters: beta (range slider)
- [ ] 11.1.10 Screener filters: revenue growth (range)
- [ ] 11.1.11 Screener filters: profit margin (range)
- [ ] 11.1.12 Screener filters: debt-to-equity (range)
- [ ] 11.1.13 Screener filters: ROE (range)
- [ ] 11.1.14 Screener filter logic: AND across all filters
- [ ] 11.1.15 Screener results: sortable table (columns: ticker, name, price, change%, market cap, P/E, dividend, volume)
- [ ] 11.1.16 Screener results: row click navigates to stock page
- [ ] 11.1.17 Screener results: "Add to Watchlist" button per row
- [ ] 11.1.18 Screener results: pagination (25, 50, 100 per page)
- [ ] 11.1.19 Pre-built screens: "Value Stocks" (P/E below 15, dividend above 2%)
- [ ] 11.1.20 Pre-built screens: "Growth Stocks" (revenue growth above 20%, P/E above 25)
- [ ] 11.1.21 Pre-built screens: "Dividend Kings" (dividend yield above 3%, consistent payers)
- [ ] 11.1.22 Pre-built screens: "High Beta" (beta above 1.5)
- [ ] 11.1.23 Pre-built screens: "Bargain Bin" (52-week low proximity below 10%)
- [ ] 11.1.24 Pre-built screens: "Mega Caps" (market cap above $200B)
- [ ] 11.1.25 Save custom screen (name, save filter configuration)
- [ ] 11.1.26 Load saved screen
- [ ] 11.1.27 Delete saved screen

### 11.2 Watchlist Management (Expanded)
- [ ] 11.2.1 Multiple watchlists (create, rename, delete)
- [ ] 11.2.2 Default watchlist (auto-selected on app open)
- [ ] 11.2.3 Watchlist max size: 100 symbols per list
- [ ] 11.2.4 Watchlist columns: ticker, name, last price, change $, change %, volume, market cap
- [ ] 11.2.5 Watchlist column customization (show/hide columns)
- [ ] 11.2.6 Watchlist sort by any column (ascending/descending)
- [ ] 11.2.7 Watchlist search/filter within list
- [ ] 11.2.8 Watchlist drag-and-drop reorder
- [ ] 11.2.9 Watchlist bulk actions (select multiple, remove, move to another list)
- [ ] 11.2.10 Watchlist sparkline per symbol (7-day mini chart)
- [ ] 11.2.11 Watchlist heat coloring (green/red gradient based on % change)
- [ ] 11.2.12 Watchlist alert indicator (bell icon if alerts set on that symbol)
- [ ] 11.2.13 Watchlist import (paste comma-separated tickers)
- [ ] 11.2.14 Watchlist export (copy tickers to clipboard)
- [ ] 11.2.15 Watchlist share (generate shareable link)

### 11.3 Market Overview Dashboard
- [ ] 11.3.1 Major indices: S&P 500, NASDAQ, DOW, Russell 2000 (price + change + %)
- [ ] 11.3.2 Index mini charts (intraday sparklines)
- [ ] 11.3.3 Market status banner (Pre-Market, Market Open, After Hours, Market Closed)
- [ ] 11.3.4 Market countdown timer (time until next open/close)
- [ ] 11.3.5 Top gainers list (top 10 by % change today)
- [ ] 11.3.6 Top losers list (bottom 10 by % change today)
- [ ] 11.3.7 Most active list (top 10 by volume today)
- [ ] 11.3.8 52-week highs/lows list
- [ ] 11.3.9 Market breadth (advance/decline ratio)
- [ ] 11.3.10 VIX (volatility index) display with trend

### 11.4 Economic Calendar
- [ ] 11.4.1 Calendar view (month view with event dots)
- [ ] 11.4.2 List view (chronological, filterable)
- [ ] 11.4.3 Event types: earnings, Fed meetings, CPI, employment, GDP, retail sales, PMI
- [ ] 11.4.4 Event importance level (low, medium, high — color coded)
- [ ] 11.4.5 Event detail: date, time, previous value, forecast, actual (when available)
- [ ] 11.4.6 Event filter by type and importance
- [ ] 11.4.7 Event notification reminder (set alert for specific events)
- [ ] 11.4.8 Earnings calendar filter (this week, next week, by sector)

### 11.5 Earnings Calendar
- [ ] 11.5.1 Earnings calendar view (week view with company logos)
- [ ] 11.5.2 Filter by: watchlist stocks, sector, market cap
- [ ] 11.5.3 Earnings detail: EPS estimate, revenue estimate, reporting time (BMO/AMC)
- [ ] 11.5.4 Historical earnings surprise (beat/miss pattern)
- [ ] 11.5.5 Earnings alert (set reminder for specific company)
- [ ] 11.5.6 Earnings aftereffect (post-earnings price movement history)

### 11.6 Sector Performance
- [ ] 11.6.1 11 GICS sectors displayed as cards
- [ ] 11.6.2 Sector card: name, representative ETF, daily change %, weekly change %, YTD change %
- [ ] 11.6.3 Sector performance bar chart (ranked by daily change)
- [ ] 11.6.4 Sector rotation visualization (momentum vs mean-reversion quadrants)
- [ ] 11.6.5 Sector drill-down (click sector to see top stocks in that sector)
- [ ] 11.6.6 Sector comparison chart (overlay sector ETFs on one chart)

### 11.7 Market Heatmap
- [ ] 11.7.1 Treemap visualization (rectangles sized by market cap, colored by % change)
- [ ] 11.7.2 Heatmap scope: S&P 500 stocks
- [ ] 11.7.3 Color scale: deep red (-5%+) to light red to gray (0%) to light green to deep green (+5%+)
- [ ] 11.7.4 Hover/tap shows ticker, company name, price, change %
- [ ] 11.7.5 Click through to stock page
- [ ] 11.7.6 Heatmap time range toggle (1D, 1W, 1M, YTD)
- [ ] 11.7.7 Heatmap filter by sector (show only selected sectors)
- [ ] 11.7.8 Heatmap zoom (pinch to zoom into a sector)

### 11.8 Comparison Tools
- [ ] 11.8.1 Stock comparison page (select 2-5 tickers)
- [ ] 11.8.2 Comparison table: side-by-side fundamentals (P/E, EPS, market cap, dividend, beta, revenue growth)
- [ ] 11.8.3 Comparison chart: normalized price performance overlay
- [ ] 11.8.4 Comparison radar chart: multi-dimensional comparison (value, growth, quality, momentum)
- [ ] 11.8.5 Comparison: highlight winner per metric (bold the best value)
- [ ] 11.8.6 Comparison share button (generate comparison card image)

### 11.9 Additional Research
- [ ] 11.9.1 Analyst ratings page: consensus buy/hold/sell + count
- [ ] 11.9.2 Analyst price targets: high, low, median, current vs target %
- [ ] 11.9.3 Insider trading data: recent buys/sells by executives, transaction size
- [ ] 11.9.4 Institutional holdings: top holders, % owned, changes in holdings
- [ ] 11.9.5 Options chain viewer: calls and puts, strike prices, expiration dates, bid/ask, OI, volume
- [ ] 11.9.6 Options chain filters: expiration date, strike range, moneyness (ITM/OTM/ATM)
- [ ] 11.9.7 Futures chain: major commodity futures, contract months, prices
- [ ] 11.9.8 Forex pairs table: major pairs (EUR/USD, GBP/USD, USD/JPY, etc.), bid/ask, change
- [ ] 11.9.9 Crypto market overview: top 50 by market cap, price, 24h change, volume, sparkline
- [ ] 11.9.10 IPO calendar: upcoming IPOs, expected date, price range, company description
- [ ] 11.9.11 Stock correlation matrix: heatmap showing correlation between selected stocks
- [ ] 11.9.12 Relative strength comparison (stock vs sector vs market)

---

## 12. SETTINGS, PREFERENCES & ACCOUNT

### 12.1 Account Settings
- [ ] 12.1.1 Profile edit page (username, display name, bio, avatar, banner)
- [ ] 12.1.2 Email settings (add/change email for notifications, verify email)
- [ ] 12.1.3 Password change (if account-based auth)
- [ ] 12.1.4 Linked accounts (Google, Apple sign-in)
- [ ] 12.1.5 Account deletion ("Delete my account" — confirmation dialog, 30-day grace period)
- [ ] 12.1.6 Data export (download all user data as JSON)
- [ ] 12.1.7 Data import (restore from backup JSON)
- [ ] 12.1.8 Session management (view active sessions, log out others)

### 12.2 Theme & Appearance
- [ ] 12.2.1 Theme toggle: Dark mode (default), Light mode
- [ ] 12.2.2 Theme: System preference (auto-follow OS dark/light)
- [ ] 12.2.3 Accent color picker (neon green default, 8 options: green, cyan, magenta, purple, orange, red, blue, yellow)
- [ ] 12.2.4 Font size adjustment (small, medium, large)
- [ ] 12.2.5 Chart color scheme (green/red default, blue/orange colorblind-friendly option)
- [ ] 12.2.6 Reduce animations toggle (for motion sensitivity)
- [ ] 12.2.7 Compact mode toggle (denser UI for power users)
- [ ] 12.2.8 Theme preview (live preview before applying)

### 12.3 Notification Preferences
- [ ] 12.3.1 Master notification toggle
- [ ] 12.3.2 Push notification toggle
- [ ] 12.3.3 Email notification toggle
- [ ] 12.3.4 In-app sound toggle
- [ ] 12.3.5 Per-category toggles (Price, Portfolio, Social, Education, System)
- [ ] 12.3.6 Quiet hours (start time, end time)
- [ ] 12.3.7 Notification frequency (immediate, hourly digest, daily digest)

### 12.4 Privacy Settings
- [ ] 12.4.1 Portfolio visibility (public / followers-only / private)
- [ ] 12.4.2 Online status visibility toggle
- [ ] 12.4.3 Profile discoverability toggle
- [ ] 12.4.4 Trade history visibility toggle
- [ ] 12.4.5 Activity feed visibility toggle
- [ ] 12.4.6 Allow copy trading toggle
- [ ] 12.4.7 Allow direct messages (everyone / followers-only / nobody)
- [ ] 12.4.8 Analytics opt-out toggle (anonymous usage data)
- [ ] 12.4.9 Search engine indexing opt-out (prevent Google from indexing profile)

### 12.5 Accessibility Settings
- [ ] 12.5.1 Screen reader compatibility (all interactive elements have aria labels)
- [ ] 12.5.2 Keyboard navigation (tab order, focus indicators, keyboard shortcuts)
- [ ] 12.5.3 High contrast mode
- [ ] 12.5.4 Colorblind-friendly chart palette (blue/orange instead of green/red)
- [ ] 12.5.5 Font size override (independent of browser settings)
- [ ] 12.5.6 Reduce motion (disable all animations, transitions)
- [ ] 12.5.7 Text-to-speech for educational content (browser API)
- [ ] 12.5.8 Focus trap management for modals and bottom sheets
- [ ] 12.5.9 Skip-to-content link on every page
- [ ] 12.5.10 Alt text on all images and charts (descriptive)

### 12.6 Sound Preferences
- [ ] 12.6.1 Master volume slider
- [ ] 12.6.2 Trade execution sound toggle
- [ ] 12.6.3 Notification sound toggle
- [ ] 12.6.4 Achievement sound toggle
- [ ] 12.6.5 Background ambiance toggle (subtle market ambiance)
- [ ] 12.6.6 Sound preview button per category
- [ ] 12.6.7 Mute all shortcut (keyboard shortcut: M)

### 12.7 Dashboard Customization
- [ ] 12.7.1 Dashboard widget system (add/remove/rearrange widgets)
- [ ] 12.7.2 Available widgets: portfolio summary, watchlist, market overview, social feed, daily challenge, leaderboard, news, chart
- [ ] 12.7.3 Widget size options (1x1, 1x2, 2x2 grid units)
- [ ] 12.7.4 Widget drag-and-drop rearrangement
- [ ] 12.7.5 Dashboard layout save/load
- [ ] 12.7.6 Dashboard reset to default layout
- [ ] 12.7.7 Dashboard preset layouts (trader, learner, social)

### 12.8 Language & Locale
- [ ] 12.8.1 Language selector (English default, Spanish, French, German, Portuguese, Japanese, Korean, Chinese)
- [ ] 12.8.2 Number format locale (1,000.00 vs 1.000,00)
- [ ] 12.8.3 Date format (MM/DD/YYYY vs DD/MM/YYYY vs YYYY-MM-DD)
- [ ] 12.8.4 Currency display (USD default, option to show in local currency equivalent)
- [ ] 12.8.5 Timezone setting (auto-detect, manual override)

---

## 13. INFRASTRUCTURE & TECHNICAL

### 13.1 Performance Targets
- [ ] 13.1.1 First Contentful Paint (FCP): under 1.5 seconds
- [ ] 13.1.2 Largest Contentful Paint (LCP): under 2.5 seconds
- [ ] 13.1.3 First Input Delay (FID): under 100ms
- [ ] 13.1.4 Cumulative Layout Shift (CLS): under 0.1
- [ ] 13.1.5 Time to Interactive (TTI): under 3 seconds
- [ ] 13.1.6 Lighthouse Performance score: 90+ on mobile
- [ ] 13.1.7 Chart render time: under 500ms for 5 years of daily data
- [ ] 13.1.8 API response time: under 200ms for cached data, under 1s for fresh
- [ ] 13.1.9 JavaScript bundle size: under 300KB gzipped (initial load)
- [ ] 13.1.10 Image optimization: all images served in WebP/AVIF with fallbacks

### 13.2 API Design
- [ ] 13.2.1 RESTful API structure (/api/v1/quotes, /api/v1/portfolio, etc.)
- [ ] 13.2.2 API versioning (v1 prefix, backward-compatible changes)
- [ ] 13.2.3 API response format: consistent JSON envelope (data, error, meta)
- [ ] 13.2.4 API error codes: standardized (400, 401, 403, 404, 429, 500)
- [ ] 13.2.5 API pagination: cursor-based for lists (limit, cursor, hasMore)
- [ ] 13.2.6 API search endpoints with query parameters
- [ ] 13.2.7 API batch endpoints (fetch multiple quotes in one request)
- [ ] 13.2.8 API documentation (OpenAPI/Swagger spec)
- [ ] 13.2.9 API health check endpoint (/api/health — returns 200 + uptime)

### 13.3 Caching Strategy
- [ ] 13.3.1 Browser cache: static assets (JS, CSS, images) — 1 year, content-hashed filenames
- [ ] 13.3.2 API cache: stock quotes — 15 seconds (SWR stale-while-revalidate)
- [ ] 13.3.3 API cache: historical data — 24 hours (immutable once day closes)
- [ ] 13.3.4 API cache: fundamentals — 1 hour
- [ ] 13.3.5 API cache: news — 5 minutes
- [ ] 13.3.6 localStorage cache: user preferences, watchlists, portfolio state
- [ ] 13.3.7 IndexedDB cache: historical chart data (for offline access)
- [ ] 13.3.8 Cache invalidation on data update (mutate SWR cache on trade execution)
- [ ] 13.3.9 Cache size management (evict oldest entries when storage exceeds 50MB)

### 13.4 Error Handling
- [ ] 13.4.1 Error boundary on every page (catches React rendering errors)
- [ ] 13.4.2 Error boundary fallback UI ("Something went wrong" + retry button + owl sad face)
- [ ] 13.4.3 API error retry logic (exponential backoff: 1s, 2s, 4s, max 3 retries)
- [ ] 13.4.4 API timeout: 10 seconds (abort and show error)
- [ ] 13.4.5 Rate limit handling (429 response, show "Please wait" message + countdown)
- [ ] 13.4.6 Network error detection (navigator.onLine + fetch failure)
- [ ] 13.4.7 Offline fallback (serve cached data with "data may be stale" banner)
- [ ] 13.4.8 Form validation errors (inline, real-time, accessible error messages)
- [ ] 13.4.9 Global error toast for unexpected errors (non-blocking, auto-dismiss)
- [ ] 13.4.10 Error logging to console (structured format: timestamp, component, error, stack)

### 13.5 Monitoring & Analytics
- [ ] 13.5.1 Page view tracking (route changes)
- [ ] 13.5.2 Feature usage tracking (which features are most used)
- [ ] 13.5.3 Error tracking (client-side errors with stack traces)
- [ ] 13.5.4 Performance monitoring (Core Web Vitals real user metrics)
- [ ] 13.5.5 API latency tracking (per endpoint)
- [ ] 13.5.6 User session tracking (session duration, pages per session)
- [ ] 13.5.7 Conversion funnel tracking (first visit, first trade, first scenario, retention)
- [ ] 13.5.8 A/B testing framework (feature flags for experimental UI variants)
- [ ] 13.5.9 Analytics dashboard (internal, not user-facing)
- [ ] 13.5.10 Privacy-compliant analytics (no PII in tracking events)

### 13.6 Deployment
- [ ] 13.6.1 Railway deployment (primary hosting)
- [ ] 13.6.2 Docker containerization (Dockerfile with multi-stage build)
- [ ] 13.6.3 Docker Compose for local development
- [ ] 13.6.4 Environment variable configuration (.env.local, .env.production)
- [ ] 13.6.5 Health check endpoint (/api/health)
- [ ] 13.6.6 Graceful shutdown handling
- [ ] 13.6.7 Zero-downtime deployment (rolling updates)
- [ ] 13.6.8 Custom domain (kindvestments.agyeyarya.com) with SSL
- [ ] 13.6.9 CDN for static assets (images, fonts)
- [ ] 13.6.10 Build pipeline (lint, test, build, deploy)

### 13.7 Security
- [ ] 13.7.1 HTTPS everywhere (redirect HTTP to HTTPS)
- [ ] 13.7.2 Content Security Policy headers
- [ ] 13.7.3 XSS prevention (sanitize all user input, React auto-escaping)
- [ ] 13.7.4 CSRF protection on all mutation endpoints
- [ ] 13.7.5 Rate limiting on API endpoints (100 req/min per IP)
- [ ] 13.7.6 Input validation on all forms (client-side + server-side)
- [ ] 13.7.7 SQL injection prevention (parameterized queries, ORM)
- [ ] 13.7.8 Dependency vulnerability scanning (npm audit, Snyk)
- [ ] 13.7.9 Secure cookie flags (HttpOnly, Secure, SameSite)
- [ ] 13.7.10 API key management (server-side only, never exposed to client)

### 13.8 Rate Limiting
- [ ] 13.8.1 Yahoo Finance API: respect 2000 req/hour limit
- [ ] 13.8.2 Client-side request deduplication (SWR/React Query)
- [ ] 13.8.3 Request queuing for bulk operations (batch quote fetches)
- [ ] 13.8.4 Adaptive polling (reduce frequency during off-hours)
- [ ] 13.8.5 Rate limit status display (for admin/debug)
- [ ] 13.8.6 Rate limit exceeded fallback (serve stale data)
- [ ] 13.8.7 User action rate limits (max 100 trades/day, 20 posts/day)

### 13.9 Data Persistence
- [ ] 13.9.1 localStorage: user preferences, theme, last session state
- [ ] 13.9.2 IndexedDB: historical chart data, lesson progress, cached fundamentals
- [ ] 13.9.3 Server-side database: user accounts, portfolios, trade history, social data
- [ ] 13.9.4 Database schema design (users, portfolios, trades, positions, watchlists, achievements, social_posts, comments, follows)
- [ ] 13.9.5 Database migrations strategy (versioned, reversible)
- [ ] 13.9.6 Data backup schedule (daily automated backups)
- [ ] 13.9.7 Data retention policy (trade history: indefinite, chat messages: 1 year, deleted accounts: purge after 30 days)
- [ ] 13.9.8 GDPR compliance (data access request, data deletion request, data portability)
- [ ] 13.9.9 Data encryption at rest
- [ ] 13.9.10 Session state synchronization (multi-tab support via BroadcastChannel API)

---

## PART 2 FEATURE COUNT SUMMARY

| Section | Count |
|---------|-------|
| 5. Social & Competitive System | 218 |
| 6. Gamification | 196 |
| 7. Education & AI | 153 |
| 8. Scenario & Simulation (Expanded) | 108 |
| 9. Mobile-First Design | 110 |
| 10. Notifications & Alerts | 63 |
| 11. Research & Analysis Tools (Expanded) | 100 |
| 12. Settings, Preferences & Account | 63 |
| 13. Infrastructure & Technical | 88 |
| **PART 2 TOTAL** | **1,099** |

---

## COMBINED FEATURE COUNT

| Part | Count |
|------|-------|
| Part 1 (Sections 1-4) | 758 |
| Part 2 (Sections 5-13) | 1,099 |
| **GRAND TOTAL** | **1,857** |

---

## IMPLEMENTATION PRIORITY ORDER (Updated)

### Phase 1: Core Foundation (Part 1, Sections 1-4)
Owl mascot system, core trading engine, charts and visualization, UI design system.

### Phase 2: Game-Changing Differentiators (Part 2, Sections 7-8)
Full education and AI system, expanded scenarios, bar replay, Monte Carlo simulator — features no competitor has.

### Phase 3: Social & Competitive Layer (Part 2, Sections 5-6)
Full social system, leagues, duels, seasons, tournaments, copy trading, expanded gamification — the viral growth engine.

### Phase 4: Mobile & Polish (Part 2, Section 9)
PWA, responsive refinement, offline mode, push notifications, haptics, app identity.

### Phase 5: Research & Alert Depth (Part 2, Sections 10-11)
Full notification system, expanded screener, heatmaps, economic calendar, comparison tools.

### Phase 6: Settings & Personalization (Part 2, Section 12)
Full settings, theme customization, accessibility, localization, dashboard customization.

### Phase 7: Scale & Infrastructure (Part 2, Section 13)
Performance targets, API design, caching, security, monitoring, deployment hardening.
