# Kind-Vest Execution Plan

> **Version**: 1.0  
> **Date**: April 11, 2026  
> **Duration**: 26 weeks (13 sprints x 2 weeks)  
> **Start Date**: Monday, April 14, 2026  
> **Target Launch**: Monday, October 12, 2026  

---

## 1. Executive Summary

### Vision

Kind-Vest is a gamified investment simulator that teaches financial literacy through hands-on simulated trading. Players learn to invest using real market data, guided by Vestor -- an animated owl mascot -- across scenarios, leagues, and educational modules. The product ships as a responsive PWA with a cyberpunk-themed design system built on Next.js 16, React 19, and Zustand.

### Timeline

| Phase | Sprints | Dates | Focus |
|-------|---------|-------|-------|
| Foundation | 1--4 | Apr 14 -- Jun 8 | Design system, trading engine, charts |
| Core Experience | 5--8 | Jun 9 -- Aug 3 | Vestor, gamification, education, scenarios |
| Expansion | 9--11 | Aug 4 -- Sep 14 | Mobile PWA, research, social/leagues |
| Hardening | 12--13 | Sep 15 -- Oct 12 | Notifications, settings, infrastructure, polish |

### Success Metrics

| Metric | Target |
|--------|--------|
| Feature completion | 100% of 114 stories shipped |
| Test coverage | >= 80% line coverage |
| Lighthouse PWA score | >= 90 |
| Core Web Vitals | All green (LCP < 2.5s, FID < 100ms, CLS < 0.1) |
| Accessibility | WCAG 2.1 AA compliance |
| Security | All 8 mandatory tickets resolved, zero critical/high findings |
| Bundle size | < 300KB initial JS (gzipped) |

---

## 2. Architecture Overview

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16.2.3 (App Router, Server Components) |
| UI | React 19.2.4, Tailwind CSS 4, Framer Motion 12 |
| State | Zustand 5 (client), React Query 5 (server) |
| Charts | Lightweight Charts 5.1, Recharts 3.8 |
| Data | Yahoo Finance 2 (real market data) |
| PWA | Service Worker, Web Push API |
| Testing | Vitest, React Testing Library, Playwright |
| CI/CD | GitHub Actions |
| Hosting | Railway (standalone output) |

### System Design

```
+--------------------------------------------------+
|                    CLIENT (PWA)                   |
|  +----------+  +----------+  +----------------+  |
|  | Design   |  | Trading  |  | Gamification   |  |
|  | System   |  | Engine   |  | Engine         |  |
|  +----------+  +----------+  +----------------+  |
|  +----------+  +----------+  +----------------+  |
|  | Charts   |  | Vestor   |  | Education      |  |
|  | Module   |  | Mascot   |  | Module         |  |
|  +----------+  +----------+  +----------------+  |
|  +----------+  +----------+  +----------------+  |
|  | Research  |  | Social   |  | Notifications  |  |
|  | Module   |  | & Leagues|  | System         |  |
|  +----------+  +----------+  +----------------+  |
+--------------------------------------------------+
          |              |              |
+--------------------------------------------------+
|              SERVER (Next.js API Routes)          |
|  +----------+  +----------+  +----------------+  |
|  | Trade    |  | Market   |  | Auth & Rate    |  |
|  | Validator|  | Data API |  | Limiter        |  |
|  +----------+  +----------+  +----------------+  |
+--------------------------------------------------+
          |              |              |
+--------------------------------------------------+
|              DATA LAYER                           |
|  +----------+  +----------+  +----------------+  |
|  | Zustand  |  | Local    |  | Yahoo Finance  |  |
|  | Store    |  | Storage  |  | API            |  |
|  +----------+  +----------+  +----------------+  |
+--------------------------------------------------+
```

---

## 3. Sprint Roadmap

### Story Point Legend

| Points | Meaning |
|--------|---------|
| 1 | Trivial -- < 2 hours |
| 2 | Small -- half day |
| 3 | Medium -- 1 day |
| 5 | Large -- 2--3 days |
| 8 | Extra-large -- full week |
| 13 | Epic-sized -- needs decomposition |

---

### Sprint 1: Design Foundation

| | |
|---|---|
| **Dates** | Apr 14 -- Apr 27, 2026 |
| **Goal** | Establish the design system core -- tokens, primitives, and base components |
| **Epic** | E0: Design System |
| **Points** | 46 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E0-S01 | Design Tokens & Theme Provider | 5 | P0 |
| E0-S02 | Button Component System | 5 | P0 |
| E0-S03 | Card Component System | 5 | P0 |
| E0-S04 | Input & Form Components | 5 | P0 |
| E0-S05 | Modal & Dialog System | 5 | P0 |
| E0-S06 | Toast & Notification Components | 3 | P0 |
| E0-S07 | Bottom Sheet Component | 3 | P1 |
| E0-S08 | Navigation Components | 5 | P0 |
| E0-S09 | Loading States & Skeletons | 3 | P0 |
| E0-S10 | Animation System (Framer Motion presets) | 3 | P1 |
| SEC-01 | XSS Sanitization (DOMPurify, CSP headers) | 2 | P0 |
| SEC-02 | CSRF Protection (token middleware) | 2 | P0 |

**Security Checkpoint**: CSP headers deployed, CSRF middleware active on all mutation routes.

**Key Deliverables**:
- Storybook-equivalent component gallery page at `/dev/components`
- Tailwind CSS 4 theme with cyberpunk tokens (colors, spacing, typography, radii)
- All primitive components exported from `@/components/ui`
- CSP and CSRF protections live

**Risks**:
- Tailwind CSS 4 breaking changes from v3 patterns
- Next.js 16 API differences from training data (mitigate: read `node_modules/next/dist/docs/`)

---

### Sprint 2: Design Completion + Trading Engine Start

| | |
|---|---|
| **Dates** | Apr 28 -- May 11, 2026 |
| **Goal** | Complete design system, begin trading engine core |
| **Epic** | E0 (tail) + E1: Trading Engine |
| **Points** | 48 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E0-S11 | Icon System (SVG sprite + component) | 3 | P0 |
| E0-S12 | Avatar & User Badge Components | 2 | P1 |
| E1-S01 | Dollar-Amount Order Execution | 5 | P0 |
| E1-S02 | Fractional Share Support | 5 | P0 |
| E1-S03 | Trailing Stop & Bracket Orders | 5 | P0 |
| E1-S04 | Short Selling Simulation | 5 | P0 |
| E1-S05 | Options Chain Display & Paper Trading | 8 | P1 |
| E1-S06 | Margin System & Buying Power | 5 | P0 |
| SEC-03 | Server-Side Trade Validation | 5 | P0 |
| SEC-04 | Anti-Cheat: Trade Integrity Checks | 5 | P0 |

**Security Checkpoint**: All trade mutations validated server-side. Client cannot fabricate prices or quantities.

**Key Deliverables**:
- Complete design system (all 12 stories done)
- Working buy/sell flow with dollar amounts and fractional shares
- Server-side validation on every trade route
- Anti-cheat hash verification on order submissions

**Risks**:
- Trade validation edge cases (split-second price changes, race conditions)
- Yahoo Finance API rate limits during development

---

### Sprint 3: Trading Engine Completion + Charts Begin

