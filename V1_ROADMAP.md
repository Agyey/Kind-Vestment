# Kind-Vestment v1.0 Roadmap

**Codename:** Launch Ready
**Theme:** "The first 5 minutes must be perfect"
**Date:** 2026-04-11
**Source:** Consolidated findings from 40 expert agent audits

---

## Version Summary

v1.0 takes Kind-Vestment from a sprawling 37K-line prototype to a shippable
investment simulator. The guiding principle: a brand-new user must be able to
land on the homepage, enter the simulator, and complete their first trade in
under two minutes with zero confusion, zero crashes, and zero stale data.

Everything that does not serve that goal is cut or gated.

**Scope after pruning:** 15 core routes (down from 43), approximately 25K lines
of active code after dead-code removal.

---

## Risk Score: 62 / 100

| Risk Factor | Score | Rationale |
|---|---|---|
| First-5-minutes flow is completely broken | 18 | /education 404, "0 investors", no onboarding wired |
| No error boundaries anywhere | 12 | One crash white-screens the entire app |
| 16 stores with no migration strategy | 10 | Schema changes corrupt returning-user data |
| Yahoo Finance single point of failure | 8 | No fallback, no circuit breaker, no cache headers |
| localStorage quota bomb | 6 | No eviction, will hit 5-10 MB limit |
| Hydration mismatches (16 persisted stores) | 4 | SSR/client state conflicts produce React errors |
| Client-side trade execution (manipulable) | 4 | Acceptable for v1 simulator, flagged for v2 server |

Score represents cumulative shipping risk if left unaddressed. Each cluster
below reduces the score by the amount shown.

---

## Core Routes (15 kept)

| # | Route | Purpose |
|---|---|---|
| 1 | `/` | Landing page |
| 2 | `/simulator` | Simulator hub / dashboard |
| 3 | `/simulator/portfolio` | Portfolio view |
| 4 | `/simulator/trade` | Trade search and execution |
| 5 | `/simulator/trade/[symbol]` | Individual stock trade page |
| 6 | `/simulator/analytics` | Performance analytics |
| 7 | `/scenarios` | Historical scenario list |
| 8 | `/scenarios/[scenarioId]` | Scenario player |
| 9 | `/scenarios/[scenarioId]/results` | Scenario results |
| 10 | `/learn` | Education hub (60 lessons, quizzes, glossary) |
| 11 | `/market` | Market overview |
| 12 | `/stocks/[ticker]` | Stock detail page |
| 13 | `/screener` | Stock screener |
| 14 | `/watchlists` | Watchlist management |
| 15 | `/profile` | Player profile, XP, achievements |

---

## Routes Cut or Gated (28 removed from navigation)

| Route | Reason |
|---|---|
| `/social/*` (feed, duels, leagues, tournaments, profile/[userId]) | All mock data, no backend |
| `/tools/monte-carlo` | v2 feature |
| `/tools/dca` | v2 feature |
| `/tools/what-if` | v2 feature |
| `/replay` | v2 feature |
| `/alerts` | Needs price-alert evaluation loop (wired in Cluster 4) |
| `/notifications` | No notification backend |
| `/scenarios/flash-crash` | v2 scenario |
| `/scenarios/custom` | v2 scenario builder |
| `/dev/*` | Developer-only health check |
| `/leaderboard` | Requires social backend |
| `/settings` | Merged into /profile for v1 |
| `/market/earnings` | Low-priority, incomplete |
| `/achievements` | Folded into /profile page |
| `/(mobile)` | PWA responsive approach replaces mobile-specific routes |

---

## Approved Clusters

### Cluster 1: First 5 Minutes Fix

**Priority:** 1 (blocking launch)
**Effort:** Medium (3-5 days)
**Risk reduction:** -18 points

The entire value proposition lives or dies in the first two minutes. Right now
those two minutes are broken.

