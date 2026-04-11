// ---- Market Data ----
export type AssetType = 'stock' | 'etf' | 'crypto' | 'bond' | 'commodity';

export interface AssetQuote {
  symbol: string;
  name: string;
  assetType: AssetType;
  price: number;
  previousClose: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  timestamp: number;
}

export interface OHLCVBar {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  url: string;
  publishedAt: string;
  symbols: string[];
  sentiment?: 'bullish' | 'bearish' | 'neutral';
}

export interface SearchResult {
  symbol: string;
  name: string;
  type: string;
  exchange: string;
}

// ---- Trading ----
export type OrderType = 'market' | 'limit' | 'stop' | 'stop_limit' | 'trailing_stop' | 'bracket';
export type OrderSide = 'buy' | 'sell';
export type OrderStatus = 'pending' | 'filled' | 'partially_filled' | 'cancelled' | 'expired';

export interface Order {
  id: string;
  symbol: string;
  name: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  status: OrderStatus;
  filledQuantity: number;
  filledPrice?: number;
  createdAt: number;
  filledAt?: number;
  sessionId: string;
  // Trailing stop fields
  trailingAmount?: number;
  trailingPercent?: boolean;
  highWaterMark?: number;
  // Bracket order fields
  bracketTakeProfit?: number;
  bracketStopLoss?: number;
}

export interface Position {
  symbol: string;
  name: string;
  assetType: AssetType;
  quantity: number;
  averageCostBasis: number;
  currentPrice: number;
  marketValue: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  isShort?: boolean;
}

export interface Portfolio {
  cash: number;
  positions: Position[];
  totalValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  initialPrincipal: number;
  marginEnabled: boolean;
  marginBalance: number;
  buyingPower: number;
  marginUsed: number;
  maintenanceMargin: number;
  leverageRatio: number;
}

export interface PortfolioSnapshot {
  timestamp: number;
  date: string;
  totalValue: number;
  cash: number;
}

// ---- Simulator Session ----
export type SessionMode = 'freeplay' | 'scenario';

export interface SimulatorSession {
  id: string;
  fundName: string;
  mode: SessionMode;
  scenarioId?: string;
  createdAt: number;
  portfolio: Portfolio;
  orders: Order[];
  snapshots: PortfolioSnapshot[];
}

// ---- Scenario System ----
export type ScenarioDifficulty = 'easy' | 'medium' | 'hard';

export interface ScenarioEvent {
  triggerDate: string;
  headline: string;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
  affectedSymbols: string[];
}

export interface ScenarioDefinition {
  id: string;
  title: string;
  description: string;
  difficulty: ScenarioDifficulty;
  thumbnail: string;
  historicalPeriod: {
    label: string;
    startDate: string;
    endDate: string;
  };
  availableSymbols: string[];
  startingCash: number;
  timeStepSeconds: number;
  events: ScenarioEvent[];
  scoringWeights: {
    finalValue: number;
    sharpeRatio: number;
    maxDrawdown: number;
    diversification: number;
  };
  xpReward: number;
  achievementIds: string[];
  briefing?: ScenarioBriefing;
  coachMessages?: CoachMessage[];
  fundamentalsSnapshots?: Record<string, StockFundamentals>;
  isTutorial?: boolean;
}

export interface ScenarioResult {
  scenarioId: string;
  sessionId: string;
  completedAt: number;
  finalPortfolioValue: number;
  returnPercent: number;
  sharpeRatio: number;
  maxDrawdown: number;
  diversificationScore: number;
  overallScore: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D' | 'F';
  xpEarned: number;
  achievementsUnlocked: string[];
}

// ---- Gamification ----
export type AchievementCategory = 'trading' | 'scenario' | 'portfolio' | 'social' | 'education' | 'milestone' | 'hidden';
export type AchievementRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  xpReward: number;
}

export interface UnlockedAchievement {
  achievementId: string;
  unlockedAt: number;
  context?: string;
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
  completedAt?: number;
}

export interface LevelDefinition {
  level: number;
  title: string;
  xpRequired: number;
  unlocksFeature?: string;
  unlocksFeatures?: string[];
}

export interface PlayerProfile {
  id: string;
  displayName: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  title: string;
  totalTradesExecuted: number;
  scenariosCompleted: number;
  bestScenarioScores: Record<string, number>;
  achievements: UnlockedAchievement[];
  dailyChallenges: DailyChallenge[];
  createdAt: number;
}

export interface LeaderboardEntry {
  playerName: string;
  scenarioId: string;
  score: number;
  grade: string;
  completedAt: number;
}

// ---- Simulation Playback ----
export type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'ended';
export type PlaybackSpeed = 1 | 2 | 5 | 10;

// ---- Stock Fundamentals ----
export type MarketCapCategory = 'Micro' | 'Small' | 'Mid' | 'Large' | 'Mega';

export interface StockFundamentals {
  symbol: string;
  peRatio: number | null;
  forwardPE: number | null;
  eps: number | null;
  marketCap: number | null;
  marketCapCategory: MarketCapCategory | null;
  dividendYield: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  beta: number | null;
  sector: string | null;
  industry: string | null;
  revenueGrowth: number | null;
  profitMargin: number | null;
  debtToEquity: number | null;
  returnOnEquity: number | null;
}

// ---- Scenario Briefing ----
export interface ScenarioBriefing {
  marketContext: string;
  strategyHints: string[];
  watchIndicators: string[];
}

// ---- Coach System ----
export type CoachTriggerType = 'event' | 'portfolio-check' | 'time-based';
export type CoachTone = 'encouraging' | 'warning' | 'tip' | 'celebration';

export interface CoachMessage {
  id: string;
  triggerType: CoachTriggerType;
  triggerCondition: string;
  title: string;
  message: string;
  tone: CoachTone;
}

// ---- Tutorial ----
export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  coachMessage: string;
  highlightArea?: 'symbols' | 'fundamentals' | 'trade-form' | 'positions' | 'portfolio' | 'none';
  action?: 'select-symbol' | 'place-buy' | 'place-sell' | 'observe' | 'none';
  position: 'center' | 'top' | 'bottom-right' | 'left';
}