| | |
|---|---|
| **Dates** | May 12 -- May 25, 2026 |
| **Goal** | Finish advanced trading features, launch chart framework |
| **Epic** | E1 (tail) + E2: Charts |
| **Points** | 50 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E1-S07 | Forex Pairs Simulation | 3 | P2 |
| E1-S08 | Order Book Visualization | 5 | P1 |
| E1-S09 | Dollar-Cost Averaging Automation | 3 | P1 |
| E1-S10 | Multiple Portfolio Accounts | 5 | P1 |
| E2-S01 | Technical Indicator Framework | 8 | P0 |
| E2-S02 | RSI, MACD, Bollinger Bands | 5 | P0 |
| E2-S03 | Drawing Tools (trendlines, fibs, h-lines) | 8 | P1 |
| E2-S04 | Multi-Chart Layout | 5 | P1 |
| SEC-05 | API Key Protection (env-only, server-side proxy) | 3 | P0 |

**Security Checkpoint**: All external API keys server-side only. Client never sees raw keys.

**Key Deliverables**:
- Full trading engine with all 10 order types
- Lightweight Charts integration with indicator plugin architecture
- RSI, MACD, Bollinger overlays functional
- Drawing tool foundation

**Risks**:
- Lightweight Charts 5 API surface area -- custom indicator rendering may need canvas fallback
- Options chain complexity may spill into next sprint

---

### Sprint 4: Charts Completion + Vestor Mascot Start

| | |
|---|---|
| **Dates** | May 26 -- Jun 8, 2026 |
| **Goal** | Finish charting suite, bring Vestor to life |
| **Epic** | E2 (tail) + E3: Vestor Mascot |
| **Points** | 49 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E2-S05 | Stock Comparison Overlay | 3 | P1 |
| E2-S06 | Fullscreen Chart Mode | 3 | P1 |
| E2-S07 | Market Heatmap (treemap view) | 5 | P1 |
| E2-S08 | Chart Theming (cyberpunk palette) | 2 | P1 |
| E2-S09 | Real-Time Price Animation | 3 | P0 |
| E2-S10 | Sparkline Components | 2 | P0 |
| E3-S01 | Vestor SVG Design (5 sizes, < 15KB) | 5 | P0 |
| E3-S02 | Emotion State Machine (17 states) | 8 | P0 |
| E3-S03 | Core Animations (entrance, exit, idle, tap) | 8 | P0 |
| E3-S04 | Speech Bubble System | 5 | P0 |
| E3-S05 | Trigger Engine (20 conditions) | 5 | P0 |

**Security Checkpoint**: None this sprint (catch-up / buffer).

**Key Deliverables**:
- Complete charting module with 10 stories done
- Vestor rendered at all 5 sizes with full emotion state machine
- Speech bubble system with character-by-character typing
- Trigger engine wired to portfolio events

**Risks**:
- SVG animation performance on low-end devices
- Emotion state machine complexity (17 states x transitions)

---

### Sprint 5: Vestor Completion + Gamification Start

| | |
|---|---|
| **Dates** | Jun 9 -- Jun 22, 2026 |
| **Goal** | Finish Vestor polish, launch XP and achievement systems |
| **Epic** | E3 (tail) + E4: Gamification |
| **Points** | 47 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E3-S06 | Vestor Customization (accessories, colors) | 3 | P2 |
| E3-S07 | Tutorial Integration (Vestor-guided onboarding) | 5 | P0 |
| E3-S08 | Vestor Accessibility (reduced-motion, screen reader) | 3 | P0 |
| E4-S01 | XP Engine (earn/spend/multipliers) | 8 | P0 |
| E4-S02 | Level Progression System (50 levels) | 5 | P0 |
| E4-S03 | Achievement Engine (105 achievements) | 8 | P0 |
| E4-S04 | Daily Challenge System | 5 | P0 |
| E4-S05 | Streak Tracking & Rewards | 5 | P0 |
| E4-S06 | Reward Animations (confetti, particles, Vestor) | 5 | P1 |

**Security Checkpoint**: None this sprint.

**Key Deliverables**:
- Vestor fully functional with all 8 stories complete
- XP earning and spending operational
- 105 achievements trackable with unlock animations
- Daily challenges generating automatically

**Risks**:
- Achievement engine performance with 105 definitions to evaluate per action
- XP balance tuning (too easy vs. too grindy)

---

### Sprint 6: Gamification Completion + Education Start

| | |
|---|---|
| **Dates** | Jun 23 -- Jul 6, 2026 |
| **Goal** | Finish gamification loop, launch learning modules |
| **Epic** | E4 (tail) + E5: Education & AI |
| **Points** | 51 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E4-S07 | Leaderboard System (global, friends, weekly) | 5 | P0 |
| E4-S08 | Quest Chains (multi-step missions) | 5 | P1 |
| E4-S09 | Season Pass (free + premium tracks) | 5 | P2 |
| E4-S10 | Prestige System (reset for bonuses) | 3 | P2 |
| E5-S01 | Lesson Content System (modules, chapters, pages) | 8 | P0 |
| E5-S02 | Adaptive Learning Path | 5 | P0 |
| E5-S03 | Quiz Engine (multiple choice, drag-drop, fill) | 8 | P0 |
| E5-S04 | AI Chat Tutor (Vestor-powered) | 5 | P1 |
| E5-S05 | Trade Review AI (post-trade analysis) | 5 | P1 |
| SEC-06 | Rate Limiting (API routes, trade frequency) | 2 | P0 |

**Security Checkpoint**: Rate limiter deployed on all public API routes. Per-user trade frequency caps active.

**Key Deliverables**:
- Full gamification loop (XP, levels, achievements, streaks, leaderboard, quests)
- Lesson content framework with adaptive pathing
- Quiz engine with 3 question types
- Rate limiting on all API endpoints

**Risks**:
- AI chat tutor cost/latency if using external LLM API
- Content creation bottleneck (lessons need writing)

---

### Sprint 7: Education Completion + Scenarios Start

| | |
|---|---|
| **Dates** | Jul 7 -- Jul 20, 2026 |
| **Goal** | Finish education suite, expand scenario engine |
| **Epic** | E5 (tail) + E6: Scenarios |
| **Points** | 48 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E5-S06 | Portfolio Advisor (AI suggestions) | 5 | P1 |
| E5-S07 | Behavioral Analysis (bias detection) | 5 | P2 |
| E5-S08 | Financial Glossary (searchable, linked) | 3 | P0 |
| E5-S09 | Certificates & Badges (completion proof) | 3 | P1 |
| E5-S10 | Skill Map Visualization | 3 | P2 |
| E6-S01 | Expand to 15 Historical Scenarios | 8 | P0 |
| E6-S02 | Bar Replay Mode (step through candles) | 5 | P0 |
| E6-S03 | What-If Calculator | 5 | P1 |
| E6-S04 | DCA Simulator (backtest DCA strategies) | 3 | P1 |
| E6-S05 | Monte Carlo Simulation | 5 | P2 |
| SEC-07 | Content Moderation (user-generated content filter) | 3 | P0 |

**Security Checkpoint**: Content moderation pipeline active for all user-generated text (usernames, chat, discussions).

**Key Deliverables**:
- Complete education module (10 stories)
- 15 playable historical scenarios
- Bar replay and what-if tools functional
- UGC moderation pipeline deployed

**Risks**:
- Historical data quality for 15 scenarios (need reliable sources)
- Monte Carlo simulation performance in browser (Web Worker needed)

---

### Sprint 8: Scenarios Completion + Mobile PWA Start

