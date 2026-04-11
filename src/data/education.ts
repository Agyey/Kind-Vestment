export interface EducationEntry {
  metric: string;
  title: string;
  shortExplain: string;
  longExplain: string;
  proTip: string;
  healthyRange?: string;
}

export const EDUCATION_CONTENT: Record<string, EducationEntry> = {
  peRatio: {
    metric: 'peRatio',
    title: 'P/E Ratio (Price-to-Earnings)',
    shortExplain: 'How much investors pay per dollar of company earnings.',
    longExplain:
      'The P/E ratio divides a stock\'s price by its earnings per share. A P/E of 20 means investors pay $20 for every $1 of annual profit. High P/E stocks are "expensive" but may be growing fast; low P/E stocks are "cheap" but might have problems. Compare P/E within the same sector for the best signal.',
    proTip:
      'In the simulator, look for stocks with P/E ratios below their sector average - they could be undervalued bargains waiting for a catalyst. But beware extremely low P/E stocks; sometimes they are cheap for a very good reason.',
    healthyRange: '15-25 for most sectors; tech stocks often trade higher',
  },
  forwardPE: {
    metric: 'forwardPE',
    title: 'Forward P/E (Estimated Future Earnings)',
    shortExplain: 'P/E ratio based on projected future earnings, not past earnings.',
    longExplain:
      'Forward P/E uses analyst estimates of next year\'s earnings instead of last year\'s actual earnings. If the forward P/E is lower than the trailing P/E, analysts expect earnings to grow. If it\'s higher, they expect earnings to decline. It is a forward-looking indicator of how the market prices growth expectations.',
    proTip:
      'When forward P/E is much lower than trailing P/E, the market expects big earnings growth ahead. This can signal a good entry point if you believe the estimates are realistic.',
    healthyRange: '12-22 for most stocks',
  },
  eps: {
    metric: 'eps',
    title: 'EPS (Earnings Per Share)',
    shortExplain: 'The company\'s profit divided by shares outstanding - profit per share.',
    longExplain:
      'EPS tells you how much profit a company makes for each share of stock. Higher EPS means more profitability. Watch the trend: rising EPS over multiple quarters usually drives stock price higher. Negative EPS means the company is losing money, which is common for high-growth startups but risky for established firms.',
    proTip:
      'Track EPS growth, not just the absolute number. A company growing EPS at 20%+ per year can justify a higher stock price. In scenario mode, compare EPS trends before market crashes - declining EPS often foreshadows trouble.',
    healthyRange: 'Positive and growing; varies widely by company size',
  },
  marketCap: {
    metric: 'marketCap',
    title: 'Market Cap (Company Size)',
    shortExplain: 'Total value of all shares - tells you how big the company is.',
    longExplain:
      'Market capitalization is calculated by multiplying the share price by the number of outstanding shares. It classifies companies into size tiers: Micro (<$300M), Small (<$2B), Mid (<$10B), Large (<$200B), and Mega ($200B+). Larger companies tend to be more stable but grow slower. Smaller companies are riskier but can deliver bigger returns.',
    proTip:
      'Diversifying across market cap sizes is a smart strategy. Large caps are your steady foundation, while a small allocation to mid or small caps can boost returns. In volatile scenarios, large caps tend to hold up better.',
    healthyRange: 'Large-cap ($10B+) for stability; Mid-cap for growth potential',
  },
  dividendYield: {
    metric: 'dividendYield',
    title: 'Dividend Yield',
    shortExplain: 'Annual dividend payment as a percentage of the stock price.',
    longExplain:
      'Dividend yield shows what percentage of the stock price a company pays back to shareholders each year as dividends. A 3% yield means a $100 stock pays $3/year. High yields provide steady income but can sometimes signal a falling stock price (since yield rises when price drops). Stocks with no dividend reinvest all profits into growth.',
    proTip:
      'In bear market scenarios, dividend-paying stocks act as a cushion because you earn income even when prices fall. Companies like JNJ and PG have raised dividends for decades. Reinvesting dividends compounds your returns over time.',
    healthyRange: '1-4% for most dividend stocks; above 6% may be a red flag',
  },
  fiftyTwoWeekRange: {
    metric: 'fiftyTwoWeekRange',
    title: '52-Week High & Low',
    shortExplain: 'The highest and lowest price the stock traded at over the past year.',
    longExplain:
      'The 52-week range shows a stock\'s price boundaries over the last year. A stock trading near its 52-week high suggests strong momentum, while one near its low may be beaten down. Breakouts above the 52-week high often signal continued strength. Hitting new lows can indicate ongoing problems or a potential bargain.',
    proTip:
      'Stocks near their 52-week low during a broad market selloff can be great buying opportunities - the whole market is dragging them down, not company-specific problems. But in a single-stock decline, near the low can mean deeper trouble ahead.',
  },
  beta: {
    metric: 'beta',
    title: 'Beta (Volatility vs. Market)',
    shortExplain: 'How much a stock moves relative to the overall market.',
    longExplain:
      'Beta measures a stock\'s volatility compared to the S&P 500 (beta of 1.0). A beta of 1.5 means the stock moves 50% more than the market - it gains more in rallies but loses more in crashes. A beta below 1.0 means the stock is calmer than average. Negative beta (rare, like gold) means the asset tends to move opposite the market.',
    proTip:
      'In crash scenarios, switch to low-beta stocks and gold (negative beta) to protect your portfolio. In bull runs, high-beta stocks amplify your gains. Managing beta is one of the most powerful tools in your investing toolkit.',
    healthyRange: '0.8-1.2 for balanced risk; <0.5 for defensive; >1.5 for aggressive',
  },
  sector: {
    metric: 'sector',
    title: 'Sector & Industry',
    shortExplain: 'The business category a company belongs to (e.g., Technology, Healthcare).',
    longExplain:
      'Sectors group companies by the type of business they operate. Technology, Healthcare, Financials, Consumer Staples, and Energy are common sectors. Different sectors perform differently in various economic conditions. Tech thrives in growth periods, while Consumer Staples and Healthcare tend to hold up in recessions. Industry is a more specific sub-category within a sector.',
    proTip:
      'Sector diversification is your best defense against scenario-specific risks. In the GFC, financials crashed 80% while gold rallied. During COVID, airlines fell while Zoom soared. Never put all your money in one sector.',
  },
  revenueGrowth: {
    metric: 'revenueGrowth',
    title: 'Revenue Growth',
    shortExplain: 'How fast the company\'s total sales are growing year-over-year.',
    longExplain:
      'Revenue growth shows the percentage increase in a company\'s sales compared to the same period last year. Positive revenue growth means the company is selling more. High revenue growth (20%+) is typical of fast-growing tech companies. Negative revenue growth can signal declining demand. Revenue growth alone does not mean profitability - a company can grow revenue while still losing money.',
    proTip:
      'Revenue growth is the lifeblood of growth stocks. Companies like Amazon and Tesla were valued on revenue growth long before they became profitable. But be cautious - revenue growth without a path to profitability can lead to painful crashes, as the dot-com bust showed.',
    healthyRange: '5-15% for mature companies; 20%+ for growth stocks',
  },
  profitMargin: {
    metric: 'profitMargin',
    title: 'Profit Margin',
    shortExplain: 'What percentage of revenue becomes actual profit.',
    longExplain:
      'Profit margin is net income divided by revenue, expressed as a percentage. A 20% profit margin means the company keeps $0.20 of every $1 in sales as profit. Higher margins mean the company is more efficient at turning revenue into profit. Margins vary hugely by industry: software companies often have 30%+ margins, while retailers may have 2-5%.',
    proTip:
      'Expanding profit margins are a bullish signal - the company is becoming more efficient. Compressing margins often precede earnings misses. Compare margins within the same industry, not across sectors.',
    healthyRange: '10-20% for most industries; 25%+ for software/tech',
  },
  debtToEquity: {
    metric: 'debtToEquity',
    title: 'Debt-to-Equity Ratio',
    shortExplain: 'How much a company relies on borrowed money versus its own capital.',
    longExplain:
      'The debt-to-equity ratio compares a company\'s total debt to its shareholders\' equity. A ratio of 1.0 means equal debt and equity. Higher ratios mean more leverage - this amplifies both gains and losses. In good times, debt-fueled growth boosts returns. In downturns, heavy debt can lead to bankruptcy. Banks naturally have high D/E ratios.',
    proTip:
      'In crisis scenarios like the GFC, companies with low debt-to-equity ratios survive while heavily leveraged ones collapse. Before a crash, reduce exposure to high-debt companies. After the bottom, they can offer explosive recovery returns.',
    healthyRange: '0.3-1.5 for most sectors; banks are naturally higher',
  },
  returnOnEquity: {
    metric: 'returnOnEquity',
    title: 'ROE (Return on Equity)',
    shortExplain: 'How effectively a company uses shareholder money to generate profit.',
    longExplain:
      'ROE measures net income as a percentage of shareholders\' equity. An ROE of 20% means the company generates $0.20 of profit for every $1 of equity. Consistently high ROE indicates excellent management and a strong competitive advantage. Warren Buffett famously looks for companies with ROE above 15% sustained over many years.',
    proTip:
      'Stocks with consistently high ROE (15%+) tend to outperform over the long run. In the simulator, these are your "quality" picks. They may not be the flashiest, but they compound wealth reliably.',
    healthyRange: '15-25% is excellent; above 30% is exceptional',
  },
  volume: {
    metric: 'volume',
    title: 'Trading Volume',
    shortExplain: 'The number of shares traded in a given period.',
    longExplain:
      'Volume represents how many shares change hands during a trading period. High volume confirms price moves - a rally on heavy volume is more trustworthy than one on thin volume. Volume spikes often occur around news events, earnings reports, or market panics. Low volume can mean a stock is illiquid and harder to buy or sell at desired prices.',
    proTip:
      'Watch for volume surges during scenario events. When a major headline drops and volume explodes, it usually means the "smart money" is making big moves. Follow the volume, not just the price.',
  },
  sharpeRatio: {
    metric: 'sharpeRatio',
    title: 'Sharpe Ratio (Risk-Adjusted Return)',
    shortExplain: 'How much return you earn per unit of risk taken.',
    longExplain:
      'The Sharpe ratio measures your portfolio\'s excess return (above the risk-free rate) divided by its volatility. A Sharpe of 1.0 means you earned one unit of return per unit of risk. Above 1.0 is good, above 2.0 is excellent. It rewards consistent, smooth returns over volatile boom-and-bust performance. This is a key component of your scenario score.',
    proTip:
      'The Sharpe ratio heavily influences your scenario grade. To maximize it, avoid wild portfolio swings. Diversify, use low-beta assets as ballast, and avoid panic selling at the bottom. Steady and diversified beats swinging for the fences.',
    healthyRange: 'Above 1.0 is good; above 2.0 is excellent',
  },
  maxDrawdown: {
    metric: 'maxDrawdown',
    title: 'Maximum Drawdown',
    shortExplain: 'The largest peak-to-trough drop in your portfolio value.',
    longExplain:
      'Max drawdown measures the biggest percentage decline from a peak to a subsequent trough in your portfolio value. A 30% max drawdown means at your worst point, you were down 30% from your highest balance. Professional fund managers consider max drawdown one of the most important risk metrics. It answers the question: how bad can it get?',
    proTip:
      'Keeping max drawdown low is critical for high scenario scores. Use stop-loss thinking: if a position drops 10-15%, consider reducing it. Diversification across uncorrelated assets (stocks + bonds + gold) is the best way to limit drawdowns.',
    healthyRange: 'Below 20% is manageable; above 30% is painful',
  },
  diversification: {
    metric: 'diversification',
    title: 'Diversification Score',
    shortExplain: 'How well-spread your investments are across different assets.',
    longExplain:
      'Diversification measures how your portfolio is distributed across different stocks, sectors, and asset types. A fully diversified portfolio spreads risk so that no single position can devastate your returns. The classic advice is "don\'t put all your eggs in one basket." In the simulator, your diversification score is based on the number of positions and how evenly weighted they are.',
    proTip:
      'Aim for at least 3-5 positions across different sectors. In crash scenarios, add uncorrelated assets like gold (GLD) or bonds (TLT) to offset stock losses. Even 10-20% in defensive assets can dramatically improve your diversification score and reduce max drawdown.',
  },
};
