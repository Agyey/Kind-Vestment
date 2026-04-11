// E4-S03: Achievement Engine — evaluates context against all achievement conditions

import { ACHIEVEMENTS } from '@/data/achievements';

export interface AchievementContext {
  totalTrades: number;
  portfolioValue: number;
  portfolioReturnPercent: number;
  positions: { symbol: string; quantity: number; unrealizedPnLPercent: number; marketValue: number; assetType: string }[];
  scenariosCompleted: string[];
  scenarioGrades: Record<string, string>;
  lessonsCompleted: number;
  quizzesPerfect: number;
  glossaryTermsLookedUp: number;
  aiQuestionsAsked: number;
  duelsWon: number;
  followers: number;
  level: number;
  currentStreak: number;
  dailyChallengesCompleted: number;
  limitOrdersFilled: number;
  stopLossesSet: number;
  shortSells: number;
  optionTrades: number;
  largestTradeValue: number;
  uniqueSymbolsTraded: number;
  consecutiveProfitTrades: number;
  sessionsTradeCount: number;
  certificatesEarned: number;
  researchArticlesRead: number;
  indicatorsUsed: string[];
  tutorialCompleted: boolean;
  unlockedAchievements: string[];
  // hidden triggers
  hasExactly69Shares: boolean;
  is100PercentOneStock: boolean;
  soldWithin1Min: boolean;
  isFriday13th: boolean;
  portfolioLost50Percent: boolean;
  boughtOnDip10: boolean;
  heldThrough20PctLossToProfit: boolean;
}

type AchievementChecker = (ctx: AchievementContext) => boolean;