| # | Task | Detail |
|---|---|---|
| 1.1 | Fix /education link | Landing page CTA points to `/education` which 404s. Must point to `/learn`. |
| 1.2 | Remove "0 investors" social proof | Replace with static copy ("Practice trading risk-free") or hide the counter until the social backend exists. |
| 1.3 | Auto-create default session | On first visit, initialize portfolioStore with $100K balance, skip the setup form entirely. The user should see the simulator immediately. |
| 1.4 | Wire Vestor onboarding | Connect the Vestor mascot tutorial flow from useTutorialStore/useVestorStore into the simulator page. First-time users get a 3-step guided walkthrough. |
| 1.5 | XPToast on first trade | Ensure playerStore.awardXP triggers XPToast component. Currently XPToast is built but not rendered anywhere. |
| 1.6 | "Try buying AAPL" nudge | Add a contextual hint on the trade page when portfolio has zero positions. Dismiss permanently after first trade. |

**Acceptance criteria:** A new user in a clean browser reaches a completed
first trade within 120 seconds, sees XP awarded, and encounters zero 404s.

---

### Cluster 2: Scope Pruning

**Priority:** 2 (reduces surface area for all subsequent clusters)
**Effort:** Low (2-3 days)
**Risk reduction:** -4 points (indirect, reduces maintenance and confusion)

| # | Task | Detail |
|---|---|---|
| 2.1 | Gate cut routes | Add redirect or "Coming Soon" interstitial for: `/social/*`, `/tools/*`, `/replay`, `/alerts`, `/notifications`, `/scenarios/flash-crash`, `/scenarios/custom`, `/dev/*`, `/leaderboard`, `/settings`, `/market/earnings`, `/achievements`, `/(mobile)`. |
| 2.2 | Remove dead feature code | Delete unused modules: email-digest, content-moderation, data-isolation, integrity-hashing, referral system, prestige system, season-pass, command-palette. Confirm no imports break. |
| 2.3 | Hide gated features from nav | Options trading, margin trading, and short selling UI remain in code but are hidden behind level gates (level 5+). Navigation shows only: **Home, Trade, Scenarios, Learn, Profile**. |
| 2.4 | Prune unused stores | Mark useSocialStore, useLeagueStore, useNotificationStore, and useAlertStore as v2. Remove their providers from the root layout if present. |
| 2.5 | Remove orphaned components | Identify and delete the ~33 components that are built but never imported by any page or layout. |

**Acceptance criteria:** Navigation shows exactly 5 items. No dead links. Build
succeeds. No console warnings about missing modules.

---

### Cluster 3: Stability and Error Handling

**Priority:** 3 (prevents white-screen crashes)
**Effort:** Medium (4-6 days)
**Risk reduction:** -26 points

| # | Task | Detail |
|---|---|---|
| 3.1 | Store versioning | Add a `version` field and `migrate(oldState, oldVersion)` function to the 5 core stores: `usePortfolioStore`, `usePlayerStore`, `useScenarioStore`, `useEducationStore`, `useMarketStore`. On load, if version mismatches, run migration or reset gracefully. |
| 3.2 | Error boundaries | Add `error.tsx` files for: `/simulator/*` (catches all simulator sub-routes), `/scenarios/*`, `/learn`, `/profile`, and the root layout. Each should render a "Something went wrong" card with a retry button and a link back to home. |
| 3.3 | Root ErrorBoundary | Wire a React ErrorBoundary wrapper into `layout.tsx` or `providers.tsx` as the outermost catch-all. Calls `initErrorTracking()` if available. |
| 3.4 | localStorage eviction | Add a storage monitor utility that checks `navigator.storage.estimate()` on app init. If usage exceeds 4 MB, evict oldest scenario results, old analytics snapshots, and expired cache entries using LRU logic. |
| 3.5 | Fix hydration mismatches | For every persisted Zustand store, defer hydration to `useEffect`. During SSR, return default/empty state. This eliminates the 16-store hydration conflict. Pattern: `skipHydration: true` + manual `rehydrate()` in a client-only useEffect. |
| 3.6 | Wire error tracking | Call `initErrorTracking()` in the providers chain. Ensure `window.onerror` and `unhandledrejection` are captured and logged to console (v1) with a hook point for Sentry in v2. |