| | |
|---|---|
| **Dates** | Jul 21 -- Aug 3, 2026 |
| **Goal** | Finish scenarios, begin mobile-first PWA conversion |
| **Epic** | E6 (tail) + E7: Mobile PWA |
| **Points** | 46 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E6-S06 | Flash Crash Simulator | 5 | P1 |
| E6-S07 | Custom Scenario Builder | 5 | P2 |
| E6-S08 | Difficulty Modifiers (easy/normal/hard) | 3 | P1 |
| E7-S01 | Mobile Navigation (bottom tab bar) | 5 | P0 |
| E7-S02 | Bottom Sheet Trade Execution | 5 | P0 |
| E7-S03 | Touch Gestures (swipe, pinch-zoom charts) | 8 | P0 |
| E7-S04 | Service Worker & Caching Strategy | 8 | P0 |
| E7-S05 | Push Notification Infrastructure | 5 | P0 |
| SEC-08 | Row-Level Security (per-user data isolation) | 2 | P0 |

**Security Checkpoint**: RLS policies enforce strict user-data isolation. No user can access another user's portfolio, trades, or settings.

**Key Deliverables**:
- Complete scenario engine (8 stories)
- Mobile-optimized navigation with bottom tabs
- Service worker with offline caching
- Push notification permission flow
- RLS policies on all user data

**Risks**:
- Service worker cache invalidation bugs
- Push notification permission UX (users declining)
- Touch gesture conflicts with chart library pan/zoom

---

### Sprint 9: Mobile PWA Completion + Research Start

| | |
|---|---|
| **Dates** | Aug 4 -- Aug 17, 2026 |
| **Goal** | Finish PWA, launch research and analysis tools |
| **Epic** | E7 (tail) + E8: Research & Analysis |
| **Points** | 44 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E7-S06 | PWA Install Prompt & Manifest | 3 | P0 |
| E7-S07 | Haptic Feedback (trade confirm, achievements) | 2 | P1 |
| E7-S08 | Offline Mode (cached data, queue trades) | 5 | P0 |
| E8-S01 | Stock Detail Page (overview, financials, news) | 8 | P0 |
| E8-S02 | Stock Screener (filter by metrics) | 5 | P0 |
| E8-S03 | Watchlists (create, reorder, alerts) | 5 | P0 |
| E8-S04 | Market Overview Dashboard | 5 | P0 |
| E8-S05 | Earnings Calendar | 3 | P1 |
| E8-S06 | Sector Analysis (rotation, performance) | 5 | P1 |
| E8-S07 | Peer Comparison Table | 3 | P1 |

**Security Checkpoint**: None this sprint (buffer).

**Key Deliverables**:
- Fully installable PWA with offline support
- Rich stock detail pages with real Yahoo Finance data
- Screener with multi-criteria filtering
- Watchlist management
- Market overview dashboard

**Risks**:
- Yahoo Finance rate limits under heavy screener use
- Offline trade queue sync conflicts on reconnect

---

### Sprint 10: Research Completion + Social Start