// ---- Condition map: achievement ID -> checker function ----
const CONDITIONS: Record<string, AchievementChecker> = {
  // Trading
  'first-trade': (ctx) => ctx.totalTrades >= 1,
  'ten-trades': (ctx) => ctx.totalTrades >= 10,
  'fifty-trades': (ctx) => ctx.totalTrades >= 50,
  'hundred-trades': (ctx) => ctx.totalTrades >= 100,
  'five-hundred-trades': (ctx) => ctx.totalTrades >= 500,
  'first-limit-order': (ctx) => ctx.limitOrdersFilled >= 1,
  'limit-order-pro': (ctx) => ctx.limitOrdersFilled >= 10,
  'first-stop-loss': (ctx) => ctx.stopLossesSet >= 1,
  'first-short': (ctx) => ctx.shortSells >= 1,
  'first-option': (ctx) => ctx.optionTrades >= 1,
  'big-trade-1k': (ctx) => ctx.largestTradeValue >= 1000,
  'big-trade-10k': (ctx) => ctx.largestTradeValue >= 10000,
  'big-trade-100k': (ctx) => ctx.largestTradeValue >= 100000,
  'marathon-trader': (ctx) => ctx.sessionsTradeCount >= 10,
  'diverse-trader': (ctx) => ctx.uniqueSymbolsTraded >= 10,
  'profit-streak-3': (ctx) => ctx.consecutiveProfitTrades >= 3,
  'profit-streak-5': (ctx) => ctx.consecutiveProfitTrades >= 5,
  'profit-streak-10': (ctx) => ctx.consecutiveProfitTrades >= 10,

  // Scenario
  'first-scenario': (ctx) => ctx.scenariosCompleted.length >= 1,
  'perfect-score': (ctx) => Object.values(ctx.scenarioGrades).some((g) => g === 'S'),
  's-grade-hard': (ctx) => {
    // Would need scenario difficulty info; simplified check
    return Object.values(ctx.scenarioGrades).some((g) => g === 'S');
  },
  'all-scenarios': (ctx) => ctx.scenariosCompleted.length >= 15,
  'triple-a': (ctx) => {
    const good = Object.values(ctx.scenarioGrades).filter((g) => g === 'S' || g === 'A');
    return good.length >= 3;
  },

  // Portfolio
  'hundred-k': (ctx) => ctx.portfolioValue >= 100000,
  'quarter-million': (ctx) => ctx.portfolioValue >= 250000,
  'half-million': (ctx) => ctx.portfolioValue >= 500000,
  'millionaire': (ctx) => ctx.portfolioValue >= 1000000,
  'return-10': (ctx) => ctx.portfolioReturnPercent >= 10,
  'return-25': (ctx) => ctx.portfolioReturnPercent >= 25,
  'return-50': (ctx) => ctx.portfolioReturnPercent >= 50,
  'return-100': (ctx) => ctx.portfolioReturnPercent >= 100,
  'diversification-king': (ctx) => {
    const types = new Set(ctx.positions.map((p) => p.assetType));
    return types.size >= 5;
  },
  'single-stock-millionaire': (ctx) => ctx.positions.some((p) => p.marketValue >= 500000),
  'ten-positions': (ctx) => ctx.positions.length >= 10,
  'all-green': (ctx) => ctx.positions.length > 0 && ctx.positions.every((p) => p.unrealizedPnLPercent > 0),
  'diamond-hands': (ctx) => ctx.heldThrough20PctLossToProfit,

  // Social
  'first-follow': (ctx) => ctx.followers >= 0, // Placeholder — actual follow tracking needed
  'ten-followers': (ctx) => ctx.followers >= 10,
  'fifty-followers': (ctx) => ctx.followers >= 50,
  'first-duel-win': (ctx) => ctx.duelsWon >= 1,
  'ten-duel-wins': (ctx) => ctx.duelsWon >= 10,

  // Education
  'first-lesson': (ctx) => ctx.lessonsCompleted >= 1,
  'ten-lessons': (ctx) => ctx.lessonsCompleted >= 10,
  'thirty-lessons': (ctx) => ctx.lessonsCompleted >= 30,
  'sixty-lessons': (ctx) => ctx.lessonsCompleted >= 60,
  'quiz-master': (ctx) => ctx.quizzesPerfect >= 5,
  'glossary-explorer': (ctx) => ctx.glossaryTermsLookedUp >= 50,
  'ai-chat-10': (ctx) => ctx.aiQuestionsAsked >= 10,
  'certificate-earned': (ctx) => ctx.certificatesEarned >= 1,
  'tutorial-complete': (ctx) => ctx.tutorialCompleted,
  'indicator-learner': (ctx) => ctx.indicatorsUsed.length >= 5,

  // Milestones
  'level-5': (ctx) => ctx.level >= 5,
  'level-10': (ctx) => ctx.level >= 10,
  'level-15': (ctx) => ctx.level >= 15,
  'level-20': (ctx) => ctx.level >= 20,
  'level-25': (ctx) => ctx.level >= 25,
  'daily-3': (ctx) => ctx.dailyChallengesCompleted >= 3,
  'daily-7': (ctx) => ctx.dailyChallengesCompleted >= 7,
  'daily-30': (ctx) => ctx.dailyChallengesCompleted >= 30,
  'streak-7': (ctx) => ctx.currentStreak >= 7,
  'streak-30': (ctx) => ctx.currentStreak >= 30,
  'streak-100': (ctx) => ctx.currentStreak >= 100,

  // Hidden
  'yolo': (ctx) => ctx.is100PercentOneStock,
  'nice': (ctx) => ctx.hasExactly69Shares,
  'paperhands': (ctx) => ctx.soldWithin1Min,
  'friday-13th': (ctx) => ctx.isFriday13th,
  'paper-loss': (ctx) => ctx.portfolioLost50Percent,
  'buy-the-dip': (ctx) => ctx.boughtOnDip10,
  'diamond-hands-hidden': (ctx) => ctx.heldThrough20PctLossToProfit,
};

/**
 * Evaluate all achievements against the current context.
 * Returns an array of newly unlocked achievement IDs
 * (those that pass condition checks and are not already unlocked).
 */
export function evaluateAchievements(context: AchievementContext): string[] {
  const newlyUnlocked: string[] = [];

  for (const achievement of ACHIEVEMENTS) {
    // Skip already unlocked
    if (context.unlockedAchievements.includes(achievement.id)) continue;

    // Check condition
    const checker = CONDITIONS[achievement.id];
    if (!checker) continue; // No condition defined — skip

    try {
      if (checker(context)) {
        newlyUnlocked.push(achievement.id);
      }
    } catch {
      // Silently skip evaluation errors
    }
  }

  return newlyUnlocked;
}

/**
 * Get an achievement definition by ID.
 */
export function getAchievementById(id: string) {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