**Acceptance criteria:** Throwing an error in any core route shows a recovery
UI instead of a white screen. Returning users with old store schemas do not
crash. localStorage stays under 4.5 MB.

---

### Cluster 4: Wire Orphaned Components

**Priority:** 4 (activates already-built functionality)
**Effort:** Medium (3-5 days)
**Risk reduction:** -4 points

| # | Task | Detail |
|---|---|---|
| 4.1 | PerformanceChart | Wire into `/simulator/portfolio` page. Show portfolio value over time using existing portfolioStore history. |
| 4.2 | XPToast | Wire into `playerStore.awardXP` callback. Render in root layout or providers so it appears globally on any XP gain. |
| 4.3 | TradeReview | Wire into `/simulator/trade/[symbol]` page. After a trade executes, show a summary card with P&L impact and XP earned. |
| 4.4 | Achievement engine | Wire achievement-check calls into `placeOrder`, `completeLesson`, and `completeScenario` flows. Trigger toast on new achievement unlock. |
| 4.5 | Analytics events | Wire `trackEvent()` calls into: trade execution, scenario start/complete, lesson complete, daily login. Log to console for v1; hook point for analytics provider in v2. |
| 4.6 | Price alert evaluation | Wire alert evaluation into market data refresh cycle. When a watched stock crosses a price threshold, fire a toast notification. |
| 4.7 | API rate limiting | Apply rate limiting middleware to all 7 API routes (`/api/market/quote`, `/api/market/search`, `/api/market/historical`, `/api/market/fundamentals`, `/api/market/news`, `/api/scenarios`, `/api/trade/validate`). Limit: 30 requests/minute per IP. |

**Acceptance criteria:** PerformanceChart renders real data. XPToast fires
visibly on trade. Achievement popups appear. All API routes return 429 when
limit exceeded.

---

### Cluster 5: Data Resilience

**Priority:** 5 (prevents blank screens when Yahoo is down)
**Effort:** Medium (3-4 days)
**Risk reduction:** -8 points

| # | Task | Detail |
|---|---|---|
| 5.1 | Static fallback quotes | Create a JSON file with last-known-good quotes for the top 50 S&P 500 stocks (AAPL, MSFT, GOOGL, AMZN, etc.). Serve these when Yahoo Finance returns errors. Mark them with a "delayed data" badge in the UI. |
| 5.2 | Circuit breaker | Implement a simple circuit breaker for yahoo-finance2 calls: after 3 consecutive failures in 60 seconds, open the circuit for 5 minutes and serve fallback data. Log state transitions. |
| 5.3 | Cache-Control headers | Add `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` to quote endpoints. Add `s-maxage=3600` to historical and fundamentals. |
| 5.4 | Batch quote calls | Replace sequential yahoo-finance2 calls with `Promise.all` batches (max 10 concurrent). Reduces market overview load time. |
| 5.5 | LRU cap on API caches | Cap in-memory caches at 500 entries maximum. Evict least-recently-used entries. Prevents unbounded memory growth on long-running server. |
| 5.6 | Input validation | Validate stock symbol input with regex (`/^[A-Z]{1,5}$/`) before making Yahoo Finance calls. Reject malformed symbols at the API boundary with a 400 response. |

**Acceptance criteria:** Killing the network connection shows fallback data
with a "delayed" badge instead of a spinner or crash. API caches do not grow
beyond 500 entries.

---

### Cluster 6: Testing

**Priority:** 6 (confidence before launch)
**Effort:** High (5-7 days)
**Risk reduction:** -2 points (indirect, prevents regressions)

Existing tests: 6 files (`format`, `indicators`, `monte-carlo`, `sanitize`,
`xp-rules`, `usePortfolioStore`). Target: 30+ test files.

