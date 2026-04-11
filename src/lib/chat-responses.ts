// E5-S04: Chat Responses — 100+ Q&A pairs for rule-based AI tutor

export interface ChatQA {
  keywords: string[];
  topic: string;
  question: string;
  answer: string;
}

export const CHAT_QA_PAIRS: ChatQA[] = [
  // ── Stocks & Basics ──
  { keywords: ['what', 'stock'], topic: 'basics', question: 'What is a stock?', answer: 'A stock represents partial ownership in a company. When you buy shares, you own a tiny piece of that business. If the company does well, your shares become more valuable!' },
  { keywords: ['how', 'buy', 'stock'], topic: 'basics', question: 'How do I buy a stock?', answer: 'In the simulator, select a stock symbol, choose your quantity, and click Buy. In real life, you would use a brokerage account. Market orders buy instantly; limit orders let you set your price.' },
  { keywords: ['what', 'share'], topic: 'basics', question: 'What is a share?', answer: 'A share is one unit of ownership in a company. Companies are divided into millions (or billions) of shares. Each share entitles you to a proportional piece of the company\'s profits and assets.' },
  { keywords: ['what', 'dividend'], topic: 'basics', question: 'What is a dividend?', answer: 'A dividend is a cash payment a company makes to its shareholders, usually quarterly. It\'s a way to share profits. Dividend yield tells you what percentage of the stock price is paid out annually.' },
  { keywords: ['what', 'etf'], topic: 'basics', question: 'What is an ETF?', answer: 'An ETF (Exchange-Traded Fund) is a basket of stocks that trades like a single stock. SPY tracks the S&P 500, giving you instant diversification across 500 companies in one purchase.' },
  { keywords: ['what', 'index'], topic: 'basics', question: 'What is a stock index?', answer: 'An index is a benchmark that tracks a group of stocks. The S&P 500 tracks 500 large US companies. The Dow Jones tracks 30 blue chips. The NASDAQ Composite is tech-heavy.' },
  { keywords: ['what', 'ipo'], topic: 'basics', question: 'What is an IPO?', answer: 'An IPO (Initial Public Offering) is when a private company first sells shares to the public. It\'s how companies "go public." IPOs can be exciting but also risky due to limited trading history.' },
  { keywords: ['what', 'market', 'cap'], topic: 'basics', question: 'What is market cap?', answer: 'Market cap = Share Price x Total Shares Outstanding. It tells you the total value of a company. Mega-cap ($200B+) companies like Apple are huge; micro-cap (<$300M) companies are small and risky.' },
  { keywords: ['what', 'bull', 'market'], topic: 'basics', question: 'What is a bull market?', answer: 'A bull market is when stock prices are rising 20%+ from recent lows. Investor confidence is high, the economy is growing, and optimism prevails. The opposite is a bear market (down 20%+).' },
  { keywords: ['what', 'bear', 'market'], topic: 'basics', question: 'What is a bear market?', answer: 'A bear market is when stock prices fall 20% or more from recent highs. They\'re caused by economic recessions, fear, or crises. Historically, bear markets are shorter than bull markets.' },

  // ── Trading ──
  { keywords: ['what', 'market', 'order'], topic: 'trading', question: 'What is a market order?', answer: 'A market order buys or sells at the best available price immediately. It prioritizes speed over price. Use it for liquid stocks where you need quick execution.' },
  { keywords: ['what', 'limit', 'order'], topic: 'trading', question: 'What is a limit order?', answer: 'A limit order sets the maximum price you\'ll pay (buy) or minimum you\'ll accept (sell). It won\'t execute until the stock reaches your price. You get price control but may miss the trade.' },
  { keywords: ['what', 'stop', 'loss'], topic: 'trading', question: 'What is a stop-loss?', answer: 'A stop-loss order automatically sells your stock when it drops to a certain price, limiting your losses. For example, if you buy at $100, setting a stop at $90 caps your loss at 10%.' },
  { keywords: ['what', 'short', 'sell'], topic: 'trading', question: 'What is short selling?', answer: 'Short selling means borrowing shares and selling them, hoping to buy back at a lower price. You profit when stocks go DOWN. Warning: losses are theoretically unlimited if the stock keeps rising!' },
  { keywords: ['what', 'bid', 'ask'], topic: 'trading', question: 'What is bid and ask?', answer: 'The bid is the highest price buyers will pay. The ask is the lowest price sellers will accept. The difference (the spread) is a cost on every trade. Liquid stocks have tiny spreads.' },
  { keywords: ['what', 'volume'], topic: 'trading', question: 'What is trading volume?', answer: 'Volume is how many shares are traded in a period. High volume confirms price moves (the move is real). Low volume moves are less trustworthy. Watch for volume spikes near news events.' },
  { keywords: ['what', 'option'], topic: 'trading', question: 'What are options?', answer: 'Options give you the RIGHT (not obligation) to buy (call) or sell (put) a stock at a set price by a certain date. They cost a "premium" and can amplify gains — but you can lose the entire premium.' },
  { keywords: ['what', 'margin'], topic: 'trading', question: 'What is margin trading?', answer: 'Margin means borrowing money from your broker to buy more stock. 2:1 margin doubles your buying power — and doubles your losses. A margin call forces you to add money or sell at the worst time.' },
  { keywords: ['bracket', 'order'], topic: 'trading', question: 'What is a bracket order?', answer: 'A bracket order sets both a take-profit and stop-loss when you enter a trade. It automatically manages your exit, whether the trade goes well or badly. Great for risk management!' },
  { keywords: ['trailing', 'stop'], topic: 'trading', question: 'What is a trailing stop?', answer: 'A trailing stop follows the stock price up by a set amount or percentage. If the stock drops by that amount from its high, it triggers a sell. It locks in profits while letting winners run.' },

  // ── Technical Analysis ──
  { keywords: ['what', 'p/e', 'ratio'], topic: 'fundamentals', question: 'What is the P/E ratio?', answer: 'P/E ratio = Stock Price / Earnings Per Share. A P/E of 20 means you pay $20 for $1 of annual earnings. High P/E might mean growth expectations; low P/E might mean undervalued or troubled.' },
  { keywords: ['what', 'eps'], topic: 'fundamentals', question: 'What is EPS?', answer: 'EPS (Earnings Per Share) = Net Income / Shares Outstanding. It shows how much profit a company makes per share. Rising EPS typically drives rising stock prices.' },
  { keywords: ['what', 'moving', 'average'], topic: 'technical', question: 'What is a moving average?', answer: 'A moving average smooths price data by averaging closing prices over a period (like 50 or 200 days). When a short MA crosses above a long MA, it\'s a "Golden Cross" — a bullish signal.' },
  { keywords: ['what', 'rsi'], topic: 'technical', question: 'What is RSI?', answer: 'RSI (Relative Strength Index) measures if a stock is overbought or oversold. Above 70 = overbought (might pull back). Below 30 = oversold (might bounce). It oscillates between 0 and 100.' },
  { keywords: ['what', 'macd'], topic: 'technical', question: 'What is MACD?', answer: 'MACD (Moving Average Convergence/Divergence) tracks trend momentum. When the MACD line crosses above the signal line = bullish. Below = bearish. The histogram shows the strength of the signal.' },
  { keywords: ['what', 'bollinger'], topic: 'technical', question: 'What are Bollinger Bands?', answer: 'Bollinger Bands are a volatility indicator: a middle band (20-day MA) with upper and lower bands at 2 standard deviations. When bands squeeze tight, a big move is coming. Touching the bands suggests extremes.' },
  { keywords: ['what', 'support', 'resistance'], topic: 'technical', question: 'What is support and resistance?', answer: 'Support is a price floor where buying kicks in. Resistance is a ceiling where selling dominates. These levels form at past price points and get stronger with each test. Broken support becomes resistance.' },
  { keywords: ['what', 'candlestick'], topic: 'technical', question: 'What are candlestick charts?', answer: 'Candlesticks show Open, High, Low, Close for each period. Green = close > open (price rose). Red = close < open (price fell). Wicks show the extremes. Patterns like Doji and Hammer signal reversals.' },
  { keywords: ['what', 'fibonacci'], topic: 'technical', question: 'What are Fibonacci levels?', answer: 'Fibonacci retracement levels (23.6%, 38.2%, 50%, 61.8%) mark where pullbacks often find support. The 61.8% "golden ratio" is the most important. Draw them from swing high to swing low.' },
  { keywords: ['golden', 'cross'], topic: 'technical', question: 'What is a Golden Cross?', answer: 'A Golden Cross is when the 50-day moving average crosses above the 200-day MA. It\'s a bullish long-term signal. The opposite (Death Cross) is when the 50-day crosses below the 200-day.' },

  // ── Fundamental Analysis ──
  { keywords: ['what', 'revenue'], topic: 'fundamentals', question: 'What is revenue?', answer: 'Revenue is the total money a company earns from its business (the "top line"). It\'s different from profit because it doesn\'t subtract expenses. Growing revenue means the business is selling more.' },
  { keywords: ['what', 'profit', 'margin'], topic: 'fundamentals', question: 'What is profit margin?', answer: 'Profit margin = Net Income / Revenue. A 20% margin means $0.20 of every dollar in sales becomes profit. Higher margins = more efficient business. Compare within the same industry.' },
  { keywords: ['what', 'balance', 'sheet'], topic: 'fundamentals', question: 'What is a balance sheet?', answer: 'A balance sheet shows what a company owns (assets), what it owes (liabilities), and the difference (equity). Assets = Liabilities + Equity. A strong balance sheet has lots of cash and manageable debt.' },
  { keywords: ['what', 'cash', 'flow'], topic: 'fundamentals', question: 'What is cash flow?', answer: 'Cash flow tracks actual money moving in and out. Free Cash Flow (operating cash flow minus capital expenditures) is the cash truly available. A profitable company can still run out of cash!' },
  { keywords: ['what', 'debt', 'equity'], topic: 'fundamentals', question: 'What is debt-to-equity ratio?', answer: 'Debt-to-Equity = Total Debt / Shareholders\' Equity. High D/E means the company relies heavily on borrowed money. In recessions, high-debt companies are most vulnerable to bankruptcy.' },
  { keywords: ['what', 'roe'], topic: 'fundamentals', question: 'What is ROE?', answer: 'ROE (Return on Equity) = Net Income / Shareholders\' Equity. It measures how effectively a company uses your money to generate profits. Above 15% is good; above 25% is excellent.' },
  { keywords: ['what', 'earnings', 'report'], topic: 'fundamentals', question: 'What is an earnings report?', answer: 'Companies release quarterly earnings reports showing revenue, EPS, and guidance. "Beat and raise" (beat estimates + raised outlook) is the best outcome. "Miss and lower" is the worst.' },
  { keywords: ['what', 'forward', 'pe'], topic: 'fundamentals', question: 'What is forward P/E?', answer: 'Forward P/E uses estimated future earnings instead of past earnings. If forward P/E is lower than trailing P/E, analysts expect earnings to grow. It\'s a more forward-looking valuation.' },
  { keywords: ['growth', 'value'], topic: 'fundamentals', question: 'Growth vs value investing?', answer: 'Growth stocks have high P/E and fast revenue growth (think Tesla). Value stocks trade below their worth — low P/E, strong cash flow (think Coca-Cola). Growth leads in booms; value shines in recoveries.' },
  { keywords: ['what', 'beta'], topic: 'fundamentals', question: 'What is beta?', answer: 'Beta measures how much a stock moves relative to the market. Beta 1.5 = 50% more volatile than the S&P 500. Beta 0.5 = half as volatile. In crashes, switch to low-beta and gold (negative beta).' },

  // ── Portfolio Management ──
  { keywords: ['what', 'diversif'], topic: 'portfolio', question: 'What is diversification?', answer: 'Diversification means spreading investments across different stocks, sectors, and asset types. It reduces risk because when one investment drops, others may hold steady or rise. Don\'t put all eggs in one basket!' },
  { keywords: ['what', 'asset', 'allocation'], topic: 'portfolio', question: 'What is asset allocation?', answer: 'Asset allocation is the split between stocks, bonds, and other assets. It determines about 90% of your portfolio\'s risk and return. Younger investors can be more aggressive (more stocks). Near retirement, shift to bonds.' },
  { keywords: ['what', 'rebalance'], topic: 'portfolio', question: 'What is rebalancing?', answer: 'Rebalancing means adjusting your portfolio back to target allocations. If stocks rally and become 80% of your portfolio (target: 60%), sell some stocks and buy bonds. This enforces buy-low, sell-high.' },
  { keywords: ['what', 'dollar', 'cost', 'averag'], topic: 'portfolio', question: 'What is dollar cost averaging?', answer: 'DCA means investing a fixed amount at regular intervals regardless of price. You buy more shares when cheap and fewer when expensive. It removes emotion and timing stress from investing.' },
  { keywords: ['what', 'hedge'], topic: 'portfolio', question: 'What is hedging?', answer: 'Hedging protects your portfolio against losses. Common hedges: put options (insurance against drops), inverse ETFs, and uncorrelated assets like gold. It costs money but limits your worst-case scenario.' },
  { keywords: ['what', 'sharpe'], topic: 'portfolio', question: 'What is the Sharpe ratio?', answer: 'The Sharpe ratio measures return per unit of risk. Formula: (Return - Risk-Free Rate) / Volatility. Above 1.0 is good, above 2.0 is excellent. It rewards consistent returns over volatile swings.' },
  { keywords: ['what', 'drawdown'], topic: 'portfolio', question: 'What is max drawdown?', answer: 'Max drawdown is the largest peak-to-trough decline in your portfolio. A 30% drawdown means at your worst, you were down 30% from your peak. Keeping drawdowns small is critical for long-term success.' },
  { keywords: ['position', 'size'], topic: 'portfolio', question: 'How do I size positions?', answer: 'Position sizing controls risk per trade. A common rule: risk no more than 1-2% of your portfolio per trade. Formula: Shares = (Portfolio x Risk%) / (Entry - Stop Price). This prevents any single trade from devastating you.' },
  { keywords: ['risk', 'manage'], topic: 'portfolio', question: 'How do I manage risk?', answer: 'Key rules: Never risk >2% per trade. Use stop-losses. Diversify (10+ positions, multiple sectors). Don\'t over-concentrate. Remember: a 50% loss requires a 100% gain to recover!' },
  { keywords: ['how', 'start', 'invest'], topic: 'portfolio', question: 'How should I start investing?', answer: 'Start with index funds (SPY, VTI) for instant diversification. Use dollar-cost averaging — invest a fixed amount monthly. Only invest money you can afford to lose. Think long-term (10+ years).' },

  // ── Scenarios & Simulator ──
  { keywords: ['how', 'scenario', 'work'], topic: 'simulator', question: 'How do scenarios work?', answer: 'Scenarios replay historical market events (like the 2008 crash or COVID). You trade in real-time as events unfold. Your score is based on portfolio value, Sharpe ratio, drawdown, and diversification.' },
  { keywords: ['how', 'score', 'scenario'], topic: 'simulator', question: 'How is my scenario score calculated?', answer: 'Your score combines: Final Portfolio Value (40%), Sharpe Ratio (25%), Max Drawdown (20%), and Diversification (15%). S-grade requires top performance across all four. Focus on Sharpe ratio and low drawdown.' },
  { keywords: ['what', 'grade'], topic: 'simulator', question: 'What do the grades mean?', answer: 'Grades from best to worst: S (exceptional, top 5%), A (excellent), B (good), C (average), D (below average), F (poor). Aim for B or higher. S-grade scenarios unlock special achievements!' },
  { keywords: ['tip', 'crash', 'scenario'], topic: 'simulator', question: 'Tips for crash scenarios?', answer: 'In crash scenarios: 1) Hold some cash (don\'t be 100% invested). 2) Buy gold/bonds as hedges. 3) Sell high-beta stocks early. 4) Buy quality stocks at the bottom. 5) Never panic-sell everything.' },
  { keywords: ['tip', 'bull', 'scenario'], topic: 'simulator', question: 'Tips for bull market scenarios?', answer: 'In bull markets: 1) Stay fully invested in growth stocks. 2) Use high-beta stocks to amplify gains. 3) Add momentum stocks (recent winners). 4) Keep some diversification — surprises happen!' },
  { keywords: ['what', 'xp'], topic: 'simulator', question: 'How do I earn XP?', answer: 'XP comes from: trades (10 XP), completed scenarios (50-500 based on difficulty and grade), lessons (30), quizzes (25), daily logins (15), streaks (100-1000), and achievements. Streak multipliers boost all XP!' },
  { keywords: ['what', 'achievement'], topic: 'simulator', question: 'How do achievements work?', answer: 'Achievements unlock when you hit certain milestones: first trade, first S-grade, 100 trades, surviving a crash with profit, and many more. Each gives XP and a badge. There are over 100 to discover!' },
  { keywords: ['what', 'streak'], topic: 'simulator', question: 'How do streaks work?', answer: 'Log in every day to build your streak. 7-day streaks give a 1.25x XP multiplier, 30-day gives 1.5x, and 100-day gives 2x! Streak freezes protect you if you miss a day. Don\'t break the chain!' },
  { keywords: ['what', 'daily', 'challenge'], topic: 'simulator', question: 'What are daily challenges?', answer: 'Daily challenges are tasks that refresh every 24 hours: like executing trades, analyzing specific metrics, or completing lessons. They give bonus XP and keep you engaged every day.' },

  // ── Market Concepts ──
  { keywords: ['what', 'inflation'], topic: 'economy', question: 'What is inflation?', answer: 'Inflation is the gradual increase in prices over time. At 3% inflation, your $100 buys $97 worth of goods next year. This is why investing matters — your savings lose purchasing power if they don\'t grow.' },
  { keywords: ['what', 'interest', 'rate'], topic: 'economy', question: 'How do interest rates affect stocks?', answer: 'When rates rise, borrowing costs increase and bonds become more attractive vs. stocks — so stocks often fall. When rates fall, cheap money flows into stocks and they rise. The Fed controls short-term rates.' },
  { keywords: ['what', 'recession'], topic: 'economy', question: 'What is a recession?', answer: 'A recession is two consecutive quarters of declining GDP. Unemployment rises, spending falls, and stocks drop. Defensive sectors (Utilities, Healthcare) hold up best. Recessions are painful but temporary.' },
  { keywords: ['what', 'gdp'], topic: 'economy', question: 'What is GDP?', answer: 'GDP (Gross Domestic Product) measures the total value of all goods and services produced by a country. Growing GDP = healthy economy. Shrinking GDP = possible recession. Markets watch GDP reports closely.' },
  { keywords: ['what', 'fed', 'federal', 'reserve'], topic: 'economy', question: 'What is the Federal Reserve?', answer: 'The Fed is the US central bank. It controls interest rates and money supply. When the Fed raises rates, stocks often fall. When it cuts rates, stocks often rally. "Don\'t fight the Fed" is a famous saying.' },
  { keywords: ['what', 'yield', 'curve'], topic: 'economy', question: 'What is the yield curve?', answer: 'The yield curve plots bond yields vs. maturities. Normally it slopes up (longer bonds pay more). An inverted curve (short-term pays more) has preceded every recession since 1970. It\'s a powerful warning signal.' },
  { keywords: ['what', 'sector'], topic: 'economy', question: 'What are stock sectors?', answer: 'There are 11 GICS sectors: Technology, Healthcare, Financials, Consumer Discretionary, Communication, Industrials, Staples, Energy, Utilities, Real Estate, Materials. Different sectors lead in different economic phases.' },
  { keywords: ['what', 'correction'], topic: 'economy', question: 'What is a market correction?', answer: 'A correction is a 10-20% drop from recent highs. Corrections happen on average once per year and are normal. A drop of 20%+ is a bear market. Corrections are buying opportunities if the economy is healthy.' },
  { keywords: ['what', 'volatil'], topic: 'economy', question: 'What is volatility?', answer: 'Volatility measures how much prices swing. The VIX ("fear gauge") tracks expected S&P 500 volatility. VIX > 30 = high fear. VIX < 15 = calm. High volatility creates both danger and opportunity.' },
  { keywords: ['what', 'liquidity'], topic: 'economy', question: 'What is liquidity?', answer: 'Liquidity is how easily you can buy or sell without affecting the price. Large stocks like AAPL are very liquid. Small penny stocks are illiquid — you might not find a buyer when you need one.' },

  // ── Strategy ──
  { keywords: ['what', 'momentum'], topic: 'strategy', question: 'What is momentum investing?', answer: 'Momentum investing buys recent winners and sells recent losers. The idea: trends tend to continue. It\'s backed by academic research. The risk: when trends reverse (like in 2009), momentum portfolios can crash hard.' },
  { keywords: ['what', 'mean', 'reversion'], topic: 'strategy', question: 'What is mean reversion?', answer: 'Mean reversion says prices tend to return to their average. If a stock is way above its average (overbought), it may pull back. Way below (oversold), it may bounce. RSI and Bollinger Bands help identify these extremes.' },
  { keywords: ['what', 'pair', 'trade'], topic: 'strategy', question: 'What is pairs trading?', answer: 'Pairs trading goes long one stock and short a similar one. Example: long Coke, short Pepsi. You profit from their relative performance regardless of market direction. It\'s a market-neutral strategy.' },
  { keywords: ['what', 'sector', 'rotation'], topic: 'strategy', question: 'What is sector rotation?', answer: 'Sector rotation shifts investments through sectors based on the economic cycle. Early recovery = Financials. Mid-cycle = Technology. Late cycle = Energy. Recession = Healthcare/Utilities.' },
  { keywords: ['what', 'dca'], topic: 'strategy', question: 'DCA vs lump sum investing?', answer: 'Dollar cost averaging (investing gradually) reduces timing risk. Lump sum (all at once) usually outperforms because markets rise more than fall. DCA is better psychologically; lump sum is better statistically.' },
  { keywords: ['what', 'covered', 'call'], topic: 'strategy', question: 'What is a covered call?', answer: 'A covered call means owning 100 shares and selling a call option against them. You earn premium income but cap your upside. It\'s a popular income strategy for stocks you plan to hold.' },
  { keywords: ['time', 'market'], topic: 'strategy', question: 'Should I time the market?', answer: '"Time in the market beats timing the market." Missing the 10 best days over 20 years can cut returns in half. Stay invested, think long-term, and avoid panic selling during dips.' },
  { keywords: ['diversif', 'how', 'many'], topic: 'strategy', question: 'How many stocks should I own?', answer: 'Research shows 10-15 stocks across different sectors captures most diversification benefits. Fewer is riskier; more is harder to manage. For simplicity, start with a broad index fund plus a few individual picks.' },
  { keywords: ['when', 'sell'], topic: 'strategy', question: 'When should I sell a stock?', answer: 'Sell when: 1) Your thesis no longer holds. 2) Better opportunities exist. 3) Position is too large (rebalance). 4) You need the money. DON\'T sell just because the price dropped — that might be a buying opportunity!' },
  { keywords: ['beginner', 'mistake'], topic: 'strategy', question: 'Common beginner mistakes?', answer: '1) Trading too often. 2) Chasing hot tips. 3) No stop-losses. 4) Panic selling at bottoms. 5) Over-concentrating in one stock. 6) Ignoring fees and taxes. 7) Not thinking long-term. Patience is the ultimate edge!' },

  // ── Vestor & App ──
  { keywords: ['who', 'vestor'], topic: 'app', question: 'Who is Vestor?', answer: 'I\'m Vestor, your friendly investment owl mascot! I\'m here to guide you through the world of investing. Tap me for tips, complete quests to earn my friendship, and remember — wise investors take their time!' },
  { keywords: ['help', 'lost'], topic: 'app', question: 'I\'m lost, help!', answer: 'No worries! Start with the Simulator to practice trading. Check out Scenarios to replay historical events. Visit the Learn section for structured lessons. And I\'m always here to answer questions!' },
  { keywords: ['how', 'level', 'up'], topic: 'app', question: 'How do I level up?', answer: 'Earn XP to level up! Trade stocks (+10 XP), complete scenarios (50-500 XP), finish lessons (+30), ace quizzes (+25), and maintain streaks for multipliers. Higher levels unlock new features like short selling and options.' },
  { keywords: ['what', 'prestige'], topic: 'app', question: 'What is prestige?', answer: 'When you reach Level 25, you can "prestige" — reset to Level 1 but keep all achievements. You earn a unique prestige star badge and a permanent XP boost. Each prestige unlocks exclusive cosmetics!' },
  { keywords: ['what', 'season', 'pass'], topic: 'app', question: 'What is the Season Pass?', answer: 'The Season Pass has 30 levels of rewards earned from all normal XP sources. Rewards include badges, titles, Vestor accessories, and bonus XP. Season 1: Origins runs for 6 months.' },
  { keywords: ['what', 'quest'], topic: 'app', question: 'What are quests?', answer: 'Quests are multi-step chains that guide your journey. Complete "First Steps" to learn basics, "Scenario Master" to conquer scenarios, "Streak Champion" to show dedication, and more. Each quest chain rewards XP and badges!' },
  { keywords: ['what', 'league', 'duel'], topic: 'app', question: 'What are leagues and duels?', answer: 'Leagues let you compete with other investors in ranked tiers. Duels are head-to-head trading competitions. Win duels to earn XP and climb the leaderboard. (Coming in a future update!)' },
  { keywords: ['thank'], topic: 'app', question: 'Thanks!', answer: 'You\'re welcome! Happy investing! Remember, the best investors never stop learning. Come back anytime you have questions. Hoot hoot!' },
  { keywords: ['hello', 'hi', 'hey'], topic: 'app', question: 'Hello!', answer: 'Hey there! I\'m Vestor, your investment owl companion. Ask me anything about stocks, trading, or the simulator. I\'m here to help you become a better investor!' },
  { keywords: ['bye', 'goodbye'], topic: 'app', question: 'Goodbye!', answer: 'See you later! Remember to keep your streak going by logging in tomorrow. Happy investing, and may your portfolio always be green!' },
];

