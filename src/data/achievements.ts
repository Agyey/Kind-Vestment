import { AchievementDefinition } from '@/types';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  // ============================================================
  // TRADING (25)
  // ============================================================
  { id: 'first-trade', title: 'First Steps', description: 'Execute your first trade', icon: '\uD83C\uDFAF', category: 'trading', rarity: 'common', xpReward: 25 },
  { id: 'ten-trades', title: 'Getting Started', description: 'Execute 10 trades', icon: '\uD83D\uDCCA', category: 'trading', rarity: 'common', xpReward: 50 },
  { id: 'fifty-trades', title: 'Active Trader', description: 'Execute 50 trades', icon: '\u26A1', category: 'trading', rarity: 'uncommon', xpReward: 100 },
  { id: 'hundred-trades', title: 'Trading Machine', description: 'Execute 100 trades', icon: '\uD83E\uDD16', category: 'trading', rarity: 'rare', xpReward: 200 },
  { id: 'five-hundred-trades', title: 'Market Veteran', description: 'Execute 500 trades', icon: '\uD83C\uDF1F', category: 'trading', rarity: 'epic', xpReward: 400 },
  { id: 'first-limit-order', title: 'Limit Master', description: 'Successfully fill your first limit order', icon: '\uD83C\uDFAF', category: 'trading', rarity: 'common', xpReward: 30 },
  { id: 'limit-order-pro', title: 'Limit Order Pro', description: 'Successfully fill 10 limit orders', icon: '\uD83C\uDFAF', category: 'trading', rarity: 'uncommon', xpReward: 100 },
  { id: 'first-stop-loss', title: 'Safety Net', description: 'Set your first stop-loss order', icon: '\uD83D\uDEE1\uFE0F', category: 'trading', rarity: 'common', xpReward: 30 },
  { id: 'first-short', title: 'Bear Mode', description: 'Execute your first short sell', icon: '\uD83D\uDC3B', category: 'trading', rarity: 'uncommon', xpReward: 75 },
  { id: 'first-option', title: 'Options Explorer', description: 'Execute your first options trade', icon: '\uD83D\uDCDC', category: 'trading', rarity: 'rare', xpReward: 150 },
  { id: 'big-trade-1k', title: '$1K Big Shot', description: 'Execute a single trade worth $1,000+', icon: '\uD83D\uDCB5', category: 'trading', rarity: 'common', xpReward: 40 },
  { id: 'big-trade-10k', title: '$10K Whale Trade', description: 'Execute a single trade worth $10,000+', icon: '\uD83D\uDCB0', category: 'trading', rarity: 'uncommon', xpReward: 100 },
  { id: 'big-trade-100k', title: '$100K Power Move', description: 'Execute a single trade worth $100,000+', icon: '\uD83D\uDC8E', category: 'trading', rarity: 'rare', xpReward: 250 },
  { id: 'fastest-fill', title: 'Quick Draw', description: 'Fill an order within 1 second of the scenario day opening', icon: '\u23F1\uFE0F', category: 'trading', rarity: 'uncommon', xpReward: 75 },
  { id: 'night-trader', title: 'Night Owl', description: 'Execute trades in after-hours or pre-market sessions', icon: '\uD83C\uDF19', category: 'trading', rarity: 'uncommon', xpReward: 50 },
  { id: 'marathon-trader', title: 'Marathon Trader', description: 'Execute 10 trades in a single session', icon: '\uD83C\uDFC3', category: 'trading', rarity: 'uncommon', xpReward: 75 },
  { id: 'diverse-trader', title: 'Jack of All Trades', description: 'Trade 10 different symbols', icon: '\uD83C\uDF10', category: 'trading', rarity: 'uncommon', xpReward: 80 },
  { id: 'buy-dip-master', title: 'Buy the Dip Pro', description: 'Buy when a stock is down 10%+ and profit', icon: '\uD83D\uDED2', category: 'trading', rarity: 'rare', xpReward: 150 },
  { id: 'profit-streak-3', title: 'Hat Trick', description: 'Make 3 consecutive profitable trades', icon: '\uD83C\uDFA9', category: 'trading', rarity: 'common', xpReward: 50 },
  { id: 'profit-streak-5', title: 'Hot Streak', description: 'Make 5 consecutive profitable trades', icon: '\uD83D\uDD25', category: 'trading', rarity: 'rare', xpReward: 200 },
  { id: 'profit-streak-10', title: 'On Fire', description: 'Make 10 consecutive profitable trades', icon: '\u2604\uFE0F', category: 'trading', rarity: 'epic', xpReward: 400 },
  { id: 'round-trip', title: 'Round Trip', description: 'Buy and sell the same stock within 5 minutes', icon: '\uD83D\uDD04', category: 'trading', rarity: 'common', xpReward: 30 },
  { id: 'multi-asset', title: 'Asset Collector', description: 'Trade stocks, ETFs, and commodities in one session', icon: '\uD83D\uDCE6', category: 'trading', rarity: 'uncommon', xpReward: 80 },
  { id: 'bracket-user', title: 'Bracket Builder', description: 'Use a bracket order with take-profit and stop-loss', icon: '\uD83D\uDD27', category: 'trading', rarity: 'uncommon', xpReward: 60 },
  { id: 'trailing-stop-user', title: 'Trail Blazer', description: 'Use a trailing stop order', icon: '\uD83E\uDDED', category: 'trading', rarity: 'uncommon', xpReward: 60 },

  // ============================================================
  // SCENARIO (20)
  // ============================================================
  { id: 'first-scenario', title: 'Scenario Rookie', description: 'Complete your first scenario', icon: '\uD83C\uDFC1', category: 'scenario', rarity: 'common', xpReward: 50 },
  { id: 'survived-2008', title: 'Survived 2008', description: 'Complete the Great Financial Crisis with grade B or better', icon: '\uD83D\uDEE1\uFE0F', category: 'scenario', rarity: 'epic', xpReward: 500 },
  { id: 'pandemic-trader', title: 'Pandemic Trader', description: 'Complete the COVID Crash scenario with grade A or better', icon: '\uD83D\uDE37', category: 'scenario', rarity: 'rare', xpReward: 300 },
  { id: 'bull-rider', title: 'Bull Rider', description: 'Achieve 50%+ returns in any Easy scenario', icon: '\uD83D\uDC02', category: 'scenario', rarity: 'uncommon', xpReward: 150 },
  { id: 'crash-master', title: 'Crash Master', description: 'Complete all Hard scenarios with grade B or better', icon: '\uD83D\uDC8E', category: 'scenario', rarity: 'legendary', xpReward: 1000 },
  { id: 'perfect-score', title: 'Perfect Score', description: 'Get an S grade on any scenario', icon: '\u2B50', category: 'scenario', rarity: 'epic', xpReward: 500 },
  { id: 'all-scenarios', title: 'Completionist', description: 'Complete every scenario at least once', icon: '\uD83C\uDFC6', category: 'scenario', rarity: 'legendary', xpReward: 1000 },
  { id: 's-grade-hard', title: 'Absolute Legend', description: 'Get an S grade on a Hard scenario', icon: '\uD83C\uDF1F', category: 'scenario', rarity: 'legendary', xpReward: 1500 },
  { id: 'all-easy', title: 'Easy Street', description: 'Complete all Easy scenarios', icon: '\uD83C\uDF43', category: 'scenario', rarity: 'uncommon', xpReward: 150 },
  { id: 'all-medium', title: 'Middle Ground', description: 'Complete all Medium scenarios', icon: '\uD83C\uDF0A', category: 'scenario', rarity: 'rare', xpReward: 300 },
  { id: 'all-hard', title: 'Hardened Investor', description: 'Complete all Hard scenarios', icon: '\uD83D\uDCA5', category: 'scenario', rarity: 'epic', xpReward: 500 },
  { id: 'speedrun', title: 'Speed Runner', description: 'Complete a scenario in under 5 minutes real time', icon: '\u23F1\uFE0F', category: 'scenario', rarity: 'rare', xpReward: 200 },
  { id: 'scenario-replay', title: 'Second Chance', description: 'Replay a scenario and improve your grade', icon: '\uD83D\uDD04', category: 'scenario', rarity: 'common', xpReward: 50 },
  { id: 'dot-com-survivor', title: 'Dot-Com Survivor', description: 'Complete the Dot-Com Bubble scenario', icon: '\uD83D\uDCBB', category: 'scenario', rarity: 'rare', xpReward: 200 },
  { id: 'flash-crash-hero', title: 'Flash Crash Hero', description: 'Profit during the Flash Crash scenario', icon: '\u26A1', category: 'scenario', rarity: 'rare', xpReward: 250 },
  { id: 'triple-a', title: 'Triple A', description: 'Get A grade or better on 3 different scenarios', icon: '\uD83C\uDFC5', category: 'scenario', rarity: 'rare', xpReward: 300 },
  { id: 'five-star', title: 'Five Star General', description: 'Get S grade on 5 different scenarios', icon: '\u2B50', category: 'scenario', rarity: 'legendary', xpReward: 1500 },
  { id: 'no-loss-scenario', title: 'Untouchable', description: 'Complete a scenario with zero losing trades', icon: '\uD83D\uDEE1\uFE0F', category: 'scenario', rarity: 'epic', xpReward: 400 },
  { id: 'max-trades-scenario', title: 'Hyperactive', description: 'Execute 50+ trades in a single scenario', icon: '\uD83C\uDF2A\uFE0F', category: 'scenario', rarity: 'rare', xpReward: 150 },
  { id: 'scenario-3-streak', title: 'Scenario Streak', description: 'Complete 3 scenarios in a row with grade B+', icon: '\uD83D\uDD25', category: 'scenario', rarity: 'rare', xpReward: 250 },

  // ============================================================
  // PORTFOLIO (20)
  // ============================================================
  { id: 'hundred-k', title: '$100K Club', description: 'Reach a portfolio value of $100,000', icon: '\uD83D\uDCB0', category: 'portfolio', rarity: 'common', xpReward: 50 },
  { id: 'quarter-million', title: 'Quarter Million', description: 'Reach a portfolio value of $250,000', icon: '\uD83D\uDC8E', category: 'portfolio', rarity: 'uncommon', xpReward: 100 },
  { id: 'half-million', title: 'Half Millionaire', description: 'Reach a portfolio value of $500,000', icon: '\uD83C\uDFE6', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'millionaire', title: 'Millionaire', description: 'Reach a portfolio value of $1,000,000', icon: '\uD83D\uDC51', category: 'portfolio', rarity: 'epic', xpReward: 500 },
  { id: 'return-10', title: 'Double Digits', description: 'Achieve 10% portfolio return', icon: '\uD83D\uDCC8', category: 'portfolio', rarity: 'common', xpReward: 40 },
  { id: 'return-25', title: 'Quarter Back', description: 'Achieve 25% portfolio return', icon: '\uD83D\uDCC8', category: 'portfolio', rarity: 'uncommon', xpReward: 100 },
  { id: 'return-50', title: 'Half and Half', description: 'Achieve 50% portfolio return', icon: '\uD83D\uDE80', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'return-100', title: 'Double Up', description: 'Achieve 100% portfolio return (double your money)', icon: '\uD83D\uDCB0', category: 'portfolio', rarity: 'epic', xpReward: 500 },
  { id: 'diversification-king', title: 'Diversification King', description: 'Hold positions in 5+ different asset types', icon: '\uD83C\uDF10', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'single-stock-millionaire', title: 'Single-Stock Millionaire', description: 'Have one position worth $500K+', icon: '\uD83D\uDCB5', category: 'portfolio', rarity: 'epic', xpReward: 400 },
  { id: 'dividend-collector', title: 'Dividend Collector', description: 'Hold 5 dividend-paying stocks simultaneously', icon: '\uD83C\uDF3E', category: 'portfolio', rarity: 'uncommon', xpReward: 100 },
  { id: 'zero-drawdown', title: 'Steady Ship', description: 'No portfolio drawdown for 30 consecutive days', icon: '\u2693', category: 'portfolio', rarity: 'epic', xpReward: 400 },
  { id: 'diamond-hands', title: 'Diamond Hands', description: 'Hold a losing position for 30+ days that recovers to profit', icon: '\uD83D\uDC8E', category: 'portfolio', rarity: 'epic', xpReward: 300 },
  { id: 'cash-king', title: 'Cash is King', description: 'Hold 50%+ cash while the market drops 10%', icon: '\uD83D\uDCB5', category: 'portfolio', rarity: 'uncommon', xpReward: 100 },
  { id: 'balanced-portfolio', title: 'Perfect Balance', description: 'Hold exactly equal-weight positions (within 2%)', icon: '\u2696\uFE0F', category: 'portfolio', rarity: 'rare', xpReward: 150 },
  { id: 'ten-positions', title: 'Spread Wide', description: 'Hold 10 positions simultaneously', icon: '\uD83D\uDCCA', category: 'portfolio', rarity: 'uncommon', xpReward: 80 },
  { id: 'max-leverage', title: 'Leveraged Up', description: 'Use maximum margin leverage', icon: '\uD83D\uDCC8', category: 'portfolio', rarity: 'rare', xpReward: 100 },
  { id: 'all-green', title: 'All Green', description: 'Have every position in profit simultaneously', icon: '\uD83D\uDFE2', category: 'portfolio', rarity: 'rare', xpReward: 200 },
  { id: 'recovery-artist', title: 'Recovery Artist', description: 'Recover from a 20%+ drawdown to new highs', icon: '\uD83C\uDF08', category: 'portfolio', rarity: 'epic', xpReward: 350 },
  { id: 'conservative-gains', title: 'Slow and Steady', description: 'Achieve 5% return with beta under 0.5', icon: '\uD83D\uDC22', category: 'portfolio', rarity: 'rare', xpReward: 150 },

  // ============================================================
  // SOCIAL (15)
  // ============================================================
  { id: 'first-follow', title: 'Social Butterfly', description: 'Follow your first investor', icon: '\uD83D\uDC65', category: 'social', rarity: 'common', xpReward: 25 },
  { id: 'ten-followers', title: 'Rising Star', description: 'Gain 10 followers', icon: '\u2B50', category: 'social', rarity: 'uncommon', xpReward: 75 },
  { id: 'fifty-followers', title: 'Influencer', description: 'Gain 50 followers', icon: '\uD83D\uDCE3', category: 'social', rarity: 'rare', xpReward: 200 },
  { id: 'first-duel-win', title: 'Duel Victor', description: 'Win your first investment duel', icon: '\u2694\uFE0F', category: 'social', rarity: 'common', xpReward: 50 },
  { id: 'ten-duel-wins', title: 'Duel Champion', description: 'Win 10 investment duels', icon: '\uD83C\uDFC6', category: 'social', rarity: 'rare', xpReward: 200 },
  { id: 'duel-streak-3', title: 'Duel Dominator', description: 'Win 3 duels in a row', icon: '\uD83D\uDD25', category: 'social', rarity: 'uncommon', xpReward: 100 },
  { id: 'league-promotion', title: 'Moving Up', description: 'Get promoted to a higher league', icon: '\uD83D\uDCC8', category: 'social', rarity: 'uncommon', xpReward: 100 },
  { id: 'diamond-league', title: 'Diamond League', description: 'Reach Diamond League', icon: '\uD83D\uDC8E', category: 'social', rarity: 'legendary', xpReward: 1000 },
  { id: 'first-comment', title: 'Conversation Starter', description: 'Post your first comment', icon: '\uD83D\uDCAC', category: 'social', rarity: 'common', xpReward: 15 },
  { id: 'popular-post', title: 'Popular Post', description: 'Get 10 likes on a single post', icon: '\u2764\uFE0F', category: 'social', rarity: 'uncommon', xpReward: 75 },
  { id: 'helpful-tipper', title: 'Helpful Tipper', description: 'Share 5 trade ideas that others copy', icon: '\uD83D\uDCA1', category: 'social', rarity: 'rare', xpReward: 150 },
  { id: 'leaderboard-top-10', title: 'Top 10', description: 'Reach the top 10 on any leaderboard', icon: '\uD83C\uDFC5', category: 'social', rarity: 'rare', xpReward: 200 },
  { id: 'leaderboard-first', title: 'Number One', description: 'Reach #1 on any leaderboard', icon: '\uD83E\uDD47', category: 'social', rarity: 'epic', xpReward: 500 },
  { id: 'team-player', title: 'Team Player', description: 'Join an investment club', icon: '\uD83E\uDD1D', category: 'social', rarity: 'common', xpReward: 30 },
  { id: 'mentor', title: 'Mentor', description: 'Help 3 new investors complete their tutorial', icon: '\uD83C\uDF93', category: 'social', rarity: 'rare', xpReward: 200 },

  // ============================================================
  // EDUCATION (15)
  // ============================================================
  { id: 'first-lesson', title: 'Student', description: 'Complete your first lesson', icon: '\uD83D\uDCD6', category: 'education', rarity: 'common', xpReward: 25 },
  { id: 'ten-lessons', title: 'Eager Learner', description: 'Complete 10 lessons', icon: '\uD83D\uDCDA', category: 'education', rarity: 'uncommon', xpReward: 75 },
  { id: 'thirty-lessons', title: 'Knowledge Seeker', description: 'Complete 30 lessons', icon: '\uD83E\uDDD0', category: 'education', rarity: 'rare', xpReward: 200 },
  { id: 'sixty-lessons', title: 'Scholar', description: 'Complete 60 lessons', icon: '\uD83C\uDF93', category: 'education', rarity: 'epic', xpReward: 400 },
  { id: 'quiz-master', title: 'Quiz Master', description: 'Score 100% on 5 different quizzes', icon: '\uD83E\uDDE0', category: 'education', rarity: 'rare', xpReward: 200 },
  { id: 'glossary-explorer', title: 'Walking Dictionary', description: 'Look up 50 terms in the glossary', icon: '\uD83D\uDCD6', category: 'education', rarity: 'uncommon', xpReward: 75 },
  { id: 'ai-chat-10', title: 'Curious Mind', description: 'Ask 10 questions to the AI assistant', icon: '\uD83E\uDD16', category: 'education', rarity: 'common', xpReward: 40 },
  { id: 'certificate-earned', title: 'Certified', description: 'Earn your first investment certificate', icon: '\uD83D\uDCC4', category: 'education', rarity: 'rare', xpReward: 250 },
  { id: 'research-reader', title: 'Research Reader', description: 'Read 20 research articles', icon: '\uD83D\uDCF0', category: 'education', rarity: 'uncommon', xpReward: 75 },
  { id: 'fundamentals-analyst', title: 'Fundamentals First', description: 'Analyze fundamentals of 15 different stocks', icon: '\uD83D\uDD0D', category: 'education', rarity: 'uncommon', xpReward: 80 },
  { id: 'indicator-learner', title: 'Technical Learner', description: 'Use all 5 technical indicators at least once', icon: '\uD83D\uDCC9', category: 'education', rarity: 'uncommon', xpReward: 60 },
  { id: 'tutorial-complete', title: 'Graduate', description: 'Complete the full tutorial', icon: '\uD83C\uDF93', category: 'education', rarity: 'common', xpReward: 50 },
  { id: 'daily-learner', title: 'Daily Learner', description: 'Complete a lesson 7 days in a row', icon: '\uD83D\uDD25', category: 'education', rarity: 'rare', xpReward: 150 },
  { id: 'all-categories', title: 'Renaissance Investor', description: 'Complete lessons in all education categories', icon: '\uD83C\uDF1F', category: 'education', rarity: 'epic', xpReward: 300 },
  { id: 'note-taker', title: 'Note Taker', description: 'Save 10 trade journal entries', icon: '\uD83D\uDDD2\uFE0F', category: 'education', rarity: 'uncommon', xpReward: 60 },

  // ============================================================
  // MILESTONES (keep existing + add a few)
  // ============================================================
  { id: 'level-5', title: 'Market Analyst', description: 'Reach Level 5', icon: '\uD83D\uDCC8', category: 'milestone', rarity: 'common', xpReward: 50 },
  { id: 'level-10', title: 'Portfolio Manager', description: 'Reach Level 10', icon: '\uD83D\uDCCA', category: 'milestone', rarity: 'uncommon', xpReward: 100 },
  { id: 'level-15', title: 'Fund Manager', description: 'Reach Level 15', icon: '\uD83C\uDFDB\uFE0F', category: 'milestone', rarity: 'rare', xpReward: 200 },
  { id: 'level-20', title: 'Market Maker', description: 'Reach Level 20', icon: '\u26A1', category: 'milestone', rarity: 'epic', xpReward: 500 },
  { id: 'level-25', title: 'Wall Street Legend', description: 'Reach Level 25', icon: '\uD83C\uDF1F', category: 'milestone', rarity: 'legendary', xpReward: 1000 },
  { id: 'daily-3', title: 'Consistent', description: 'Complete 3 daily challenges', icon: '\uD83D\uDCC5', category: 'milestone', rarity: 'common', xpReward: 50 },
  { id: 'daily-7', title: 'Dedicated', description: 'Complete 7 daily challenges', icon: '\uD83D\uDD25', category: 'milestone', rarity: 'uncommon', xpReward: 100 },
  { id: 'daily-30', title: 'Monthly Master', description: 'Complete 30 daily challenges', icon: '\uD83C\uDFC6', category: 'milestone', rarity: 'rare', xpReward: 300 },
  { id: 'streak-7', title: 'Week Warrior', description: 'Maintain a 7-day login streak', icon: '\uD83D\uDD25', category: 'milestone', rarity: 'common', xpReward: 50 },
  { id: 'streak-30', title: 'Monthly Streak', description: 'Maintain a 30-day login streak', icon: '\uD83D\uDD25', category: 'milestone', rarity: 'rare', xpReward: 200 },
  { id: 'streak-100', title: 'Century Streak', description: 'Maintain a 100-day login streak', icon: '\uD83D\uDD25', category: 'milestone', rarity: 'legendary', xpReward: 1000 },

  // ============================================================
  // HIDDEN / EASTER EGGS (10)
  // ============================================================
  { id: 'yolo', title: 'YOLO', description: 'Put 100% of your portfolio into a single position', icon: '\uD83C\uDFB0', category: 'hidden', rarity: 'rare', xpReward: 100 },
  { id: 'nice', title: 'Nice', description: 'Hold exactly 69 shares of any stock', icon: '\uD83D\uDE0F', category: 'hidden', rarity: 'rare', xpReward: 69 },
  { id: 'diamond-hands-hidden', title: 'Diamond Hands (Real)', description: 'Hold through -20% to profit over 30 days', icon: '\uD83D\uDC8E', category: 'hidden', rarity: 'epic', xpReward: 300 },
  { id: 'paperhands', title: 'Paper Hands', description: 'Sell within 1 minute of buying', icon: '\uD83E\uDDBE', category: 'hidden', rarity: 'uncommon', xpReward: 25 },
  { id: 'friday-13th', title: 'Friday the 13th', description: 'Execute a trade on Friday the 13th', icon: '\uD83D\uDE31', category: 'hidden', rarity: 'rare', xpReward: 113 },
  { id: 'paper-loss', title: 'It\'s Just Paper', description: 'Lose 50% of your portfolio value', icon: '\uD83D\uDCC9', category: 'hidden', rarity: 'uncommon', xpReward: 50 },
  { id: 'buy-the-dip', title: 'Buy the Dip', description: 'Buy when a stock is down 10%+ in a scenario', icon: '\uD83D\uDED2', category: 'hidden', rarity: 'uncommon', xpReward: 75 },
  { id: 'midnight-trader', title: 'Midnight Oil', description: 'Be active in the app at exactly midnight', icon: '\uD83C\uDF19', category: 'hidden', rarity: 'rare', xpReward: 50 },
  { id: 'lucky-777', title: 'Lucky Seven', description: 'Have a portfolio value ending in 777', icon: '\uD83C\uDFB0', category: 'hidden', rarity: 'rare', xpReward: 77 },
  { id: 'contrarian', title: 'Contrarian', description: 'Buy stocks that every other player is selling', icon: '\uD83E\uDD14', category: 'hidden', rarity: 'uncommon', xpReward: 100 },
];