| # | Task | Detail |
|---|---|---|
| 6.1 | Portfolio store tests | Expand `usePortfolioStore.test.ts` to cover: `fillOrder`, `evaluatePendingOrders`, trailing stops, bracket orders, short selling logic, margin call triggers, position sizing. Target: 20+ assertions. |
| 6.2 | Player store tests | New `usePlayerStore.test.ts`: XP awarding for trades/lessons/scenarios, streak tracking (increment, reset, freeze), level progression thresholds, achievement unlock conditions. |
| 6.3 | Scenario store tests | New `useScenarioStore.test.ts`: `advanceDay` state transitions, `calculateResult` accuracy, scenario completion flow, edge cases (last day, restart). |
| 6.4 | Education store tests | New `useEducationStore.test.ts`: lesson completion, quiz scoring, progress persistence, glossary lookup. |
| 6.5 | Store migration tests | Test that version mismatches trigger migration functions and that corrupted localStorage does not crash store initialization. |
| 6.6 | API route tests | Test each of the 7 API routes for: valid response shape, rate limiting (429), invalid input (400), Yahoo failure (fallback response). |
| 6.7 | E2E: First trade flow | Playwright test: load landing page, navigate to simulator, search for AAPL, execute a buy order, verify portfolio shows the position, verify XP toast appears. |
| 6.8 | Error boundary tests | Verify that throwing in a child component of each error.tsx route renders the recovery UI, not a white screen. |

**Acceptance criteria:** `npm test` passes with 0 failures. Portfolio store has
20+ unit tests. E2E test completes the first-trade flow successfully.

---

### Cluster 7: Performance

**Priority:** 7 (polish, not blocking)
**Effort:** Medium (3-4 days)
**Risk reduction:** -0 points (user experience, not crash risk)

| # | Task | Detail |
|---|---|---|
| 7.1 | Lazy-load providers | Wrap non-critical providers (VestorProvider, FeedbackProvider, InstallPromptProvider) in `dynamic(() => import(...), { ssr: false })`. They are not needed for first paint. |
| 7.2 | Replace recharts | Where lightweight-charts (TradingView) is already imported, remove duplicate recharts usage. Reduce bundle by ~80 KB. |
| 7.3 | Replace uuid | Swap `uuid` package with native `crypto.randomUUID()`. Removes ~3 KB from bundle and one dependency. |
| 7.4 | Loading skeletons | Add `loading.tsx` files for `/simulator/trade/[symbol]` and `/scenarios/[scenarioId]`. Show shimmer placeholders during data fetch instead of blank screens. |
| 7.5 | Audit 'use client' | Review all 114 `'use client'` directives. Convert components that only use client APIs in leaf nodes to server components with client sub-trees. Target: reduce to under 60 client components. |

**Acceptance criteria:** Initial JS bundle under 500 KB. `next build`
completes in under 60 seconds. No layout shift on trade page load.

---

## Out of Scope (Deferred to v2.0)

The following features are explicitly excluded from v1.0. They will not be
worked on, reviewed, or merged until v1.0 ships and has real users.

| Feature | Reason for deferral |
|---|---|
| Social features (feed, duels, leagues, tournaments) | All mock data; requires a real backend and user base |
| Season Pass and Prestige system | Retention features for zero users |
| Email digest | No email provider configured |
| Content moderation | No user-generated content is shared publicly |
| Data isolation and integrity hashing | Meaningless without a server-side store |
| Referral system | Client-only; cannot validate cross-device |
| Command palette | Developer pattern, not appropriate for beginner audience |
| Flash crash scenario | Complex scenario; v2 content |
| Custom scenario builder | Requires scenario authoring backend |
| Trade replay | Requires historical tick data pipeline |
| Monte Carlo simulator | Advanced tool; v2 |
| DCA calculator | Advanced tool; v2 |
| What-If analyzer | Advanced tool; v2 |
| Server-side trade validation | v2 security hardening; client-side is acceptable for a simulator |
| Leaderboard | Requires social backend |
| Earnings calendar | Incomplete; low priority |
| Mobile-specific routes | PWA responsive approach covers this |
| Real-time WebSocket prices | v2 infrastructure |
| Multi-currency support | v2 internationalization |