// ── Fuzzy matching ──

function normalizeInput(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s/]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

export function findBestMatch(userInput: string, contextTopic?: string): string {
  const words = normalizeInput(userInput);
  if (words.length === 0) {
    return "I didn't catch that. Could you rephrase your question? I'm best at answering investing and trading questions!";
  }

  let bestMatch: ChatQA | null = null;
  let bestScore = 0;

  for (const qa of CHAT_QA_PAIRS) {
    let score = 0;

    // Keyword matching
    for (const keyword of qa.keywords) {
      const kwLower = keyword.toLowerCase();
      for (const word of words) {
        if (word.includes(kwLower) || kwLower.includes(word)) {
          score += 2;
        }
      }
    }

    // Bonus for context matching
    if (contextTopic && qa.topic === contextTopic) {
      score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = qa;
    }
  }

  if (bestMatch && bestScore >= 2) {
    return bestMatch.answer;
  }

  return "Great question! I don't have a specific answer for that yet, but try checking the glossary or lessons for more info. You can also ask me about stocks, trading, indicators, or portfolio management!";
}

/** Get topic hint based on current page context */
export function getContextTopic(pathname: string): string | undefined {
  if (pathname.includes('simulator')) return 'trading';
  if (pathname.includes('scenario')) return 'simulator';
  if (pathname.includes('learn') || pathname.includes('education')) return 'basics';
  if (pathname.includes('portfolio')) return 'portfolio';
  if (pathname.includes('leaderboard')) return 'simulator';
  return undefined;
}