| | |
|---|---|
| **Dates** | Aug 18 -- Aug 31, 2026 |
| **Goal** | Finish research tools, launch social features |
| **Epic** | E8 (tail) + E9: Social & Leagues |
| **Points** | 50 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E8-S08 | Portfolio Analytics (allocation, performance, risk) | 8 | P0 |
| E9-S01 | User Profiles (stats, history, achievements) | 5 | P0 |
| E9-S02 | Follow System (follow/unfollow, feed filtering) | 5 | P0 |
| E9-S03 | Trade Feed (social timeline of trades) | 5 | P0 |
| E9-S04 | League System (divisions, promotion/relegation) | 8 | P0 |
| E9-S05 | 1v1 Duels (challenge, time-boxed competitions) | 8 | P0 |
| E9-S06 | Seasons & Tournaments | 5 | P1 |
| E9-S07 | Copy Trading (follow a trader's moves) | 3 | P1 |
| E9-S08 | Discussion Threads (per-stock forums) | 3 | P1 |

**Security Checkpoint**: Content moderation applied to all social features (profiles, trade feed, discussions).

**Key Deliverables**:
- Complete research module
- Social profiles and follow graph
- Live trade feed
- League system with divisions
- 1v1 duel matchmaking

**Risks**:
- Social feature abuse (spam, manipulation)
- League ranking algorithm fairness
- Copy trading latency (delayed copies)

---

### Sprint 11: Social Completion + Notifications + Settings

| | |
|---|---|
| **Dates** | Sep 1 -- Sep 14, 2026 |
| **Goal** | Finish social, ship notification center and settings |
| **Epic** | E9 (tail) + E10: Notifications + E11: Settings |
| **Points** | 48 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E9-S09 | Referral System (invite codes, rewards) | 3 | P2 |
| E9-S10 | Moderation Tools (report, mute, ban) | 5 | P0 |
| E10-S01 | Notification Center (in-app inbox) | 5 | P0 |
| E10-S02 | Push Notification Delivery Pipeline | 5 | P0 |
| E10-S03 | Price Alert Engine | 5 | P0 |
| E10-S04 | Email Digest System (daily/weekly summary) | 3 | P2 |
| E10-S05 | Notification Preferences (per-type toggles) | 3 | P0 |
| E11-S01 | Settings Page (organized sections) | 3 | P0 |
| E11-S02 | Theme Engine (dark/light/cyberpunk/custom) | 5 | P0 |
| E11-S03 | Accessibility Controls (font size, contrast, motion) | 5 | P0 |
| E11-S04 | Data Export & Portability | 3 | P1 |

**Security Checkpoint**: Moderation tools live. All notification channels respect user preferences.

**Key Deliverables**:
- Complete social module (10 stories)
- In-app notification center
- Price alerts with push delivery
- Full settings page with theme engine
- Accessibility controls (WCAG 2.1 AA)

**Risks**:
- Push notification delivery reliability across browsers
- Theme engine CSS variable cascading bugs

---

### Sprint 12: Settings Completion + Infrastructure

| | |
|---|---|
| **Dates** | Sep 15 -- Sep 28, 2026 |
| **Goal** | Finish settings, build CI/CD and test infrastructure |
| **Epic** | E11 (tail) + E12: Infrastructure |
| **Points** | 45 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| E11-S05 | Account Management (reset, delete data) | 3 | P0 |
| E11-S06 | Keyboard Shortcuts & Power User Features | 2 | P2 |
| E12-S01 | CI/CD Pipeline (GitHub Actions, preview deploys) | 8 | P0 |
| E12-S02 | Test Suite (unit, integration, e2e baseline) | 8 | P0 |
| E12-S03 | Error Monitoring (Sentry or equivalent) | 5 | P0 |
| E12-S04 | Analytics Dashboard (usage, funnels, retention) | 5 | P1 |
| E12-S05 | Performance Optimization (code-split, lazy load) | 5 | P0 |
| E12-S06 | Security Hardening (penetration test, dependency audit) | 5 | P0 |
| E12-S07 | Bundle Size Analysis & Budget Enforcement | 2 | P0 |
| E12-S08 | Rate Limiting Hardening & Load Testing | 2 | P0 |

**Security Checkpoint**: Full security hardening pass. Dependency audit (npm audit), penetration testing, OWASP top-10 review.

**Key Deliverables**:
- Complete settings module
- Green CI/CD pipeline with automated tests
- Error monitoring in production
- Performance optimized (code-split, tree-shaken)
- Security hardening complete

**Risks**:
- Test coverage backlog (writing tests for 11 sprints of untested code)
- Performance regressions discovered late

---

### Sprint 13: Polish, QA, and Launch

| | |
|---|---|
| **Dates** | Sep 29 -- Oct 12, 2026 |
| **Goal** | Bug fixes, cross-browser QA, performance polish, launch |
| **Epic** | Cross-cutting QA & Launch Prep |
| **Points** | 40 |

| ID | Story | Points | Priority |
|----|-------|--------|----------|
| QA-01 | Cross-Browser Testing (Chrome, Firefox, Safari, Edge) | 8 | P0 |
| QA-02 | Mobile Device Testing (iOS Safari, Android Chrome) | 5 | P0 |
| QA-03 | Accessibility Audit & Remediation | 5 | P0 |
| QA-04 | Performance Audit & CWV Fixes | 5 | P0 |
| QA-05 | Security Audit -- Final Penetration Test | 5 | P0 |
| QA-06 | Data Migration & Seed Script | 3 | P0 |
| QA-07 | Documentation (API docs, user guide) | 3 | P1 |
| QA-08 | Launch Checklist & Deployment | 3 | P0 |
| QA-09 | Bug Bash -- Critical Bug Fixes | 3 | P0 |

**Security Checkpoint**: Final penetration test. All findings triaged and critical/high resolved.

**Key Deliverables**:
- Zero critical bugs
- All browsers and devices verified
- WCAG 2.1 AA compliant
- Production deployment on Railway
- Launch announcement ready

**Risks**:
- Undiscovered bugs from insufficient earlier testing
- Last-minute performance regressions

---

### Sprint Velocity Summary

| Sprint | Dates | Points | Epics |
|--------|-------|--------|-------|
| 1 | Apr 14 -- Apr 27 | 46 | E0, SEC |
| 2 | Apr 28 -- May 11 | 48 | E0, E1, SEC |
| 3 | May 12 -- May 25 | 50 | E1, E2, SEC |
| 4 | May 26 -- Jun 8 | 49 | E2, E3 |
| 5 | Jun 9 -- Jun 22 | 47 | E3, E4 |
| 6 | Jun 23 -- Jul 6 | 51 | E4, E5, SEC |
| 7 | Jul 7 -- Jul 20 | 48 | E5, E6, SEC |
| 8 | Jul 21 -- Aug 3 | 46 | E6, E7, SEC |
| 9 | Aug 4 -- Aug 17 | 44 | E7, E8 |
| 10 | Aug 18 -- Aug 31 | 50 | E8, E9 |
| 11 | Sep 1 -- Sep 14 | 48 | E9, E10, E11 |
| 12 | Sep 15 -- Sep 28 | 45 | E11, E12, SEC |
| 13 | Sep 29 -- Oct 12 | 40 | QA, Launch, SEC |
| **Total** | | **612** | |

---

## 4. Epic Detail

### E0: Design System (12 stories, 46 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E0-S01 | Design Tokens & Theme Provider | 5 | Tailwind CSS 4 config with cyberpunk color palette (neon green, electric blue, deep purple, hot pink); CSS custom properties for all tokens; dark/light mode toggle; `ThemeProvider` component wrapping app; tokens documented |
| E0-S02 | Button Component System | 5 | Primary, secondary, ghost, danger, link variants; sm/md/lg sizes; loading state with spinner; disabled state; icon-left/icon-right slots; keyboard accessible; focus ring visible |
| E0-S03 | Card Component System | 5 | Base card with padding/radius/shadow; header/body/footer slots; hoverable variant with scale animation; clickable variant with ripple; gradient border variant for premium content; responsive padding |
| E0-S04 | Input & Form Components | 5 | Text input, textarea, select, checkbox, radio, toggle switch; validation states (error, success, warning); helper text; label association; prefix/suffix slots; debounced search input variant |
| E0-S05 | Modal & Dialog System | 5 | Overlay with backdrop blur; close on escape/backdrop click; trap focus inside; animate in/out (scale + fade); stacking support; confirmation dialog variant; full-screen variant for mobile |
| E0-S06 | Toast & Notification Components | 3 | Success/error/warning/info variants; auto-dismiss (configurable timer); manual dismiss; stack from bottom-right; max 3 visible; progress bar for auto-dismiss; action button slot |
| E0-S07 | Bottom Sheet Component | 3 | Slide up from bottom; snap to 3 heights (peek, half, full); drag to dismiss; backdrop overlay; nested scroll support; mobile-optimized touch handling |
| E0-S08 | Navigation Components | 5 | Top navbar with logo, search, user menu; sidebar nav with collapsible sections; breadcrumb trail; mobile hamburger menu; bottom tab bar (mobile); active state indicators with animation |
| E0-S09 | Loading States & Skeletons | 3 | Skeleton variants for card, list, chart, text; shimmer animation; full-page loading spinner; inline loading dots; Suspense boundary wrappers; skeleton matches component dimensions |
| E0-S10 | Animation System | 3 | Framer Motion preset variants (fadeIn, slideUp, scaleIn, stagger); page transition wrapper; list animation orchestrator; reduced-motion media query respected; GPU-accelerated transforms only |
| E0-S11 | Icon System | 3 | SVG sprite sheet loaded once; `<Icon name="" size="" />` component; 40+ icons covering trading, navigation, social, status; currentColor inheritance; tree-shakeable individual imports |
| E0-S12 | Avatar & User Badge Components | 2 | Circular avatar with fallback initials; size variants (xs through xl); online/offline indicator dot; badge overlay (rank, level); avatar group with overlap; lazy-loaded images |

---

### E1: Trading Engine v2 (10 stories, 51 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E1-S01 | Dollar-Amount Order Execution | 5 | User enters dollar amount instead of share count; system calculates fractional shares; displays estimated shares before confirm; handles rounding to 6 decimal places; receipt shows dollar and share amounts |
| E1-S02 | Fractional Share Support | 5 | Portfolio displays fractional positions; P&L calculates correctly on fractional quantities; sell partial positions by dollar or share amount; fractional display truncated to 4 decimals in UI |
| E1-S03 | Trailing Stop & Bracket Orders | 5 | Trailing stop with % or $ offset; bracket order (take-profit + stop-loss pair); orders update in real-time as price moves; cancel-one-cancels-other for brackets; order status visible in open orders |
| E1-S04 | Short Selling Simulation | 5 | Borrow and sell shares; margin requirement displayed; forced cover at 150% margin; P&L inverted (profit on decline); short interest indicator; Vestor warns on first short |
| E1-S05 | Options Chain Display & Paper Trading | 8 | Options chain table (calls/puts by strike/expiry); Greeks displayed (delta, gamma, theta, vega); paper trade options with Black-Scholes pricing; exercise/expire at expiry; P&L tracking separate from equities |
| E1-S06 | Margin System & Buying Power | 5 | Buying power = cash + margin allowance; margin call at threshold; forced liquidation sequence; margin interest accrual (simulated); buying power updates on every trade |
| E1-S07 | Forex Pairs Simulation | 3 | Major currency pairs (EUR/USD, GBP/USD, etc.); bid/ask spread simulation; lot-size ordering; pip-based P&L; 24/5 market hours; leverage up to 50:1 (simulated) |
| E1-S08 | Order Book Visualization | 5 | Depth chart (bids/asks as area chart); order book ladder (price levels with volume); simulated market depth; updates on price change; color-coded buy/sell sides |
| E1-S09 | Dollar-Cost Averaging Automation | 3 | Set recurring buy (daily, weekly, monthly); fixed dollar amount per interval; auto-execute at market open; history log of DCA purchases; performance vs lump-sum comparison |
| E1-S10 | Multiple Portfolio Accounts | 5 | Create up to 5 named portfolios; separate cash balances; independent P&L tracking; switch between accounts; aggregate view across all portfolios; per-account strategy tags |

---

### E2: Charts & Technical Analysis (10 stories, 44 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E2-S01 | Technical Indicator Framework | 8 | Plugin architecture for indicators; indicators render on main chart or separate pane; toggle indicators on/off; parameter configuration per indicator; framework supports custom indicators |
| E2-S02 | RSI, MACD, Bollinger Bands | 5 | RSI (14-period default, configurable); MACD (12/26/9 default); Bollinger Bands (20-period, 2 std dev); correct calculation verified against reference; overbought/oversold zones highlighted |
| E2-S03 | Drawing Tools | 8 | Trendline, horizontal line, Fibonacci retracement, rectangle, text annotation; snap to price levels; persist drawings per symbol; edit/delete existing drawings; touch-friendly handles on mobile |
| E2-S04 | Multi-Chart Layout | 5 | 2x1, 2x2, 3x1 grid layouts; each pane independent (symbol, timeframe, indicators); synchronized crosshair option; resize panes by dragging dividers; remember layout preference |
| E2-S05 | Stock Comparison Overlay | 3 | Overlay 2--4 symbols on normalized % chart; color-coded per symbol; legend with current values; toggle symbols on/off; date range selector |
| E2-S06 | Fullscreen Chart Mode | 3 | F11 or button to enter fullscreen; all chrome hidden; toolbar overlay on hover; escape to exit; maintains all indicators and drawings |
| E2-S07 | Market Heatmap | 5 | Treemap of S&P 500 sectors; color = daily % change (red to green); size = market cap; click to drill into sector; tooltip with price, change, volume |
| E2-S08 | Chart Theming | 2 | Cyberpunk palette (neon on dark); light mode palette; color-blind friendly option; theme syncs with app theme; grid lines, crosshair, axis labels all themed |
| E2-S09 | Real-Time Price Animation | 3 | Price label animates on update (count-up/down); candle grows in real-time during market hours; smooth interpolation between data points; no jank at 60fps |
| E2-S10 | Sparkline Components | 2 | Inline sparkline for watchlist rows and cards; 7-day and 30-day variants; green/red based on direction; < 1KB SVG per sparkline; hover shows exact value |

---

### E3: Vestor Mascot (8 stories, 42 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E3-S01 | Vestor SVG Design | 5 | Vector SVG at 5 sizes (24, 40, 64, 120, 240px); < 15KB file size; deep indigo body with gradient; golden iris eyes; green visor accessory; renders crisp at all sizes |
| E3-S02 | Emotion State Machine | 8 | 17 emotional states implemented; transitions animate between states (200--400ms); state driven by app events via Zustand; concurrent states prevented (queue system); state history logged for debugging |
| E3-S03 | Core Animations | 8 | Entrance (fly-in with bounce); exit (fly-out with spiral); idle blink (random 3--7s); idle look-around; tap reaction (jump + giggle); head tracking (cursor/touch follow); all animations GPU-accelerated |
| E3-S04 | Speech Bubble System | 5 | Rounded rectangle grows from beak; character-by-character text at 30 chars/sec; blinking cursor; swipe or tap to dismiss; markdown support for bold/links; auto-dismiss after 8s idle |
| E3-S05 | Trigger Engine | 5 | 20 trigger conditions (first trade, ATH, 5% drop, streak milestones, etc.); priority queue (critical > informational); cooldown per trigger type (no spam); triggers disabled during active tutorial |
| E3-S06 | Vestor Customization | 3 | Unlock accessories via achievements (hats, glasses, capes); color palette swaps; persistent selection in user settings; preview before equip; 10+ accessories at launch |
| E3-S07 | Tutorial Integration | 5 | Vestor guides 5-step onboarding; points at UI elements with arrow; waits for user action before advancing; skip button; progress dots; completion triggers first achievement |
| E3-S08 | Vestor Accessibility | 3 | `prefers-reduced-motion` disables all animation; screen reader announces Vestor messages as alerts; Vestor hidden from tab order; speech bubble text always selectable; disable Vestor entirely in settings |

---

### E4: Gamification (10 stories, 54 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E4-S01 | XP Engine | 8 | XP earned from trades, lessons, daily login, achievements; multipliers for streaks; XP history log; server-validated XP awards (no client manipulation); configurable XP values per action |
| E4-S02 | Level Progression | 5 | 50 levels with exponential XP curve; level-up animation with Vestor; unlock features at milestone levels (e.g., options at L10, leagues at L15); level displayed on profile; progress bar shows % to next |
| E4-S03 | Achievement Engine | 8 | 105 achievements across 7 categories (trading, education, social, streak, exploration, mastery, seasonal); progress tracking (e.g., "3/10 trades"); unlock animation with toast + Vestor; achievement detail page; rarity tiers (common, rare, epic, legendary) |
| E4-S04 | Daily Challenges | 5 | 3 challenges generated daily at midnight UTC; varying difficulty (easy/medium/hard); XP reward scales with difficulty; streak bonus for completing all 3; challenge types: trade, learn, social, explore |
| E4-S05 | Streak Tracking | 5 | Daily login streak; trading streak; learning streak; streak freeze (1 per week, earned or bought with XP); milestone rewards at 3, 7, 14, 30, 60, 100, 365 days; calendar heatmap visualization |
| E4-S06 | Reward Animations | 5 | Confetti burst on achievement unlock; XP counter flying to total; level-up fullscreen celebration (2s); coin shower on daily challenge completion; Vestor dances; particles use canvas (not DOM) for performance |
| E4-S07 | Leaderboard System | 5 | Global, friends-only, and weekly boards; rank by XP, portfolio return %, or achievement count; top 100 displayed; own rank always visible; anti-cheat: server-computed rankings; refresh every 5 minutes |
| E4-S08 | Quest Chains | 5 | Multi-step missions (e.g., "Complete 3 lessons, then make a trade, then review your portfolio"); progress persists; quest log page; 10 quests at launch; XP reward on chain completion |
| E4-S09 | Season Pass | 5 | 30-tier free track; 30-tier premium track; XP-based progression; cosmetic rewards (Vestor accessories, chart themes, profile frames); season lasts 90 days; carry-over XP for next season |
| E4-S10 | Prestige System | 3 | Reset level to 1 for prestige star; prestige multiplier (+5% XP per prestige); max 10 prestiges; prestige badge on profile; confirm dialog warns about reset; preserves achievements and cosmetics |

---

### E5: Education & AI (10 stories, 50 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E5-S01 | Lesson Content System | 8 | Module > chapter > page hierarchy; rich content (text, images, interactive charts); progress tracking per user; bookmark and resume; 5 modules at launch (Basics, Technical Analysis, Fundamental Analysis, Risk Management, Options) |
| E5-S02 | Adaptive Learning Path | 5 | Pre-assessment quiz to gauge level; skip completed topics; recommend next lesson based on quiz scores and trading behavior; difficulty adjusts per user; visual path map with completed/available/locked nodes |
| E5-S03 | Quiz Engine | 8 | Multiple choice, drag-and-drop ordering, fill-in-the-blank; immediate feedback with explanation; score tracking; retry allowed with shuffled questions; pass threshold per quiz (70%); XP awarded on pass |
| E5-S04 | AI Chat Tutor | 5 | Vestor-branded chat interface; context-aware (knows user's portfolio, current page); pre-built prompt templates for common questions; conversation history per session; rate-limited to prevent abuse |
| E5-S05 | Trade Review AI | 5 | Post-trade analysis card (entry/exit timing, risk/reward ratio); comparison to optimal timing; pattern recognition (bought the dip, sold the top, etc.); actionable suggestions; review accessible from trade history |
| E5-S06 | Portfolio Advisor | 5 | Allocation analysis (over/under-diversified); sector concentration warnings; risk score (1--10); rebalancing suggestions; advisor card on portfolio page; suggestions update daily |
| E5-S07 | Behavioral Analysis | 5 | Detect biases (loss aversion, recency, FOMO, overtrading); weekly behavioral report; compare to "ideal" behavior patterns; Vestor delivers insights conversationally; opt-in (not forced) |
| E5-S08 | Financial Glossary | 3 | 500+ terms; searchable with fuzzy matching; terms linked from lesson content; term-of-the-day on dashboard; alphabetical index; pronunciation guide for complex terms |
| E5-S09 | Certificates & Badges | 3 | Generate certificate on module completion; includes name, date, module title; shareable as image (Open Graph); badge displayed on profile; certificate gallery page |
| E5-S10 | Skill Map Visualization | 3 | Radar chart of 8 skill dimensions (technical, fundamental, risk, options, macro, behavioral, social, speed); scores derived from quiz performance and trading metrics; compare to average; track progress over time |

---

### E6: Scenarios (8 stories, 39 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E6-S01 | Expand to 15 Historical Scenarios | 8 | Scenarios: Dot-com Bubble, 2008 Crisis, Flash Crash 2010, COVID Crash, GameStop Squeeze, Oil Negative, Brexit Vote, Volmageddon, Taper Tantrum, China Crash 2015, Euro Crisis, Japanese Lost Decade, Crypto Winter, Inflation 2022, AI Rally 2023; 2-year pre-scenario data; accurate dates and prices |
| E6-S02 | Bar Replay Mode | 5 | Step through candles one at a time; play/pause/speed controls (1x, 2x, 5x, 10x); place trades during replay; P&L updates as bars advance; rewind to specific date |
| E6-S03 | What-If Calculator | 5 | "What if I invested $X in Y on date Z?"; show growth chart and final value; compare to S&P 500 benchmark; include dividends option; shareable result card |
| E6-S04 | DCA Simulator | 3 | Backtest DCA into any stock over any date range; compare DCA vs lump-sum; chart showing cost basis evolution; final return and max drawdown; configurable frequency and amount |
| E6-S05 | Monte Carlo Simulation | 5 | 1000 paths based on historical volatility; probability cone on chart; percentile outcomes (10th, 25th, 50th, 75th, 90th); configurable time horizon (1--30 years); runs in Web Worker (no UI freeze) |
| E6-S06 | Flash Crash Simulator | 5 | Real-time simulation of rapid price collapse; decision timer (trade within 60s); Vestor coaching during panic; score based on decisions; post-crash debrief |
| E6-S07 | Custom Scenario Builder | 5 | Pick any stock + date range from history; set starting capital; add rules (e.g., "can only trade 3x per day"); save and share scenarios; community scenario library |
| E6-S08 | Difficulty Modifiers | 3 | Easy (no commissions, no slippage, 2x starting cash); Normal (standard settings); Hard (commissions, slippage, limited trades, news delays); modifier affects XP multiplier; per-scenario override |

---

### E7: Mobile PWA (8 stories, 41 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E7-S01 | Mobile Navigation | 5 | Bottom tab bar with 5 tabs (Home, Trade, Charts, Learn, Profile); active tab highlighted; badge count on notifications; smooth tab transition (200ms slide); hides on scroll down, reveals on scroll up |
| E7-S02 | Bottom Sheet Trade Execution | 5 | Swipe up from trade button; stock search at top; buy/sell toggle; amount input with numpad; order type selector; confirm button with haptic; receipt on complete; dismiss by swipe down |
| E7-S03 | Touch Gestures | 8 | Pinch-to-zoom on charts; swipe between chart timeframes; pull-to-refresh on feeds; long-press for context menu; swipe-to-delete on watchlist; double-tap to reset chart zoom; gesture hints for new users |
| E7-S04 | Service Worker & Caching | 8 | Cache-first for static assets; network-first for API data; offline fallback page; background sync for queued trades; cache versioning with auto-cleanup; < 5MB cache budget |
| E7-S05 | Push Notification Infrastructure | 5 | Web Push API integration; permission request UX (explain value first); notification categories (trades, prices, social, education); server-side push via web-push library; notification click opens relevant page |
| E7-S06 | PWA Install Prompt | 3 | Custom install banner (not browser default); appears after 3 sessions; "Add to Home Screen" with Vestor illustration; manifest.json with icons, theme color, display: standalone; splash screen |
| E7-S07 | Haptic Feedback | 2 | Vibration on trade execution (short buzz); vibration on achievement unlock (pattern); vibration on error (double buzz); respects system haptic settings; fallback: no-op on unsupported devices |
| E7-S08 | Offline Mode | 5 | Cached portfolio data viewable offline; queued trades execute on reconnect; offline indicator banner; lessons available offline (pre-cached); sync conflict resolution (server wins) |

---

### E8: Research & Analysis (8 stories, 42 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E8-S01 | Stock Detail Page | 8 | Price chart with timeframe tabs; key stats (P/E, market cap, 52w high/low, volume); company description; sector and industry tags; related stocks; news feed; add-to-watchlist button; trade button |
| E8-S02 | Stock Screener | 5 | Filter by: price range, market cap, P/E, sector, 52w performance, volume; sort by any column; save filter presets; results table with sparklines; paginated (50 per page); instant filter with debounce |
| E8-S03 | Watchlists | 5 | Create multiple named watchlists; drag-to-reorder; real-time price updates; sparkline per row; daily change and % change columns; swipe-to-remove on mobile; default "Favorites" watchlist |
| E8-S04 | Market Overview Dashboard | 5 | Index cards (S&P 500, NASDAQ, DOW, Russell 2000); top gainers/losers; most active; sector performance bar chart; market status (open/closed/pre-market); fear & greed indicator |
| E8-S05 | Earnings Calendar | 3 | Calendar view of upcoming earnings; filter by watchlist; EPS estimate vs actual (after report); earnings surprise indicator; click to open stock detail; week/month view toggle |
| E8-S06 | Sector Analysis | 5 | 11 GICS sectors; performance over 1d, 1w, 1m, 3m, 1y; rotation map (momentum vs relative strength); top stocks per sector; historical sector performance chart |
| E8-S07 | Peer Comparison Table | 3 | Compare 2--5 stocks side by side; key metrics in rows (P/E, revenue, margins, growth); highlight best/worst per metric; add/remove stocks; export as image |
| E8-S08 | Portfolio Analytics | 8 | Allocation pie chart (by sector, asset type); performance chart (vs benchmark); risk metrics (Sharpe ratio, beta, max drawdown); top contributors/detractors; unrealized vs realized gains; tax-lot view |

---

### E9: Social & Leagues (10 stories, 50 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E9-S01 | User Profiles | 5 | Display name, avatar, bio; stats dashboard (total trades, win rate, best trade, XP, level); achievement showcase (top 6); portfolio performance chart (public, optional); join date; follower/following counts |
| E9-S02 | Follow System | 5 | Follow/unfollow button on profiles; following feed (trades + achievements); follower count on profile; mutual follow indicator; block user option; discover suggested users |
| E9-S03 | Trade Feed | 5 | Timeline of followed users' trades; trade card (user, action, symbol, gain/loss); like and comment on trades; filter by following/global/trending; infinite scroll with virtualization |
| E9-S04 | League System | 8 | 5 divisions (Bronze, Silver, Gold, Platinum, Diamond); weekly ranking by portfolio return %; top 3 promote, bottom 3 demote; season length = 4 weeks; division chat; rewards per division |
| E9-S05 | 1v1 Duels | 8 | Challenge a user; both start with same capital; same time window (1 day, 1 week, 1 month); winner = highest return %; duel history; win/loss record; wager XP on outcome |
| E9-S06 | Seasons & Tournaments | 5 | 90-day seasons; bracket tournaments (8, 16, 32 players); tournament lobby; automatic advancement; season rewards (exclusive cosmetics); season leaderboard persists in archive |
| E9-S07 | Copy Trading | 3 | Follow a trader's moves; auto-execute same trades proportionally; delay (15-minute minimum); opt-in for leaders; copier count displayed; stop copying anytime |
| E9-S08 | Discussion Threads | 3 | Per-stock discussion forum; threaded replies; upvote/downvote; sort by new/top; user flair (level, division); link detection and preview; markdown formatting |
| E9-S09 | Referral System | 3 | Unique referral code per user; XP bonus for referrer and referee; referral tracking page; milestone rewards (5, 10, 25 referrals); shareable invite link with OG image |
| E9-S10 | Moderation Tools | 5 | Report button on all user content; report queue for admins; auto-flag profanity/spam; mute user (hide their content); ban user (disable account); appeal flow |

---

### E10: Notifications (6 stories -- 5 planned + merged pipeline, 21 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E10-S01 | Notification Center | 5 | In-app notification inbox; unread badge count; mark as read (individual or all); filter by type (trades, social, education, system); infinite scroll; click navigates to source |
| E10-S02 | Push Notification Pipeline | 5 | Server-side push via web-push; delivery confirmation tracking; retry on failure (3 attempts); respect quiet hours setting; payload includes action URL and icon |
| E10-S03 | Price Alert Engine | 5 | Set alert: price above/below threshold; alert via push + in-app; multiple alerts per symbol; edit/delete alerts; triggered alert shows as notification with current price |
| E10-S04 | Email Digest System | 3 | Daily or weekly digest (user choice); portfolio summary, top movers, upcoming earnings; unsubscribe link; HTML email template; send via transactional email service |
| E10-S05 | Notification Preferences | 3 | Per-type toggle (trade fills, price alerts, social, education, marketing); quiet hours (time range); push/email/in-app channel selection per type; saved to user settings |

---

### E11: Settings (6 stories, 21 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E11-S01 | Settings Page | 3 | Organized sections: Account, Appearance, Notifications, Privacy, Data, About; search settings; breadcrumb navigation; mobile-friendly layout; settings persist in localStorage + sync |
| E11-S02 | Theme Engine | 5 | Dark mode (default), light mode, cyberpunk neon, custom; custom theme: pick primary, secondary, accent colors; live preview; theme applies to charts, cards, all components; export/import theme JSON |
| E11-S03 | Accessibility Controls | 5 | Font size slider (14--24px); high contrast mode; reduced motion toggle; screen reader optimizations; keyboard navigation indicators; color-blind palette option; dyslexia-friendly font option |
| E11-S04 | Data Export & Portability | 3 | Export all data as JSON or CSV; includes: trades, portfolio, achievements, settings; download as zip; import from backup; GDPR-style data request |
| E11-S05 | Account Management | 3 | Change display name; update avatar; reset portfolio (confirm dialog); delete all data (double-confirm); account creation date shown; storage usage indicator |
| E11-S06 | Keyboard Shortcuts | 2 | Global shortcuts: B (buy), S (sell), / (search), Esc (close modal), ? (shortcut help); shortcut overlay modal; customizable bindings; cheat sheet page |

---

### E12: Infrastructure (8 stories, 40 points)

| ID | Story | Points | Acceptance Criteria |
|----|-------|--------|---------------------|
| E12-S01 | CI/CD Pipeline | 8 | GitHub Actions workflow: lint, type-check, test, build, deploy; preview deploys on PR; production deploy on main merge; build time < 5 minutes; Slack/Discord notification on failure |
| E12-S02 | Test Suite | 8 | Unit tests for trading engine, XP engine, achievement engine; integration tests for API routes; E2E tests for critical flows (onboarding, trade, lesson completion); >= 80% line coverage; test run < 3 minutes |
| E12-S03 | Error Monitoring | 5 | Client-side error capture (unhandled exceptions, promise rejections); server-side error logging; error grouping and deduplication; alert on error spike; source maps uploaded for readable stack traces |
| E12-S04 | Analytics Dashboard | 5 | Page views, unique users, session duration; funnel: signup > first trade > first lesson > day-7 retention; feature usage heatmap; custom events for achievements, trades, lessons; privacy-respecting (no PII) |
| E12-S05 | Performance Optimization | 5 | Code-split per route; lazy-load below-fold components; image optimization (next/image); font subsetting; preload critical assets; defer non-critical JS; target < 300KB initial bundle |
| E12-S06 | Security Hardening | 5 | npm audit with zero critical/high; OWASP top-10 checklist; HTTP security headers (HSTS, X-Frame-Options, X-Content-Type-Options); dependency pinning; automated vulnerability scanning in CI |
| E12-S07 | Bundle Size Analysis | 2 | Bundle analyzer in CI; size budget per route (warn > 250KB, fail > 350KB); tree-shaking verification; dead code elimination report; historical size tracking |
| E12-S08 | Rate Limiting Hardening | 2 | Load test with 100 concurrent users; rate limiter tuning based on results; API route response time budget (< 200ms p95); graceful degradation under load; DDoS mitigation headers |

---

## 5. Security Requirements

### Threat Model

| Threat | Impact | Likelihood | Mitigation |
|--------|--------|------------|------------|
| Client-side trade manipulation | High -- fake P&L, leaderboard fraud | High | SEC-03: Server-side trade validation |
| Cross-site scripting (XSS) | High -- session theft, data exfil | Medium | SEC-01: DOMPurify + CSP headers |
| CSRF on mutations | Medium -- unauthorized trades | Medium | SEC-02: CSRF token middleware |
| API key exposure | High -- billing abuse | Medium | SEC-05: Server-side proxy, env-only keys |
| User data leakage | High -- privacy violation | Low | SEC-08: Row-level security |
| Brute-force / DDoS | Medium -- service disruption | Medium | SEC-06: Rate limiting |
| Leaderboard cheating | Medium -- unfair rankings | High | SEC-04: Anti-cheat integrity checks |
| User-generated content abuse | Medium -- harassment, spam | High | SEC-07: Content moderation pipeline |

### Mandatory Security Tickets

| ID | Title | Sprint | Points | Description |
|----|-------|--------|--------|-------------|
| SEC-01 | XSS Sanitization | 1 | 2 | Integrate DOMPurify for all user-generated HTML. Deploy Content-Security-Policy headers blocking inline scripts. Sanitize all rendered markdown. |
| SEC-02 | CSRF Protection | 1 | 2 | Implement CSRF token middleware on all POST/PUT/DELETE routes. Double-submit cookie pattern. Validate Origin header. |
| SEC-03 | Server-Side Trade Validation | 2 | 5 | All trade executions validated server-side: price within 1% of real-time quote, quantity within buying power, order type valid, no negative amounts. Reject client-asserted prices. |
| SEC-04 | Anti-Cheat Integrity | 2 | 5 | Hash-based trade verification. Server computes and stores trade hash. Detect impossible returns (> 100% single trade). Flag accounts exceeding statistical norms. Leaderboard entries server-verified. |
| SEC-05 | API Key Protection | 3 | 3 | All external API calls (Yahoo Finance) routed through server-side proxy. No API keys in client bundle. Environment variables only. Key rotation support. |
| SEC-06 | Rate Limiting | 6 | 2 | Token bucket rate limiter on all API routes. Per-IP and per-user limits. Configurable: 100 req/min general, 10 trades/min, 5 AI chat/min. 429 response with Retry-After header. |
| SEC-07 | Content Moderation | 7 | 3 | Profanity filter on usernames, bios, chat messages, discussion posts. Automated flagging. Report queue. Escalation flow. Configurable word list. |
| SEC-08 | Row-Level Security | 8 | 2 | Enforce data isolation: user A cannot read/write user B's portfolio, trades, settings, or achievements. Validated at API route level. Tested with cross-user access attempts. |

---

## 6. Engineering Principles

### Code Standards

1. **TypeScript strict mode** -- no `any` types, no `@ts-ignore` without justification comment
2. **Server Components by default** -- client components only when interactivity required (`"use client"` directive)
3. **Zustand for client state** -- no prop drilling beyond 2 levels; create domain-specific stores (trade, portfolio, gamification, ui)
4. **React Query for server state** -- all API data fetched via `useQuery`/`useMutation`; stale-while-revalidate pattern
5. **Component colocation** -- component, styles, tests, and stories in same directory
6. **Barrel exports** -- `index.ts` per module; named exports only (no default exports)
7. **Absolute imports** -- `@/components`, `@/lib`, `@/stores`, `@/types`

### Architecture Rules

1. **No business logic in components** -- extract to hooks (`use*.ts`) or utility functions (`lib/*.ts`)
2. **API routes are thin** -- validate input, call service function, return response
3. **Security at the boundary** -- validation and authorization in middleware, not in component logic
4. **Progressive enhancement** -- core functionality works without JavaScript (SSR); interactivity enhances
5. **Performance budget** -- every PR checked against bundle size budget; no regressions without justification

### Git Workflow

1. **Branch naming**: `epic/E0-design-system`, `story/E1-S03-trailing-stops`, `fix/trade-rounding-bug`
2. **Commit format**: `feat(trading): add trailing stop order type` (conventional commits)
3. **PR requirements**: passing CI, 1 review, no unresolved comments, story acceptance criteria met
4. **Main branch**: always deployable; no direct pushes

---

## 7. Risk Register

| # | Risk | Probability | Impact | Mitigation | Owner | Status |
|---|------|-------------|--------|------------|-------|--------|
| R1 | Next.js 16 breaking API changes from known patterns | High | Medium | Read `node_modules/next/dist/docs/` before every feature; maintain migration notes | Tech Lead | Open |
| R2 | Yahoo Finance API rate limits in production | Medium | High | Server-side caching (5-min TTL); fallback to static data; circuit breaker pattern | Backend | Open |
| R3 | Tailwind CSS 4 migration friction | Medium | Low | Prototype E0-S01 tokens early; document differences from v3 | Frontend | Open |
| R4 | SVG animation performance on mobile | Medium | Medium | Profile on low-end device in Sprint 4; fallback to static images; GPU-accelerated transforms only | Frontend | Open |
| R5 | Test coverage debt from rapid feature development | High | High | Dedicate 20% of each sprint to tests; Sprint 12 has full test suite story | QA | Open |
| R6 | Content creation bottleneck (500+ tips, 5 lesson modules) | High | Medium | Start content writing in Sprint 1 (parallel track); use structured templates; AI-assisted drafting | Content | Open |
| R7 | Options chain complexity underestimated | Medium | Medium | E1-S05 sized at 8 points; spike task in Sprint 2 day 1; descope Greeks if needed | Backend | Open |
| R8 | Push notification browser compatibility | Medium | Low | Feature-detect Web Push API; graceful fallback to in-app only; test on Safari early | Mobile | Open |
| R9 | Leaderboard gaming / cheating | High | Medium | Server-side validation (SEC-03, SEC-04); statistical anomaly detection; manual review queue | Security | Open |
| R10 | Scope creep from 1,857 feature spec | High | High | Sprint plan locks scope per sprint; new features go to backlog; no mid-sprint additions without trade-off | PM | Open |
| R11 | Web Worker compatibility for Monte Carlo | Low | Low | Feature-detect; fallback to main thread with smaller sample size (100 paths) | Frontend | Open |
| R12 | Service worker cache corruption | Medium | Medium | Cache versioning; force-refresh mechanism; clear cache button in settings | Mobile | Open |

---

## 8. Definition of Done

### Per Story

- [ ] All acceptance criteria met and verified
- [ ] TypeScript strict -- zero type errors
- [ ] Unit tests written for business logic (>= 80% coverage for new code)
- [ ] Responsive design verified (mobile 375px, tablet 768px, desktop 1280px)
- [ ] Accessibility: keyboard navigable, ARIA labels, color contrast AA
- [ ] No console errors or warnings
- [ ] Code reviewed and approved (1 reviewer minimum)
- [ ] PR merged to main via squash merge

### Per Sprint

- [ ] All committed stories meet per-story DoD
- [ ] Sprint demo recorded or presented
- [ ] No critical or high-severity bugs open
- [ ] Bundle size within budget (< 300KB initial JS gzipped)
- [ ] Lighthouse score >= 85 (performance, accessibility, best practices, PWA)
- [ ] Security checkpoint items verified (if applicable this sprint)
- [ ] Sprint retrospective completed; action items logged
- [ ] Next sprint backlog groomed and estimated

### Project Launch (Sprint 13 Exit)

- [ ] All 114 stories completed and accepted
- [ ] All 8 security tickets resolved and verified
- [ ] >= 80% overall test coverage
- [ ] Zero critical bugs; fewer than 5 medium bugs (with workarounds documented)
- [ ] Lighthouse PWA score >= 90
- [ ] Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] WCAG 2.1 AA compliance verified by automated + manual audit
- [ ] Cross-browser tested: Chrome, Firefox, Safari, Edge (latest 2 versions)
- [ ] Mobile tested: iOS Safari 16+, Android Chrome 100+
- [ ] Production deployment on Railway verified and stable (24h soak test)
- [ ] Monitoring and alerting operational (errors, performance, uptime)
- [ ] Security penetration test passed with zero critical/high findings
- [ ] User documentation available (in-app help + Vestor onboarding)
- [ ] Data backup and recovery procedure tested

---

## Appendix A: Sprint Calendar

```
2026
Apr  14 |=== Sprint 1 ===|
Apr  28 |=== Sprint 2 ===|
May  12 |=== Sprint 3 ===|
May  26 |=== Sprint 4 ===|
Jun   9 |=== Sprint 5 ===|
Jun  23 |=== Sprint 6 ===|
Jul   7 |=== Sprint 7 ===|
Jul  21 |=== Sprint 8 ===|
Aug   4 |=== Sprint 9 ===|
Aug  18 |=== Sprint 10 ==|
Sep   1 |=== Sprint 11 ==|
Sep  15 |=== Sprint 12 ==|
Sep  29 |=== Sprint 13 ==| --> LAUNCH Oct 12
```

## Appendix B: Security Ticket Distribution

```
Sprint 1:  SEC-01 (XSS), SEC-02 (CSRF)
Sprint 2:  SEC-03 (Trade Validation), SEC-04 (Anti-Cheat)
Sprint 3:  SEC-05 (API Key Protection)
Sprint 6:  SEC-06 (Rate Limiting)
Sprint 7:  SEC-07 (Content Moderation)
Sprint 8:  SEC-08 (Row-Level Security)
Sprint 12: Security Hardening (E12-S06)
Sprint 13: Final Penetration Test (QA-05)
```

## Appendix C: Epic Dependency Graph

```
E0 Design System ──> E1 Trading Engine ──> E2 Charts
                                      └──> E3 Vestor ──> E4 Gamification
                                                    └──> E5 Education ──> E6 Scenarios
                                                                     └──> E7 Mobile PWA
                     E8 Research (needs E2 Charts)
                     E9 Social (needs E4 Gamification)
                     E10 Notifications (needs E7 PWA)
                     E11 Settings (needs E0 Design System)
                     E12 Infrastructure (parallel, Sprint 12-13)
```

---

*Generated: April 11, 2026 | Kind-Vest Sprint Planning*