---

## Validation Summary

### Rollback Plan

Every cluster is independently deployable and revertible:

- **Clusters 1-2** are purely additive/subtractive changes to pages and
  navigation. Revert = restore previous page files and nav config.
- **Cluster 3** (store versioning) is the highest-risk change. Rollback:
  revert store files and clear localStorage for affected users via a one-time
  migration flag.
- **Cluster 4** (wiring components) is additive. Revert = remove the new
  imports and render calls.
- **Cluster 5** (data resilience) is additive. Revert = remove fallback layer;
  original Yahoo-direct behavior is unchanged underneath.
- **Cluster 6** (tests) has zero production impact.
- **Cluster 7** (performance) changes are individually revertible lazy-load
  wrappers and import swaps.

### Remaining Risks After All Clusters

| Risk | Severity | Mitigation |
|---|---|---|
| Client-side trade manipulation via DevTools | Low | Acceptable for a simulator. Server validation deferred to v2. |
| Yahoo Finance API rate limits or deprecation | Medium | Fallback data + circuit breaker reduce impact. Monitor for v2 migration to alternative provider. |
| PWA installation may not work on all browsers | Low | Verify sw.js registration. Degrade gracefully to standard web app if service worker fails. |
| No server-side persistence | Medium | User data lives in localStorage only. Export/import feature recommended for v2. |

---

## Success Criteria

All of the following must be true before v1.0 is tagged:

| # | Criterion | Measurement |
|---|---|---|
| 1 | First trade achievable in under 120 seconds | Manual QA test with clean browser profile, stopwatch from landing page load to portfolio showing a position. |
| 2 | Zero white-screen crashes on core routes | Automated error.tsx tests pass. Manual smoke test of all 15 core routes with DevTools open. |
| 3 | All 7 API routes rate-limited | Test script confirms 429 response after 30 requests in 60 seconds per route. |
| 4 | Portfolio store has 20+ unit tests | `npm test -- usePortfolioStore` reports 20+ passing assertions. |
| 5 | Build completes in under 60 seconds | `time next build` on CI (or local equivalent) finishes within limit. |
| 6 | Bundle size under 500 KB initial JS | `next build` output shows first-load JS under 500 KB for the landing route. |
| 7 | PWA installable | Chrome DevTools > Application > Manifest shows "installable". Service worker registered and caching static assets. |
| 8 | No 404s from any navigation link | Automated crawl of all nav links returns 200 or valid redirect for every href. |
| 9 | Returning users with old data do not crash | Store migration test: load v0 schema data, confirm app boots without error. |
| 10 | Yahoo Finance outage shows fallback data | Kill network in DevTools, confirm market pages show "delayed data" badge with static quotes. |

---

## Sprint Estimates

| Cluster | Days | Can Parallelize With |
|---|---|---|
| 1. First 5 Minutes Fix | 3-5 | -- |
| 2. Scope Pruning | 2-3 | Cluster 1 |
| 3. Stability and Error Handling | 4-6 | After Cluster 2 |
| 4. Wire Orphaned Components | 3-5 | After Cluster 2, parallel with Cluster 3 |
| 5. Data Resilience | 3-4 | After Cluster 3 |
| 6. Testing | 5-7 | After Clusters 3-5 |
| 7. Performance | 3-4 | After Cluster 2, parallel with Cluster 6 |
| **Total (serial)** | **23-34 days** | |
| **Total (with parallelism)** | **16-22 days** | |

---

*Roadmap generated from the consolidated output of 40 expert agent audits
covering: architecture, security, UX, performance, testing, accessibility,
data integrity, error handling, API resilience, bundle analysis, and
adversarial scope review.*
