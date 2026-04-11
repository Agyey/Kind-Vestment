// E5-S01: Lesson Content System — 60 lessons in 6 modules

export interface LessonContent {
  type: 'text' | 'chart' | 'interactive' | 'example';
  content: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  content: LessonContent[];
  quiz: QuizQuestion[];
}

export interface LessonModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

// ═══════════════════════════════════════════════════════════════
// MODULE 1: Investing Basics
// ═══════════════════════════════════════════════════════════════

const INVESTING_BASICS: Lesson[] = [
  {
    id: 'ib-01', moduleId: 'investing-basics', title: 'What Is a Stock?', description: 'Understand what it means to own a piece of a company.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A stock represents partial ownership in a company. When you buy a share of Apple, you own a tiny fraction of the entire company. Companies sell stock to raise money for growth, and investors buy stock hoping the company will become more valuable over time.' },
      { type: 'example', content: 'If a company has 1,000 shares and you buy 10, you own 1% of that company. If the company is worth $1 million, your shares are worth $10,000.' },
      { type: 'text', content: 'Stocks are traded on exchanges like the NYSE and NASDAQ. Prices change every second based on supply and demand — how many people want to buy vs. sell.' },
      { type: 'interactive', content: 'Think about a company you use every day. Would you want to own a piece of it? Consider what makes a company valuable: its products, customers, and ability to grow.' },
    ],
    quiz: [
      { question: 'What does owning a stock represent?', options: ['A loan to a company', 'Partial ownership of a company', 'A guaranteed return', 'A contract to work for the company'], correctIndex: 1, explanation: 'A stock represents partial ownership in a company. You literally own a small piece of the business.' },
      { question: 'Where are most stocks traded?', options: ['Banks', 'Stock exchanges', 'Government offices', 'Shopping malls'], correctIndex: 1, explanation: 'Stocks are traded on stock exchanges like the NYSE and NASDAQ, where buyers and sellers are matched electronically.' },
      { question: 'What causes stock prices to change?', options: ['Government regulations only', 'Supply and demand', 'The CEO decides', 'They change once per year'], correctIndex: 1, explanation: 'Stock prices change based on supply and demand — how many people want to buy vs. sell at any given moment.' },
    ],
  },
  {
    id: 'ib-02', moduleId: 'investing-basics', title: 'How Markets Work', description: 'Learn the basics of stock market mechanics.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The stock market is a marketplace where buyers and sellers trade shares. For every transaction, there must be a buyer AND a seller who agree on a price. The market acts as a matchmaker.' },
      { type: 'text', content: 'Markets have "makers" — firms that always offer to buy and sell, providing liquidity. This ensures you can almost always trade when you want to.' },
      { type: 'example', content: 'Imagine an auction house. The "bid" is the highest price a buyer will pay. The "ask" is the lowest price a seller will accept. When they meet, a trade happens.' },
    ],
    quiz: [
      { question: 'What needs to happen for a stock trade to occur?', options: ['A buyer and seller must agree on a price', 'The government must approve it', 'The CEO must sign off', 'Only buyers are needed'], correctIndex: 0, explanation: 'Every trade requires both a willing buyer and a willing seller who agree on a price.' },
      { question: 'What is a market maker?', options: ['A company that builds stock exchanges', 'A firm that always offers to buy and sell, providing liquidity', 'An investor who only buys', 'A government regulator'], correctIndex: 1, explanation: 'Market makers are firms that always stand ready to buy and sell shares, ensuring the market stays liquid.' },
      { question: 'What is the "bid" price?', options: ['The price the seller wants', 'The highest price a buyer will pay', 'The average of all prices', 'The opening price'], correctIndex: 1, explanation: 'The bid is the highest price a buyer is currently willing to pay for a stock.' },
    ],
  },
  {
    id: 'ib-03', moduleId: 'investing-basics', title: 'Reading a Stock Quote', description: 'Decode the numbers you see next to every stock.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A stock quote shows you key information at a glance: the current price, daily change (in dollars and percent), volume, market cap, P/E ratio, and the 52-week high and low.' },
      { type: 'chart', content: 'Stock quote example: AAPL — $185.50 +2.30 (+1.26%) | Volume: 52M | Market Cap: $2.9T | P/E: 31.2' },
      { type: 'text', content: 'The change tells you how the stock has moved today. Green/positive means the price is higher than yesterday\'s close. Red/negative means it dropped.' },
    ],
    quiz: [
      { question: 'If a stock shows "+1.26%", what does that mean?', options: ['It dropped 1.26% today', 'It rose 1.26% from yesterday\'s close', 'Its total return this year is 1.26%', 'It pays a 1.26% dividend'], correctIndex: 1, explanation: 'The percentage change shows how much the stock has moved compared to the previous day\'s closing price.' },
      { question: 'What does "Volume: 52M" mean?', options: ['The stock is worth $52 million', '52 million shares were traded', 'There are 52 million shares total', 'The stock moved 52 million dollars'], correctIndex: 1, explanation: 'Volume shows the number of shares traded during the period — in this case, 52 million shares changed hands.' },
      { question: 'What is market cap?', options: ['Maximum stock price', 'Total value of all shares combined', 'The cap on daily price movement', 'Trading volume limit'], correctIndex: 1, explanation: 'Market capitalization is the total value of all outstanding shares: share price times number of shares.' },
    ],
  },
  {
    id: 'ib-04', moduleId: 'investing-basics', title: 'Understanding Price Changes', description: 'Why do stock prices go up and down?', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Stock prices move based on expectations about a company\'s future earnings. Good news (strong earnings, new products) drives prices up. Bad news (missed targets, lawsuits) drives prices down.' },
      { type: 'text', content: 'Broader forces also matter: interest rates, economic data, global events, and investor sentiment can move entire markets simultaneously.' },
      { type: 'example', content: 'If Apple announces record iPhone sales, buyers rush in and the price rises. If they announce a major product recall, sellers dominate and the price falls.' },
    ],
    quiz: [
      { question: 'What is the primary driver of stock price changes?', options: ['Random chance', 'Expectations about future earnings', 'The number of employees', 'The company\'s age'], correctIndex: 1, explanation: 'Stock prices fundamentally reflect what investors expect about a company\'s future profitability.' },
      { question: 'What can cause an entire market to drop?', options: ['One company\'s bad earnings', 'Rising interest rates and economic concerns', 'A single investor selling', 'Nothing — markets only go up'], correctIndex: 1, explanation: 'Macro factors like interest rates, recessions, and global events can move all stocks at once.' },
      { question: 'If a company beats earnings expectations, what usually happens?', options: ['Price drops', 'Price stays flat', 'Price tends to rise', 'Trading is halted'], correctIndex: 2, explanation: 'Beating expectations usually leads to a price increase as more investors want to buy.' },
    ],
  },
  {
    id: 'ib-05', moduleId: 'investing-basics', title: 'Market Hours', description: 'When can you trade and what happens after hours?', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'US stock markets are open Monday to Friday, 9:30 AM to 4:00 PM Eastern Time. Pre-market trading starts at 4:00 AM, and after-hours trading runs until 8:00 PM.' },
      { type: 'text', content: 'After-hours trading has lower volume and wider spreads, meaning prices can be more volatile and harder to predict. Most major news hits after the market closes.' },
      { type: 'text', content: 'Markets are closed on weekends and major holidays (New Year\'s Day, Martin Luther King Jr. Day, Presidents Day, Good Friday, Memorial Day, Independence Day, Labor Day, Thanksgiving, and Christmas).' },
    ],
    quiz: [
      { question: 'When do US stock markets open?', options: ['8:00 AM ET', '9:30 AM ET', '10:00 AM ET', '7:00 AM ET'], correctIndex: 1, explanation: 'US stock exchanges open at 9:30 AM Eastern Time, Monday through Friday.' },
      { question: 'What is typically true about after-hours trading?', options: ['Higher volume than regular hours', 'Lower volume and wider spreads', 'Only institutions can trade', 'Prices are locked'], correctIndex: 1, explanation: 'After-hours trading has lower participation, meaning less volume and wider bid-ask spreads.' },
      { question: 'Are markets open on weekends?', options: ['Yes, reduced hours', 'Only on Saturday', 'No, they are closed', 'Only crypto markets'], correctIndex: 2, explanation: 'US stock exchanges are closed on weekends. Crypto markets, however, trade 24/7.' },
    ],
  },
  {
    id: 'ib-06', moduleId: 'investing-basics', title: 'Brokers and Accounts', description: 'How to actually buy and sell stocks.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A broker is a company that executes trades on your behalf. Modern online brokers like Fidelity, Schwab, and Robinhood let you trade from your phone with zero commissions.' },
      { type: 'text', content: 'You\'ll need a brokerage account to trade. Key types include: taxable accounts (most flexible), IRAs (tax-advantaged retirement), and 401(k)s (employer-sponsored retirement).' },
      { type: 'text', content: 'When you place an order through a broker, they route it to an exchange or market maker who fills it. The entire process takes milliseconds.' },
    ],
    quiz: [
      { question: 'What is a broker?', options: ['A stock exchange', 'A company that executes trades for you', 'A type of stock', 'A government agency'], correctIndex: 1, explanation: 'A broker is a firm that acts as an intermediary, executing your buy and sell orders in the market.' },
      { question: 'What is an IRA?', options: ['A type of stock', 'A tax-advantaged retirement account', 'A trading strategy', 'An exchange'], correctIndex: 1, explanation: 'An Individual Retirement Account (IRA) is a tax-advantaged account designed for long-term retirement savings.' },
      { question: 'How long does a typical stock trade take to execute?', options: ['Days', 'Hours', 'Milliseconds', 'Weeks'], correctIndex: 2, explanation: 'Modern electronic trading executes orders in milliseconds, though settlement (transferring ownership) takes one business day (T+1).' },
    ],
  },
  {
    id: 'ib-07', moduleId: 'investing-basics', title: 'Risk vs. Reward', description: 'The fundamental trade-off in all investing.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The most important rule in investing: higher potential returns come with higher risk. Savings accounts are safe but earn little. Stocks can grow 10%+ per year but can also drop 30% in a crash.' },
      { type: 'text', content: 'Risk isn\'t just about losing money — it\'s about volatility (price swings). A stock that jumps between $80 and $120 is riskier than one that stays between $95 and $105, even if both average $100.' },
      { type: 'example', content: 'Government bonds might return 4-5% with minimal risk. Growth stocks might return 15-20% but could lose 40% in a bad year. Your risk tolerance determines the right mix.' },
    ],
    quiz: [
      { question: 'What is the relationship between risk and reward?', options: ['No relationship', 'Higher risk = lower reward', 'Higher risk = higher potential reward', 'Risk always leads to losses'], correctIndex: 2, explanation: 'Generally, investments with higher potential returns also carry higher risk. This is the fundamental trade-off.' },
      { question: 'What does "volatility" measure?', options: ['Total return', 'How much prices swing up and down', 'Company profitability', 'Trading volume'], correctIndex: 1, explanation: 'Volatility measures the magnitude of price fluctuations. Higher volatility means bigger swings, which means more risk.' },
      { question: 'Which is typically the lowest-risk investment?', options: ['Growth stocks', 'Cryptocurrency', 'Government bonds', 'Penny stocks'], correctIndex: 2, explanation: 'Government bonds, especially US Treasury bonds, are among the lowest-risk investments because they are backed by the government.' },
    ],
  },
  {
    id: 'ib-08', moduleId: 'investing-basics', title: 'Inflation and Money', description: 'Why your money loses value over time if you don\'t invest.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Inflation is the gradual increase in prices over time. If inflation is 3% per year, something that costs $100 today will cost $103 next year. Your money buys less over time.' },
      { type: 'text', content: 'This is why investing matters: if your savings earn 1% but inflation is 3%, you\'re actually losing 2% in purchasing power every year. Investing aims to beat inflation.' },
      { type: 'text', content: 'Historically, the stock market has returned about 10% per year on average (before inflation), or about 7% after inflation. This makes stocks one of the best long-term inflation hedges.' },
    ],
    quiz: [
      { question: 'What is inflation?', options: ['Stock prices going up', 'The gradual increase in prices over time', 'Interest rates rising', 'Money supply shrinking'], correctIndex: 1, explanation: 'Inflation is the rate at which the general level of prices for goods and services rises, reducing purchasing power.' },
      { question: 'If inflation is 3% and your savings earn 1%, what happens?', options: ['You gain 4%', 'You lose 2% in purchasing power', 'Nothing changes', 'You gain 1%'], correctIndex: 1, explanation: 'Your real return is 1% - 3% = -2%. Even though your account balance grows, it buys less over time.' },
      { question: 'What has the US stock market averaged historically (before inflation)?', options: ['About 3% per year', 'About 10% per year', 'About 25% per year', 'About 1% per year'], correctIndex: 1, explanation: 'The US stock market has historically returned approximately 10% per year on average, including dividends.' },
    ],
  },
  {
    id: 'ib-09', moduleId: 'investing-basics', title: 'Time in Market vs. Timing', description: 'Why patience beats prediction.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Studies consistently show that "time in the market" beats "timing the market." Missing just the 10 best trading days over 20 years can cut your returns in half.' },
      { type: 'text', content: 'The best days often come right after the worst days. Selling during a crash means you miss the recovery. Legendary investors like Warren Buffett advocate buying and holding.' },
      { type: 'example', content: '$10,000 invested in the S&P 500 in 2000 and held for 20 years would have grown to about $32,000. But if you missed just the 10 best days, it would only be about $16,000.' },
    ],
    quiz: [
      { question: 'What does "time in the market" mean?', options: ['Trading frequently', 'Staying invested for the long term', 'Only trading during market hours', 'Checking prices constantly'], correctIndex: 1, explanation: 'Time in the market means staying invested over long periods rather than trying to predict short-term moves.' },
      { question: 'When do the best trading days often occur?', options: ['At market peaks', 'Right after the worst days', 'On Mondays', 'In December'], correctIndex: 1, explanation: 'Historically, the biggest up days tend to cluster near the biggest down days, often during recoveries from crashes.' },
      { question: 'What happens if you miss the 10 best trading days over 20 years?', options: ['Minimal impact', 'Returns roughly cut in half', 'You lose everything', 'Returns double'], correctIndex: 1, explanation: 'Missing just the 10 best days can dramatically reduce your long-term returns, which is why staying invested matters.' },
    ],
  },
  {
    id: 'ib-10', moduleId: 'investing-basics', title: 'Your First Portfolio', description: 'Putting it all together to start investing.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A portfolio is your collection of investments. A good starter portfolio is diversified — spread across different stocks, sectors, and asset types to reduce risk.' },
      { type: 'text', content: 'Many beginners start with index funds (like SPY or VTI) which give you instant diversification across hundreds of companies. Then you can add individual stocks as you learn more.' },
      { type: 'text', content: 'Key principles: invest regularly (dollar-cost averaging), don\'t put all eggs in one basket, start with what you can afford to lose, and think long-term.' },
      { type: 'interactive', content: 'In the simulator, try building a portfolio with at least 3 different sectors. See how it performs compared to putting everything in one stock.' },
    ],
    quiz: [
      { question: 'What is a portfolio?', options: ['A single stock', 'Your collection of investments', 'A trading strategy', 'A type of account'], correctIndex: 1, explanation: 'A portfolio is your complete collection of investments — stocks, bonds, funds, and any other assets you own.' },
      { question: 'What does an index fund like SPY track?', options: ['One stock', 'The S&P 500 (500 large companies)', 'Only tech stocks', 'Government bonds'], correctIndex: 1, explanation: 'SPY tracks the S&P 500 index, giving you exposure to 500 of the largest US companies in a single purchase.' },
      { question: 'What is dollar-cost averaging?', options: ['Buying everything at once', 'Investing a fixed amount at regular intervals', 'Only buying when prices drop', 'Converting currency'], correctIndex: 1, explanation: 'Dollar-cost averaging means investing a set amount regularly (e.g., $500/month), regardless of price. This smooths out your cost basis over time.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE 2: Trading Fundamentals
// ═══════════════════════════════════════════════════════════════

const TRADING_FUNDAMENTALS: Lesson[] = [
  {
    id: 'tf-01', moduleId: 'trading-fundamentals', title: 'Market Orders', description: 'The simplest way to buy or sell immediately.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'A market order buys or sells at the best available price right now. It prioritizes speed — your order is filled almost instantly, but the exact price isn\'t guaranteed.' },
      { type: 'text', content: 'Market orders are great for liquid stocks (high volume) where the bid-ask spread is small. For thinly traded stocks, you might get a worse price than expected (slippage).' },
      { type: 'example', content: 'You place a market buy for AAPL when the ask is $185.50. Your order fills at $185.50 or very close to it within milliseconds.' },
    ],
    quiz: [
      { question: 'What does a market order prioritize?', options: ['Getting the best price', 'Speed of execution', 'Limiting losses', 'Waiting for a dip'], correctIndex: 1, explanation: 'Market orders prioritize speed — they execute immediately at the best available price.' },
      { question: 'What is slippage?', options: ['A type of order', 'Getting a different price than expected', 'A trading fee', 'When trades fail'], correctIndex: 1, explanation: 'Slippage is the difference between the expected price and the actual fill price, common in low-volume stocks.' },
      { question: 'When are market orders most reliable?', options: ['After hours', 'For liquid, high-volume stocks', 'For penny stocks', 'During market crashes'], correctIndex: 1, explanation: 'Market orders work best for highly liquid stocks where tight bid-ask spreads minimize slippage.' },
    ],
  },
  {
    id: 'tf-02', moduleId: 'trading-fundamentals', title: 'Limit Orders', description: 'Set your price and wait for the market to come to you.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A limit order sets the maximum price you\'ll pay (buy) or minimum price you\'ll accept (sell). Your order only executes at your specified price or better.' },
      { type: 'text', content: 'Limit buy orders are placed below the current price. Limit sell orders are placed above. If the price never reaches your limit, the order stays open until it expires or you cancel it.' },
      { type: 'example', content: 'AAPL is at $185. You set a limit buy at $180. If AAPL drops to $180, your order fills. If it never reaches $180, the order stays unfilled.' },
    ],
    quiz: [
      { question: 'What does a limit buy order do?', options: ['Buys immediately at market price', 'Buys only at your specified price or lower', 'Buys at the highest available price', 'Sells at a set price'], correctIndex: 1, explanation: 'A limit buy order will only execute at your specified price or lower, giving you price control.' },
      { question: 'What happens if the price never reaches your limit?', options: ['It fills at market price', 'The order stays unfilled', 'You lose money', 'It automatically adjusts'], correctIndex: 1, explanation: 'If the market price never reaches your limit, the order remains open until it expires or you cancel it.' },
      { question: 'Where do you typically set a limit buy?', options: ['Above current price', 'At current price', 'Below current price', 'It doesn\'t matter'], correctIndex: 2, explanation: 'Limit buy orders are set below the current price — you want to buy at a discount if the price drops.' },
    ],
  },
  {
    id: 'tf-03', moduleId: 'trading-fundamentals', title: 'Stop Orders', description: 'Protect your positions with automatic triggers.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A stop order becomes a market order when the stock hits a specified price (the stop price). Stop-loss orders protect you by automatically selling if a stock drops to your limit.' },
      { type: 'text', content: 'A stop-limit order adds precision: when triggered, it becomes a limit order instead of a market order, giving you price control but risking non-execution in fast-moving markets.' },
      { type: 'example', content: 'You own AAPL at $185. Set a stop-loss at $175. If AAPL drops to $175, your stop triggers and sells automatically, capping your loss at roughly $10/share.' },
    ],
    quiz: [
      { question: 'When does a stop order activate?', options: ['Immediately', 'When the stock hits the stop price', 'At market close', 'After 24 hours'], correctIndex: 1, explanation: 'A stop order sits inactive until the stock price hits your specified stop price, then it triggers.' },
      { question: 'What is the purpose of a stop-loss?', options: ['To maximize gains', 'To limit potential losses', 'To buy more shares', 'To earn dividends'], correctIndex: 1, explanation: 'A stop-loss order automatically sells your position if the price drops to a certain level, capping your downside.' },
      { question: 'What is the risk of a stop-limit vs a regular stop?', options: ['It costs more', 'It might not execute in a fast decline', 'It always loses money', 'There is no risk'], correctIndex: 1, explanation: 'A stop-limit might not fill if the price gaps past your limit, leaving you holding a dropping stock.' },
    ],
  },
  {
    id: 'tf-04', moduleId: 'trading-fundamentals', title: 'Short Selling', description: 'How to profit when prices fall.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Short selling means borrowing shares and selling them, hoping to buy them back cheaper later. You profit from the price going down instead of up.' },
      { type: 'text', content: 'Danger: losses are theoretically unlimited. If you short at $50 and the stock goes to $500, you lose $450/share. This is why short selling requires experience and risk management.' },
      { type: 'example', content: 'You short 100 shares of XYZ at $50. If it drops to $40, you buy back and profit $10/share ($1,000). If it rises to $60, you lose $10/share ($1,000).' },
    ],
    quiz: [
      { question: 'How do you profit from short selling?', options: ['The stock going up', 'The stock going down', 'Dividends', 'Holding long-term'], correctIndex: 1, explanation: 'Short sellers profit when the stock price falls. They sell borrowed shares high and buy them back low.' },
      { question: 'What is the maximum loss on a short position?', options: ['The amount you invested', 'Double your investment', 'Theoretically unlimited', 'Zero'], correctIndex: 2, explanation: 'Since a stock can rise infinitely, short-selling losses are theoretically unlimited.' },
      { question: 'What must you do before short selling?', options: ['Own the stock', 'Borrow shares from a broker', 'Get SEC approval', 'Pay a special tax'], correctIndex: 1, explanation: 'To short sell, you must borrow shares from your broker, then sell them on the open market.' },
    ],
  },
  {
    id: 'tf-05', moduleId: 'trading-fundamentals', title: 'Options Basics', description: 'Understanding calls, puts, and derivatives.', difficulty: 'intermediate', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'An option gives you the RIGHT (not obligation) to buy or sell a stock at a set price by a certain date. Call options = right to buy. Put options = right to sell.' },
      { type: 'text', content: 'Options cost a "premium" to buy. If the stock doesn\'t move in your favor by expiration, you lose only the premium. This makes options a way to leverage your capital.' },
      { type: 'example', content: 'AAPL is at $185. A $190 call expiring in 30 days costs $3. If AAPL goes to $200, your option is worth $10 (a 233% gain on your $3 investment).' },
    ],
    quiz: [
      { question: 'What does a call option give you?', options: ['The obligation to buy', 'The right to buy at a set price', 'The obligation to sell', 'A guaranteed profit'], correctIndex: 1, explanation: 'A call option gives you the right, but not the obligation, to buy a stock at a predetermined strike price.' },
      { question: 'What is the most you can lose buying an option?', options: ['The full stock price', 'Unlimited', 'The premium you paid', 'Nothing'], correctIndex: 2, explanation: 'As an option buyer, the most you can lose is the premium you paid for the option.' },
      { question: 'What is a put option?', options: ['Right to buy', 'Right to sell at a set price', 'Obligation to buy', 'A type of bond'], correctIndex: 1, explanation: 'A put option gives you the right to sell a stock at a predetermined price, profiting when the stock falls.' },
    ],
  },
  {
    id: 'tf-06', moduleId: 'trading-fundamentals', title: 'Reading Charts', description: 'The visual language of price action.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Price charts show how a stock\'s price changes over time. The most common type is the candlestick chart, where each "candle" shows the open, high, low, and close for a period.' },
      { type: 'chart', content: 'A green/white candle means the close was higher than the open (price went up). A red/black candle means the close was lower than the open (price went down).' },
      { type: 'text', content: 'The "wicks" or "shadows" on top and bottom of each candle show the highest and lowest prices reached during that period.' },
    ],
    quiz: [
      { question: 'What does a green candlestick indicate?', options: ['Price went down', 'Price went up (close > open)', 'No change', 'High volume'], correctIndex: 1, explanation: 'A green candle means the closing price was higher than the opening price — the stock went up during that period.' },
      { question: 'What do the "wicks" on a candlestick show?', options: ['Volume', 'The high and low of the period', 'Moving averages', 'Trading hours'], correctIndex: 1, explanation: 'Wicks (or shadows) extend above and below the candle body, showing the highest and lowest prices reached.' },
      { question: 'What four values does a candlestick show?', options: ['Open, High, Low, Close', 'Bid, Ask, Volume, Price', 'Buy, Sell, Hold, Wait', 'High, Low, Average, Median'], correctIndex: 0, explanation: 'Each candlestick displays four data points: open, high, low, and close (OHLC).' },
    ],
  },
  {
    id: 'tf-07', moduleId: 'trading-fundamentals', title: 'Volume Analysis', description: 'Why the number of shares traded matters.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'Volume is the total number of shares traded in a given period. High volume confirms price moves — a rally on heavy volume is more trustworthy than one on thin volume.' },
      { type: 'text', content: 'Volume spikes often signal important events: earnings reports, news, or institutional buying/selling. Declining volume during a trend can signal the trend is weakening.' },
      { type: 'example', content: 'AAPL usually trades 50M shares/day. If it rallies 5% on 150M shares, that\'s a strong signal. If it rallies 5% on 10M shares, it might not last.' },
    ],
    quiz: [
      { question: 'What does high volume during a price rally suggest?', options: ['The move is weak', 'Strong conviction behind the move', 'The stock is overpriced', 'Nothing useful'], correctIndex: 1, explanation: 'High volume during a price move shows strong participation and conviction, making the move more reliable.' },
      { question: 'What might declining volume during an uptrend indicate?', options: ['The trend is strengthening', 'The trend may be weakening', 'More buyers are coming', 'Nothing'], correctIndex: 1, explanation: 'Declining volume during a trend suggests fewer participants, which could foreshadow a reversal.' },
      { question: 'What can cause volume spikes?', options: ['Holidays', 'Earnings reports and major news', 'Time of year', 'Market closures'], correctIndex: 1, explanation: 'Volume spikes often coincide with earnings reports, major news events, or large institutional trades.' },
    ],
  },
  {
    id: 'tf-08', moduleId: 'trading-fundamentals', title: 'Bid-Ask Spread', description: 'The hidden cost in every trade.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'The bid is the highest price buyers will pay. The ask is the lowest price sellers will accept. The difference between them is the spread, which is a cost you pay on every trade.' },
      { type: 'text', content: 'Liquid stocks (AAPL, MSFT) have tiny spreads (pennies). Illiquid stocks or options can have wide spreads (dollars), significantly increasing your trading costs.' },
      { type: 'example', content: 'If the bid is $50.00 and the ask is $50.05, the spread is $0.05. If you buy at $50.05 and immediately sell, you lose $0.05/share to the spread.' },
    ],
    quiz: [
      { question: 'What is the bid-ask spread?', options: ['A type of order', 'The difference between the highest buy and lowest sell price', 'A trading fee', 'The daily price range'], correctIndex: 1, explanation: 'The spread is the gap between what buyers offer (bid) and what sellers want (ask).' },
      { question: 'Which stocks typically have the tightest spreads?', options: ['Penny stocks', 'Highly liquid, large-cap stocks', 'After-hours stocks', 'Foreign stocks'], correctIndex: 1, explanation: 'Large, heavily traded stocks have the tightest spreads because there are many buyers and sellers competing.' },
      { question: 'Why does the spread matter to traders?', options: ['It doesn\'t matter', 'It\'s an implicit cost on every trade', 'It determines dividends', 'It affects the company'], correctIndex: 1, explanation: 'The spread is a real cost: you buy at the higher ask and sell at the lower bid, losing the difference.' },
    ],
  },
  {
    id: 'tf-09', moduleId: 'trading-fundamentals', title: 'Order Book', description: 'See the supply and demand behind every stock.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The order book shows all pending buy and sell orders at every price level. The left side shows bids (buy orders) and the right shows asks (sell orders).' },
      { type: 'text', content: 'Large orders at certain price levels create "walls" that can act as support (buy walls) or resistance (sell walls). These levels are where supply and demand concentrate.' },
      { type: 'text', content: 'The order book gives insight into near-term price direction. Heavy bids below suggest support. Heavy asks above suggest resistance.' },
    ],
    quiz: [
      { question: 'What does the order book show?', options: ['Historical prices', 'All pending buy and sell orders', 'Company financials', 'Analyst ratings'], correctIndex: 1, explanation: 'The order book displays all resting (unfilled) buy and sell orders at various price levels.' },
      { question: 'What is a "buy wall"?', options: ['A physical wall at the exchange', 'A large cluster of buy orders at one price', 'A regulation on buying', 'A type of chart pattern'], correctIndex: 1, explanation: 'A buy wall is a large volume of buy orders at a specific price level, creating potential price support.' },
      { question: 'What can heavy sell orders above the current price indicate?', options: ['Support', 'Resistance — it may be hard to break above that price', 'Bullish sentiment', 'Low volume'], correctIndex: 1, explanation: 'Concentrated sell orders above the current price act as resistance, potentially blocking upward movement.' },
    ],
  },
  {
    id: 'tf-10', moduleId: 'trading-fundamentals', title: 'Trade Execution', description: 'What happens between clicking Buy and owning shares.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'When you place an order, your broker routes it to the best available venue — a stock exchange, dark pool, or market maker. The goal is "best execution" (best price and speed).' },
      { type: 'text', content: 'Settlement is the process of officially transferring shares and money. In the US, most trades settle T+1 (one business day after the trade).' },
      { type: 'text', content: 'Payment for Order Flow (PFOF) is how some brokers earn money: they route your orders to market makers who pay for the privilege. This is controversial but currently legal.' },
    ],
    quiz: [
      { question: 'What does T+1 settlement mean?', options: ['Trade plus one dollar fee', 'Shares transfer one business day after the trade', 'You can only trade once per day', 'The trade is delayed one second'], correctIndex: 1, explanation: 'T+1 means the trade officially settles one business day after execution.' },
      { question: 'What is "best execution"?', options: ['Fastest trade only', 'The obligation to get the best overall result for the customer', 'Cheapest broker', 'Largest trade size'], correctIndex: 1, explanation: 'Best execution is the broker\'s duty to seek the best combination of price, speed, and likelihood of execution.' },
      { question: 'What is Payment for Order Flow?', options: ['A trading fee you pay', 'Market makers pay brokers for routing orders to them', 'A government tax', 'A type of dividend'], correctIndex: 1, explanation: 'PFOF is when market makers pay brokers for the right to execute customer orders, helping fund commission-free trading.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE 3: Technical Analysis
// ═══════════════════════════════════════════════════════════════

const TECHNICAL_ANALYSIS: Lesson[] = [
  {
    id: 'ta-01', moduleId: 'technical-analysis', title: 'Candlestick Patterns', description: 'Read the story candles tell about price action.', difficulty: 'intermediate', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'Candlestick patterns are formations of one or more candles that signal potential reversals or continuations. They were developed by Japanese rice traders centuries ago.' },
      { type: 'chart', content: 'Key single-candle patterns: Doji (indecision — tiny body), Hammer (bullish reversal — long lower wick), Shooting Star (bearish reversal — long upper wick).' },
      { type: 'text', content: 'Multi-candle patterns include Engulfing (reversal signal), Morning/Evening Star (3-candle reversal), and Three White Soldiers/Black Crows (strong trend continuation).' },
      { type: 'interactive', content: 'Look at the chart and try to identify doji and hammer patterns. These often appear at turning points.' },
    ],
    quiz: [
      { question: 'What does a Doji candle indicate?', options: ['Strong buying', 'Strong selling', 'Indecision between buyers and sellers', 'High volume'], correctIndex: 2, explanation: 'A Doji has nearly equal open and close prices, showing neither buyers nor sellers dominated — a sign of indecision.' },
      { question: 'What does a Hammer pattern suggest?', options: ['Bearish reversal', 'Potential bullish reversal', 'Continuation', 'Nothing'], correctIndex: 1, explanation: 'A Hammer appears in downtrends with a long lower wick, showing sellers pushed price down but buyers fought back — bullish reversal signal.' },
      { question: 'What is a Bullish Engulfing pattern?', options: ['One small red candle followed by a larger green candle that covers it', 'Two green candles', 'One large red candle', 'Three doji in a row'], correctIndex: 0, explanation: 'A Bullish Engulfing is a small red candle followed by a larger green candle whose body completely covers the prior body.' },
    ],
  },
  {
    id: 'ta-02', moduleId: 'technical-analysis', title: 'Support and Resistance', description: 'Price levels where the market tends to reverse.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Support is a price level where buying interest is strong enough to prevent further decline. Resistance is where selling pressure stops prices from rising further.' },
      { type: 'text', content: 'These levels are based on past price action — areas where the stock previously bounced or stalled. The more times a level is tested, the stronger it becomes.' },
      { type: 'text', content: 'When support breaks, it often becomes resistance (and vice versa). This "polarity switch" is one of the most reliable concepts in technical analysis.' },
    ],
    quiz: [
      { question: 'What is a support level?', options: ['Where sellers dominate', 'A price floor where buying prevents further decline', 'The highest price ever', 'Where volume is highest'], correctIndex: 1, explanation: 'Support is a price level where buying demand is strong enough to stop or reverse a decline.' },
      { question: 'What often happens when support breaks?', options: ['It disappears', 'It can become resistance', 'Price always recovers', 'Volume drops to zero'], correctIndex: 1, explanation: 'When support breaks, it often flips to become a resistance level — the "polarity switch" principle.' },
      { question: 'How is a support/resistance level strengthened?', options: ['By being tested more times', 'By one large trade', 'By analyst opinions', 'By dividends'], correctIndex: 0, explanation: 'The more times a price level is tested and holds, the more significant it becomes as support or resistance.' },
    ],
  },
  {
    id: 'ta-03', moduleId: 'technical-analysis', title: 'Trend Lines', description: 'Draw lines to identify market direction.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A trend line connects two or more price points and projects direction. An uptrend line connects rising lows. A downtrend line connects falling highs.' },
      { type: 'text', content: 'Valid trend lines need at least 2-3 touches. The more touches without breaking, the more significant the trend line becomes. A break of the trend line signals a potential reversal.' },
      { type: 'interactive', content: 'Use the drawing tools to connect at least two swing lows in an uptrend. This is your support trend line.' },
    ],
    quiz: [
      { question: 'How do you draw an uptrend line?', options: ['Connect the highs', 'Connect the rising lows', 'Draw horizontally', 'Connect random points'], correctIndex: 1, explanation: 'An uptrend line is drawn by connecting progressively higher lows — each low is higher than the previous one.' },
      { question: 'How many touches make a trend line valid?', options: ['1', 'At least 2-3', 'Exactly 5', '10 or more'], correctIndex: 1, explanation: 'A trend line needs at least 2 points to draw and 3 touches to confirm its significance.' },
      { question: 'What does a break of an uptrend line suggest?', options: ['Trend acceleration', 'Potential trend reversal to the downside', 'Higher volume', 'Nothing important'], correctIndex: 1, explanation: 'Breaking an uptrend line suggests the pattern of higher lows may be over, possibly signaling a bearish reversal.' },
    ],
  },
  {
    id: 'ta-04', moduleId: 'technical-analysis', title: 'Moving Averages', description: 'Smooth out noise to see the real trend.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A moving average (MA) calculates the average closing price over a set period, creating a smooth line. The 50-day and 200-day MAs are the most widely watched.' },
      { type: 'text', content: 'When a shorter MA crosses above a longer MA, it\'s called a "Golden Cross" (bullish). When it crosses below, it\'s a "Death Cross" (bearish).' },
      { type: 'example', content: 'If the 50-day MA crosses above the 200-day MA, institutions often start buying. This Golden Cross has historically preceded rallies.' },
    ],
    quiz: [
      { question: 'What does a moving average do?', options: ['Predicts exact future prices', 'Smooths price data to show the trend', 'Shows volume', 'Measures volatility'], correctIndex: 1, explanation: 'Moving averages smooth out price noise by averaging closing prices over a period, revealing the underlying trend.' },
      { question: 'What is a Golden Cross?', options: ['50-day MA crosses below 200-day MA', '50-day MA crosses above 200-day MA', 'Price hits all-time high', 'Volume doubles'], correctIndex: 1, explanation: 'A Golden Cross occurs when the shorter-term 50-day MA crosses above the longer-term 200-day MA — a bullish signal.' },
      { question: 'Which MA is considered more significant for long-term trends?', options: ['5-day MA', '20-day MA', '200-day MA', '3-day MA'], correctIndex: 2, explanation: 'The 200-day moving average is the most widely watched long-term trend indicator used by institutions.' },
    ],
  },
  {
    id: 'ta-05', moduleId: 'technical-analysis', title: 'RSI Explained', description: 'Measure if a stock is overbought or oversold.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The Relative Strength Index (RSI) oscillates between 0 and 100. Above 70 = overbought (may be due for a pullback). Below 30 = oversold (may be due for a bounce).' },
      { type: 'text', content: 'RSI measures the speed and magnitude of recent price changes. It uses a 14-period lookback by default. Divergences between RSI and price can signal reversals.' },
      { type: 'chart', content: 'Watch for RSI divergence: if price makes new highs but RSI doesn\'t, buying momentum is weakening — bearish divergence.' },
    ],
    quiz: [
      { question: 'What RSI reading suggests a stock is overbought?', options: ['Below 30', 'Between 40-60', 'Above 70', 'Exactly 50'], correctIndex: 2, explanation: 'RSI above 70 indicates overbought conditions — the stock may have risen too fast and could pull back.' },
      { question: 'What is RSI divergence?', options: ['RSI equals zero', 'Price and RSI move in opposite directions', 'RSI stays flat', 'High volume'], correctIndex: 1, explanation: 'Divergence occurs when price makes new highs/lows but RSI doesn\'t confirm, suggesting momentum is fading.' },
      { question: 'What is the default RSI lookback period?', options: ['7 periods', '14 periods', '50 periods', '200 periods'], correctIndex: 1, explanation: 'The standard RSI calculation uses 14 periods, though traders may adjust this for different timeframes.' },
    ],
  },
  {
    id: 'ta-06', moduleId: 'technical-analysis', title: 'MACD Explained', description: 'Track trend strength and momentum changes.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'MACD (Moving Average Convergence/Divergence) shows the relationship between two moving averages. It consists of the MACD line, signal line, and histogram.' },
      { type: 'text', content: 'When the MACD line crosses above the signal line, it\'s a bullish signal. When it crosses below, it\'s bearish. The histogram shows the distance between the two lines.' },
      { type: 'text', content: 'MACD works best for identifying trend direction and momentum. It lags behind price (it\'s based on MAs), so use it for confirmation rather than prediction.' },
    ],
    quiz: [
      { question: 'What does MACD stand for?', options: ['Market Average Change Direction', 'Moving Average Convergence/Divergence', 'Multiple Asset Comparison Data', 'Market Analysis Charting Diagram'], correctIndex: 1, explanation: 'MACD stands for Moving Average Convergence/Divergence, tracking two exponential moving averages.' },
      { question: 'What is a bullish MACD signal?', options: ['MACD line crosses below signal line', 'MACD line crosses above signal line', 'Histogram reaches zero', 'Both lines go flat'], correctIndex: 1, explanation: 'When the MACD line crosses above the signal line, it generates a bullish crossover signal.' },
      { question: 'What does the MACD histogram show?', options: ['Volume', 'Price change', 'Distance between MACD and signal lines', 'Number of trades'], correctIndex: 2, explanation: 'The histogram visualizes the gap between the MACD line and signal line — wider bars mean stronger momentum.' },
    ],
  },
  {
    id: 'ta-07', moduleId: 'technical-analysis', title: 'Bollinger Bands', description: 'Measure volatility and identify extremes.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Bollinger Bands consist of a middle band (20-day SMA) and upper/lower bands set 2 standard deviations away. They expand when volatility increases and contract when it decreases.' },
      { type: 'text', content: 'Prices touching the upper band suggest the stock may be overextended. Touching the lower band suggests it may be oversold. The "squeeze" (bands narrowing) often precedes a big move.' },
      { type: 'example', content: 'When bands tighten dramatically (a "squeeze"), a breakout is likely. The direction of the breakout determines whether to buy or sell.' },
    ],
    quiz: [
      { question: 'What do Bollinger Bands measure?', options: ['Volume', 'Trend direction', 'Volatility relative to a moving average', 'Market cap'], correctIndex: 2, explanation: 'Bollinger Bands measure volatility by plotting standard deviations above and below a moving average.' },
      { question: 'What is a "Bollinger Squeeze"?', options: ['Bands widening', 'Bands narrowing, signaling an incoming big move', 'Price hitting the upper band', 'Volume spike'], correctIndex: 1, explanation: 'A squeeze occurs when the bands contract tightly, indicating low volatility — often a precursor to a significant price move.' },
      { question: 'How many standard deviations are the default bands?', options: ['1', '2', '3', '0.5'], correctIndex: 1, explanation: 'Standard Bollinger Bands are set at 2 standard deviations from the 20-period moving average.' },
    ],
  },
  {
    id: 'ta-08', moduleId: 'technical-analysis', title: 'Chart Patterns', description: 'Recognize recurring formations that signal breakouts.', difficulty: 'intermediate', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'Chart patterns are recognizable shapes that form on price charts and tend to resolve in predictable ways. They are categorized as reversal patterns or continuation patterns.' },
      { type: 'text', content: 'Key reversal patterns: Head and Shoulders (bearish), Double Top/Bottom (reversal), Inverse Head and Shoulders (bullish). Key continuation patterns: Flags, Pennants, Triangles.' },
      { type: 'chart', content: 'A Head and Shoulders pattern has three peaks with the middle one highest. A break below the "neckline" (support connecting the lows) confirms the bearish reversal.' },
    ],
    quiz: [
      { question: 'What does a Head and Shoulders pattern suggest?', options: ['Bullish continuation', 'Bearish reversal', 'Bullish reversal', 'No direction'], correctIndex: 1, explanation: 'Head and Shoulders is a bearish reversal pattern with three peaks — left shoulder, head (highest), and right shoulder.' },
      { question: 'What type of pattern is a Flag?', options: ['Reversal', 'Continuation', 'Neither', 'Indecision'], correctIndex: 1, explanation: 'A Flag is a continuation pattern — a brief pause or consolidation within a strong trend before the trend resumes.' },
      { question: 'What is a Double Bottom pattern?', options: ['Two peaks followed by a decline', 'Two troughs at similar levels followed by a rally', 'Two sideways days', 'A flat market'], correctIndex: 1, explanation: 'A Double Bottom forms when price tests a support level twice, creating a "W" shape — a bullish reversal signal.' },
    ],
  },
  {
    id: 'ta-09', moduleId: 'technical-analysis', title: 'Fibonacci Levels', description: 'Use mathematical ratios to find key price levels.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Fibonacci retracement levels (23.6%, 38.2%, 50%, 61.8%, 78.6%) mark where price often pulls back before continuing a trend. They\'re drawn from a swing high to a swing low (or vice versa).' },
      { type: 'text', content: 'The 61.8% level is the "golden ratio" and is considered the most important. Traders watch these levels for potential entries during pullbacks in a strong trend.' },
      { type: 'text', content: 'Fibonacci extensions (127.2%, 161.8%, 261.8%) project potential price targets beyond the original move. They help set take-profit levels.' },
    ],
    quiz: [
      { question: 'What is the "golden ratio" Fibonacci level?', options: ['23.6%', '38.2%', '50%', '61.8%'], correctIndex: 3, explanation: 'The 61.8% level, derived from the golden ratio, is considered the most significant Fibonacci retracement level.' },
      { question: 'How are Fibonacci retracements drawn?', options: ['From left to right always', 'From a swing high to a swing low (or vice versa)', 'From the 200-day MA', 'Randomly'], correctIndex: 1, explanation: 'Fibonacci retracements are drawn from a significant swing high to a significant swing low (or vice versa) to map key pullback levels.' },
      { question: 'What are Fibonacci extensions used for?', options: ['Measuring volume', 'Projecting price targets beyond the original move', 'Setting stop-losses only', 'Calculating dividends'], correctIndex: 1, explanation: 'Extensions project where price might go beyond the original swing, helping traders set profit targets.' },
    ],
  },
  {
    id: 'ta-10', moduleId: 'technical-analysis', title: 'Building a Strategy', description: 'Combine tools into a personal trading system.', difficulty: 'advanced', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'A trading strategy combines multiple indicators to generate buy/sell signals. No single indicator is reliable alone — use 2-3 confirming signals before entering a trade.' },
      { type: 'text', content: 'A good system defines: entry rules (when to buy), exit rules (when to sell — both take-profit and stop-loss), position sizing (how much to risk), and the markets/timeframes you trade.' },
      { type: 'example', content: 'Example strategy: Buy when price is above 200 MA (uptrend), RSI drops below 30 then bounces back (oversold bounce), and MACD crosses bullish. Stop-loss: 2% below entry.' },
      { type: 'interactive', content: 'Design your own strategy using at least 2 indicators. Test it on different scenarios to see how it performs.' },
    ],
    quiz: [
      { question: 'Why should you use multiple indicators?', options: ['More is always better', 'To confirm signals and reduce false triggers', 'Because one indicator is never right', 'For decoration'], correctIndex: 1, explanation: 'Using 2-3 indicators together provides confirmation — when multiple signals agree, the trade is more likely to succeed.' },
      { question: 'What should a complete trading strategy define?', options: ['Only entry rules', 'Entry, exit, and position sizing rules', 'Just the stock to trade', 'Only stop-loss levels'], correctIndex: 1, explanation: 'A complete strategy needs entry rules, exit rules (take-profit and stop-loss), and position sizing guidelines.' },
      { question: 'What is position sizing?', options: ['The number of indicators used', 'How much capital to risk on each trade', 'The size of your monitor', 'The number of trades per day'], correctIndex: 1, explanation: 'Position sizing determines how many shares or what dollar amount to commit to each trade based on your risk tolerance.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE 4: Fundamental Analysis
// ═══════════════════════════════════════════════════════════════

const FUNDAMENTAL_ANALYSIS: Lesson[] = [
  {
    id: 'fa-01', moduleId: 'fundamental-analysis', title: 'P/E Ratio', description: 'The most common valuation metric explained.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The Price-to-Earnings (P/E) ratio divides a stock\'s price by its earnings per share. A P/E of 20 means investors pay $20 for every $1 of annual profit.' },
      { type: 'text', content: 'High P/E = investors expect high growth (or the stock is overpriced). Low P/E = the stock may be undervalued (or has problems). Always compare P/E within the same sector.' },
      { type: 'example', content: 'Tech stocks often trade at P/E 30-50 because of high growth expectations. Utilities trade at P/E 15-20 because growth is slower but more stable.' },
    ],
    quiz: [
      { question: 'How is P/E ratio calculated?', options: ['Earnings / Price', 'Price / Earnings per share', 'Price x Earnings', 'Revenue / Price'], correctIndex: 1, explanation: 'P/E ratio = Stock Price / Earnings Per Share. It tells you how much you pay per dollar of earnings.' },
      { question: 'A tech stock with P/E of 40 is always overpriced. True or false?', options: ['True', 'False — it depends on growth expectations', 'True — anything over 20 is overpriced', 'It depends on the stock name'], correctIndex: 1, explanation: 'A high P/E can be justified by high growth expectations. Fast-growing companies naturally have higher P/E ratios.' },
      { question: 'What should you compare P/E against?', options: ['All stocks everywhere', 'Companies in the same sector', 'Only the S&P 500', 'Bonds'], correctIndex: 1, explanation: 'P/E is most meaningful when compared to sector peers, since different industries have different typical valuations.' },
    ],
  },
  {
    id: 'fa-02', moduleId: 'fundamental-analysis', title: 'Earnings Per Share (EPS)', description: 'Measure a company\'s profitability per share.', difficulty: 'intermediate', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'EPS = Net Income / Outstanding Shares. It tells you how much profit a company earns for each share of stock. Higher EPS = more profitable on a per-share basis.' },
      { type: 'text', content: 'EPS growth is a critical metric. Companies that consistently grow EPS tend to see rising stock prices. Quarterly earnings reports compare actual EPS to analyst estimates.' },
      { type: 'text', content: 'An "earnings beat" (actual > estimated) usually boosts the stock. An "earnings miss" (actual < estimated) usually drops it, sometimes dramatically.' },
    ],
    quiz: [
      { question: 'What does EPS measure?', options: ['Total company profit', 'Profit per share of stock', 'Revenue growth', 'Share count'], correctIndex: 1, explanation: 'EPS divides net income by shares outstanding, showing profit attributable to each share.' },
      { question: 'What typically happens when a company beats EPS estimates?', options: ['Stock drops', 'Stock tends to rise', 'Nothing happens', 'Trading is halted'], correctIndex: 1, explanation: 'Beating analyst EPS estimates is generally positive and tends to push the stock price higher.' },
      { question: 'Why is EPS growth more important than absolute EPS?', options: ['It isn\'t', 'Growing EPS drives rising stock prices over time', 'Absolute EPS is always better', 'Growth doesn\'t matter'], correctIndex: 1, explanation: 'EPS growth shows the company is becoming more profitable over time, which drives long-term stock price appreciation.' },
    ],
  },
  {
    id: 'fa-03', moduleId: 'fundamental-analysis', title: 'Market Capitalization', description: 'Categorize companies by size and what it means for investors.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'Market cap = Share Price x Shares Outstanding. It classifies companies: Micro (<$300M), Small ($300M-$2B), Mid ($2B-$10B), Large ($10B-$200B), Mega ($200B+).' },
      { type: 'text', content: 'Large caps offer stability and dividends. Mid caps balance growth and stability. Small caps offer high growth potential but higher risk and volatility.' },
      { type: 'example', content: 'Apple at $3T market cap is mega-cap (very stable). A biotech startup at $500M is small-cap (high risk, high potential reward).' },
    ],
    quiz: [
      { question: 'How is market cap calculated?', options: ['Revenue x Profit', 'Share price x Shares outstanding', 'Assets minus liabilities', 'Annual revenue'], correctIndex: 1, explanation: 'Market capitalization = Current Share Price x Total Number of Outstanding Shares.' },
      { question: 'Which market cap category generally offers the highest growth potential?', options: ['Mega-cap', 'Large-cap', 'Small-cap', 'They\'re all the same'], correctIndex: 2, explanation: 'Small-cap companies offer the highest growth potential, though with correspondingly higher risk and volatility.' },
      { question: 'What is a "mega-cap" company?', options: ['Market cap over $200 billion', 'Market cap over $1 million', 'Market cap over $10 billion', 'Any company on the NYSE'], correctIndex: 0, explanation: 'Mega-cap companies have market capitalizations exceeding $200 billion — the largest public companies.' },
    ],
  },
  {
    id: 'fa-04', moduleId: 'fundamental-analysis', title: 'Revenue and Profit', description: 'The top line and bottom line of business.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'Revenue (top line) is total money coming in from sales. Profit (bottom line) is what remains after all expenses. A company can have growing revenue but shrinking profit if costs rise faster.' },
      { type: 'text', content: 'Gross profit = Revenue minus cost of goods sold. Operating profit = Gross profit minus operating expenses. Net profit = After all expenses, taxes, and interest.' },
      { type: 'text', content: 'Revenue growth shows business momentum. Profit growth shows operational efficiency. The best companies grow both consistently.' },
    ],
    quiz: [
      { question: 'What is "top line" growth?', options: ['Profit growth', 'Revenue growth', 'Stock price growth', 'Employee growth'], correctIndex: 1, explanation: 'Revenue is called the "top line" because it appears at the top of the income statement.' },
      { question: 'Can a company have growing revenue but declining profit?', options: ['No, impossible', 'Yes, if expenses grow faster than revenue', 'Only in recessions', 'Only for small companies'], correctIndex: 1, explanation: 'Yes — if costs rise faster than revenue (e.g., expansion spending), profit can decline even as sales grow.' },
      { question: 'What is net profit?', options: ['Revenue minus cost of goods', 'Profit after ALL expenses, taxes, and interest', 'Gross profit', 'Revenue'], correctIndex: 1, explanation: 'Net profit is the bottom line: revenue minus all costs, expenses, taxes, and interest payments.' },
    ],
  },
  {
    id: 'fa-05', moduleId: 'fundamental-analysis', title: 'Balance Sheets', description: 'Assets, liabilities, and shareholder equity explained.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'A balance sheet shows what a company owns (assets), what it owes (liabilities), and the difference (shareholders\' equity). Assets = Liabilities + Equity. Always.' },
      { type: 'text', content: 'Key assets: cash, receivables, inventory, property. Key liabilities: debt, accounts payable, lease obligations. Equity is the "book value" of the company.' },
      { type: 'text', content: 'A strong balance sheet has more assets than liabilities, manageable debt, and plenty of cash. This gives the company flexibility in downturns.' },
    ],
    quiz: [
      { question: 'What is the balance sheet equation?', options: ['Assets = Revenue - Expenses', 'Assets = Liabilities + Shareholders\' Equity', 'Profit = Revenue - Costs', 'Equity = Assets + Liabilities'], correctIndex: 1, explanation: 'The fundamental accounting equation: Assets = Liabilities + Shareholders\' Equity. It always balances.' },
      { question: 'What does "shareholders\' equity" represent?', options: ['Total debt', 'The company\'s net worth (assets minus liabilities)', 'Cash only', 'Annual profit'], correctIndex: 1, explanation: 'Shareholders\' equity is the residual interest in assets after deducting liabilities — the company\'s net worth.' },
      { question: 'Why is cash on the balance sheet important?', options: ['It isn\'t', 'It provides flexibility and a cushion in downturns', 'It determines the stock price', 'It\'s the same as revenue'], correctIndex: 1, explanation: 'Cash gives a company flexibility to invest, weather downturns, and seize opportunities without borrowing.' },
    ],
  },
  {
    id: 'fa-06', moduleId: 'fundamental-analysis', title: 'Cash Flow', description: 'Follow the actual money moving in and out.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The cash flow statement tracks actual money movement, unlike the income statement which includes non-cash items. The three sections: operating, investing, and financing activities.' },
      { type: 'text', content: 'Free Cash Flow (FCF) = Operating cash flow minus capital expenditures. FCF is the cash available for dividends, buybacks, debt repayment, and reinvestment. It\'s arguably the most important financial metric.' },
      { type: 'text', content: 'A company can report accounting "profits" while burning cash. That\'s why cash flow often matters more than earnings.' },
    ],
    quiz: [
      { question: 'What is Free Cash Flow?', options: ['Revenue minus expenses', 'Operating cash flow minus capital expenditures', 'Cash in the bank', 'Dividends paid'], correctIndex: 1, explanation: 'FCF = Operating Cash Flow - Capital Expenditures. It shows how much cash the business truly generates.' },
      { question: 'Why is cash flow sometimes more important than earnings?', options: ['It isn\'t', 'Companies can report profits while burning cash due to accounting rules', 'Cash flow is simpler', 'Earnings don\'t exist'], correctIndex: 1, explanation: 'Accounting rules allow non-cash items to inflate earnings. Cash flow shows the actual money flowing in and out.' },
      { question: 'What are the three sections of a cash flow statement?', options: ['Revenue, Expenses, Profit', 'Operating, Investing, Financing', 'Assets, Liabilities, Equity', 'Gross, Operating, Net'], correctIndex: 1, explanation: 'Cash flow statements have three sections: Operating (core business), Investing (assets/acquisitions), and Financing (debt/equity).' },
    ],
  },
  {
    id: 'fa-07', moduleId: 'fundamental-analysis', title: 'Dividend Investing', description: 'Getting paid just for holding stocks.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Dividends are cash payments companies make to shareholders, typically quarterly. Dividend yield = Annual Dividend / Stock Price. A $100 stock paying $3/year has a 3% yield.' },
      { type: 'text', content: 'Dividend Aristocrats are companies that have raised dividends for 25+ consecutive years (like Coca-Cola, Johnson & Johnson). They offer reliable, growing income.' },
      { type: 'text', content: 'Reinvesting dividends (DRIP) compounds returns dramatically. Over decades, reinvested dividends can account for more than half of total stock market returns.' },
    ],
    quiz: [
      { question: 'How is dividend yield calculated?', options: ['Stock price / Dividend', 'Annual dividend / Stock price', 'Dividend x Shares', 'EPS / Price'], correctIndex: 1, explanation: 'Dividend Yield = Annual Dividend Per Share / Current Stock Price, expressed as a percentage.' },
      { question: 'What is a Dividend Aristocrat?', options: ['Any stock that pays dividends', 'A company that raised dividends for 25+ consecutive years', 'A company with a 10%+ yield', 'A government bond'], correctIndex: 1, explanation: 'Dividend Aristocrats have increased their dividend payments for at least 25 consecutive years.' },
      { question: 'Why is reinvesting dividends powerful?', options: ['It reduces taxes', 'Compound interest — dividends buy more shares that pay more dividends', 'It\'s not powerful', 'It guarantees returns'], correctIndex: 1, explanation: 'Reinvested dividends buy additional shares, which produce more dividends, creating a compounding effect over time.' },
    ],
  },
  {
    id: 'fa-08', moduleId: 'fundamental-analysis', title: 'Growth vs. Value', description: 'Two fundamental approaches to stock selection.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Growth investing targets companies growing revenue/earnings rapidly (often 20%+ per year). These stocks have high P/E ratios and rarely pay dividends, reinvesting everything into growth.' },
      { type: 'text', content: 'Value investing seeks stocks trading below their intrinsic worth — low P/E, high dividend yield, strong balance sheet. Value investors buy "dollar bills for fifty cents."' },
      { type: 'text', content: 'Historically, both approaches work over the long term, but in different market environments. Growth leads in bull markets; value tends to outperform during recoveries from crashes.' },
    ],
    quiz: [
      { question: 'What characterizes a growth stock?', options: ['Low P/E, high dividends', 'High P/E, fast revenue/earnings growth', 'Stable price, low volatility', 'Below book value'], correctIndex: 1, explanation: 'Growth stocks have high valuations (P/E) justified by rapid revenue and earnings growth.' },
      { question: 'What is value investing?', options: ['Buying the most expensive stocks', 'Buying stocks trading below their estimated true worth', 'Only buying index funds', 'Day trading'], correctIndex: 1, explanation: 'Value investing means finding stocks the market has underpriced relative to their fundamental worth.' },
      { question: 'When does value investing tend to shine?', options: ['During tech booms', 'During recoveries from market crashes', 'Never', 'Only in bull markets'], correctIndex: 1, explanation: 'Value stocks tend to outperform during market recoveries when beaten-down stocks rebound strongly.' },
    ],
  },
  {
    id: 'fa-09', moduleId: 'fundamental-analysis', title: 'Sector Analysis', description: 'How different parts of the economy perform in different conditions.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The 11 GICS sectors: Technology, Healthcare, Financials, Consumer Discretionary, Communication Services, Industrials, Consumer Staples, Energy, Utilities, Real Estate, Materials.' },
      { type: 'text', content: 'Cyclical sectors (Tech, Financials, Consumer Discretionary) thrive in expansions but suffer in recessions. Defensive sectors (Utilities, Staples, Healthcare) hold up better in downturns.' },
      { type: 'text', content: 'Sector rotation is an investment strategy based on the economic cycle: early recovery favors Financials and Industrials, mid-cycle favors Tech, late cycle favors Energy and Materials.' },
    ],
    quiz: [
      { question: 'How many GICS sectors are there?', options: ['5', '8', '11', '15'], correctIndex: 2, explanation: 'The Global Industry Classification Standard (GICS) divides the economy into 11 sectors.' },
      { question: 'Which sectors are considered "defensive"?', options: ['Technology and Financials', 'Utilities, Consumer Staples, Healthcare', 'Energy and Materials', 'Real Estate only'], correctIndex: 1, explanation: 'Defensive sectors provide essential products/services (food, electricity, medicine) that people need regardless of economic conditions.' },
      { question: 'What is sector rotation?', options: ['Investing in every sector equally', 'Shifting investments between sectors based on the economic cycle', 'Avoiding all sectors', 'Only investing in technology'], correctIndex: 1, explanation: 'Sector rotation involves moving investments between sectors to capitalize on different phases of the economic cycle.' },
    ],
  },
  {
    id: 'fa-10', moduleId: 'fundamental-analysis', title: 'Reading Earnings Reports', description: 'Decode quarterly results like a pro analyst.', difficulty: 'advanced', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'Earnings reports come out quarterly (10-Q) and annually (10-K). Key metrics to check: revenue, EPS, guidance (forward outlook), margins, and any surprise items.' },
      { type: 'text', content: 'The earnings call (conference call after the report) often matters more than the numbers. Management commentary about the future can move the stock dramatically.' },
      { type: 'text', content: 'Beat and raise = best outcome (beat estimates AND raised forward guidance). Beat and lower = mixed. Miss and lower = worst case.' },
      { type: 'interactive', content: 'After a scenario event mentioning "earnings," check the fundamentals panel for changes in EPS and P/E ratio. These will shift based on the earnings result.' },
    ],
    quiz: [
      { question: 'What is a 10-Q report?', options: ['Annual report', 'Quarterly earnings report', 'A tax form', 'A stock quote'], correctIndex: 1, explanation: 'A 10-Q is the quarterly financial report that all public companies must file with the SEC.' },
      { question: 'What is "beat and raise"?', options: ['Missing estimates', 'Beating current estimates and raising future guidance', 'Only beating estimates', 'Lowering guidance'], correctIndex: 1, explanation: 'Beat and raise is the best earnings outcome: surpassing analyst estimates AND increasing future expectations.' },
      { question: 'Why is the earnings call important?', options: ['Legal requirement only', 'Management discusses future outlook and strategy', 'It\'s not important', 'It reveals insider trades'], correctIndex: 1, explanation: 'The earnings call provides qualitative context — management explains results, discusses challenges, and gives forward guidance.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE 5: Portfolio Management
// ═══════════════════════════════════════════════════════════════

const PORTFOLIO_MANAGEMENT: Lesson[] = [
  {
    id: 'pm-01', moduleId: 'portfolio-management', title: 'Diversification', description: 'The only free lunch in investing.', difficulty: 'beginner', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Diversification means spreading investments across different assets so that a problem in one doesn\'t destroy your entire portfolio. It reduces risk without necessarily reducing returns.' },
      { type: 'text', content: 'Diversify across: individual stocks (at least 10-15), sectors (aim for 5+), asset classes (stocks, bonds, commodities), and geographies (US, international, emerging markets).' },
      { type: 'example', content: 'In the 2008 crisis, financials dropped 80% but gold rose 25%. A portfolio with both lost much less than one with only bank stocks.' },
    ],
    quiz: [
      { question: 'Why is diversification called "the only free lunch in investing"?', options: ['It costs nothing', 'It can reduce risk without reducing expected return', 'Food is free', 'It guarantees profits'], correctIndex: 1, explanation: 'Modern portfolio theory shows that combining uncorrelated assets can lower portfolio risk while maintaining expected returns.' },
      { question: 'How many stocks should a diversified portfolio have at minimum?', options: ['1-2', '3-5', '10-15', '500+'], correctIndex: 2, explanation: 'Research shows that 10-15 stocks across different sectors capture most diversification benefits.' },
      { question: 'What is geographic diversification?', options: ['Buying local stocks only', 'Investing across different countries and regions', 'Moving to another country', 'Buying real estate'], correctIndex: 1, explanation: 'Geographic diversification spreads investments across different countries to reduce country-specific risk.' },
    ],
  },
  {
    id: 'pm-02', moduleId: 'portfolio-management', title: 'Asset Allocation', description: 'The single most important investment decision.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Asset allocation — the split between stocks, bonds, and other assets — determines about 90% of your portfolio\'s risk and return over time. It matters more than stock picking.' },
      { type: 'text', content: 'Classic allocations: Aggressive (90% stocks / 10% bonds), Moderate (60/40), Conservative (40/60). Your ideal allocation depends on your age, goals, and risk tolerance.' },
      { type: 'text', content: 'The "age in bonds" rule suggests your bond percentage should roughly equal your age: a 30-year-old might hold 30% bonds and 70% stocks.' },
    ],
    quiz: [
      { question: 'What percentage of portfolio performance is determined by asset allocation?', options: ['About 10%', 'About 50%', 'About 90%', 'About 0%'], correctIndex: 2, explanation: 'Studies show that asset allocation accounts for approximately 90% of the variation in portfolio returns over time.' },
      { question: 'What is a 60/40 portfolio?', options: ['60 stocks and 40 bonds', '60% stocks and 40% bonds', '60% return with 40% risk', '60 trades per 40 days'], correctIndex: 1, explanation: 'A 60/40 portfolio allocates 60% to stocks for growth and 40% to bonds for stability — a classic moderate allocation.' },
      { question: 'Who should typically have a more aggressive allocation?', options: ['Retirees', 'Young investors with a long time horizon', 'Anyone scared of risk', 'Day traders only'], correctIndex: 1, explanation: 'Young investors can take more risk because they have decades to recover from market downturns.' },
    ],
  },
  {
    id: 'pm-03', moduleId: 'portfolio-management', title: 'Risk Management', description: 'Protect your capital at all costs.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Rule #1: Never lose money. Rule #2: Never forget Rule #1 (Warren Buffett). Risk management means controlling how much you can lose, not just how much you can gain.' },
      { type: 'text', content: 'Key principles: Never risk more than 1-2% of your portfolio on a single trade. Always use stop-losses. Don\'t concentrate more than 10-15% in any single position.' },
      { type: 'text', content: 'The math of losses is asymmetric: a 50% loss requires a 100% gain just to break even. This is why preventing large losses matters more than chasing big wins.' },
    ],
    quiz: [
      { question: 'If you lose 50% of your portfolio, what gain do you need to break even?', options: ['50%', '75%', '100%', '150%'], correctIndex: 2, explanation: 'From $100 to $50 is -50%. From $50 back to $100 requires a +100% gain. Losses are harder to recover from.' },
      { question: 'What is the 1-2% rule?', options: ['Only invest 1-2% of your salary', 'Never risk more than 1-2% of your portfolio on a single trade', 'Expect 1-2% returns daily', 'Only buy stocks under $2'], correctIndex: 1, explanation: 'The 1-2% rule limits the maximum loss on any single trade to 1-2% of your total portfolio value.' },
      { question: 'Why is risk management more important than stock picking?', options: ['It isn\'t', 'Because even the best picks fail if position sizing is wrong', 'Stock picking never works', 'Risk can be eliminated'], correctIndex: 1, explanation: 'Without proper risk management, a few bad trades can wipe out many good ones. Protecting capital is priority #1.' },
    ],
  },
  {
    id: 'pm-04', moduleId: 'portfolio-management', title: 'Position Sizing', description: 'How much to bet on each trade.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Position sizing determines how many shares to buy based on your risk per trade. It\'s the bridge between your strategy and your money management.' },
      { type: 'text', content: 'Formula: Shares = (Portfolio Value x Risk %) / (Entry Price - Stop Price). If you have $100K and risk 1% ($1K) with a $5 stop-loss, buy 200 shares.' },
      { type: 'text', content: 'Equal-weight allocation gives each position the same dollar amount. Conviction-weight gives more to your highest-confidence ideas.' },
    ],
    quiz: [
      { question: 'With a $100K portfolio risking 1% and a $5 stop-loss, how many shares?', options: ['100', '200', '500', '1000'], correctIndex: 1, explanation: 'Risk = $100K x 1% = $1,000. Shares = $1,000 / $5 = 200 shares.' },
      { question: 'What is equal-weight allocation?', options: ['Buying equal numbers of shares', 'Investing equal dollar amounts in each position', 'Only buying index funds', 'Having one position'], correctIndex: 1, explanation: 'Equal-weight means putting the same dollar amount into each position (e.g., 10 positions x $10K each).' },
      { question: 'Why does position sizing matter?', options: ['It doesn\'t', 'It controls your risk exposure per trade', 'It determines which stock to buy', 'It affects dividends'], correctIndex: 1, explanation: 'Position sizing directly controls how much you stand to lose on each trade — it\'s the key risk control lever.' },
    ],
  },
  {
    id: 'pm-05', moduleId: 'portfolio-management', title: 'Rebalancing', description: 'Keep your portfolio aligned with your targets.', difficulty: 'intermediate', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'Over time, winning positions grow and losers shrink, drifting your allocation away from targets. Rebalancing means selling winners and buying losers to restore your target allocation.' },
      { type: 'text', content: 'Rebalance on a schedule (quarterly or annually) or when allocations drift beyond a threshold (e.g., 5% from target). Both approaches work.' },
      { type: 'text', content: 'Rebalancing naturally enforces "buy low, sell high" — you trim positions that have become expensive and add to ones that have become cheap.' },
    ],
    quiz: [
      { question: 'What is portfolio rebalancing?', options: ['Selling everything', 'Adjusting positions to restore target allocations', 'Only buying new stocks', 'Changing brokers'], correctIndex: 1, explanation: 'Rebalancing involves buying and selling to bring your portfolio back to its intended allocation weights.' },
      { question: 'Why does rebalancing naturally help returns?', options: ['It doesn\'t', 'It enforces buying low and selling high', 'It avoids all taxes', 'It increases leverage'], correctIndex: 1, explanation: 'Rebalancing trims winners (selling high) and adds to underperformers (buying low), disciplining your portfolio.' },
      { question: 'How often should you typically rebalance?', options: ['Daily', 'Quarterly or annually', 'Never', 'Every hour'], correctIndex: 1, explanation: 'Most investors rebalance quarterly or annually, or when allocations drift more than 5% from target.' },
    ],
  },
  {
    id: 'pm-06', moduleId: 'portfolio-management', title: 'Dollar Cost Averaging', description: 'The simplest strategy that works.', difficulty: 'beginner', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'Dollar cost averaging (DCA) means investing a fixed amount at regular intervals, regardless of price. You buy more shares when prices are low and fewer when prices are high.' },
      { type: 'text', content: 'DCA removes emotion from investing. You don\'t need to time the market — you just keep investing consistently. Over time, your average cost tends to be favorable.' },
      { type: 'text', content: 'DCA is perfect for beginners and long-term investors. Studies show it often outperforms lump-sum investing during volatile markets.' },
    ],
    quiz: [
      { question: 'What is dollar cost averaging?', options: ['Investing all at once', 'Investing fixed amounts at regular intervals', 'Only buying cheap stocks', 'Converting currencies'], correctIndex: 1, explanation: 'DCA means investing the same dollar amount at regular intervals (e.g., $500 every month) regardless of market price.' },
      { question: 'What advantage does DCA provide?', options: ['Guaranteed profits', 'Removes emotional timing decisions', 'Eliminates all risk', 'Higher dividends'], correctIndex: 1, explanation: 'DCA takes emotion out of investing — you invest consistently without trying to predict market tops or bottoms.' },
      { question: 'When does DCA buy more shares?', options: ['When prices are high', 'When prices are low', 'On Mondays', 'Never'], correctIndex: 1, explanation: 'Since you invest a fixed dollar amount, you naturally buy more shares when prices are lower and fewer when prices are higher.' },
    ],
  },
  {
    id: 'pm-07', moduleId: 'portfolio-management', title: 'Hedging Strategies', description: 'Insurance for your portfolio.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Hedging means taking a position to offset potential losses in another position. It\'s like insurance — you pay a small cost to protect against large losses.' },
      { type: 'text', content: 'Common hedges: put options on your holdings, inverse ETFs that go up when the market goes down, and uncorrelated assets like gold or bonds that zig when stocks zag.' },
      { type: 'text', content: 'A perfect hedge eliminates all risk but also all potential upside. Most investors use partial hedges to reduce — not eliminate — their worst-case scenarios.' },
    ],
    quiz: [
      { question: 'What is the purpose of hedging?', options: ['Maximize returns', 'Protect against potential losses', 'Eliminate taxes', 'Increase leverage'], correctIndex: 1, explanation: 'Hedging reduces or offsets potential losses in your portfolio, acting as financial insurance.' },
      { question: 'What is a common way to hedge a stock portfolio?', options: ['Buying more stocks', 'Buying put options', 'Selling everything', 'Ignoring the market'], correctIndex: 1, explanation: 'Put options give you the right to sell at a set price, protecting against declines in your stock holdings.' },
      { question: 'What is the trade-off of hedging?', options: ['No trade-off', 'It costs money and limits upside', 'It increases risk', 'It requires day trading'], correctIndex: 1, explanation: 'Hedging has a cost (premium or opportunity cost) and limits upside potential in exchange for downside protection.' },
    ],
  },
  {
    id: 'pm-08', moduleId: 'portfolio-management', title: 'Benchmark Comparison', description: 'Measure your performance against a standard.', difficulty: 'intermediate', estimatedMinutes: 4,
    content: [
      { type: 'text', content: 'A benchmark is a standard you compare your performance against. The most common is the S&P 500. If the S&P returns 12% and you return 10%, you underperformed the benchmark.' },
      { type: 'text', content: 'If you consistently underperform the benchmark, you\'d be better off buying an index fund. Most professional fund managers fail to beat their benchmark over 10+ years.' },
      { type: 'text', content: 'Risk-adjusted benchmarks (like the Sharpe ratio) are more meaningful. A 15% return with huge swings might be worse than a steady 10% return.' },
    ],
    quiz: [
      { question: 'What is a benchmark?', options: ['A guaranteed return', 'A standard to compare your performance against', 'A type of bond', 'A trading strategy'], correctIndex: 1, explanation: 'A benchmark is a reference standard (like the S&P 500) used to evaluate your investment performance.' },
      { question: 'What does it mean to "underperform the benchmark"?', options: ['You made money', 'Your returns were lower than the benchmark', 'You lost money', 'You beat the market'], correctIndex: 1, explanation: 'Underperforming means your portfolio returned less than the benchmark over the same period.' },
      { question: 'What percentage of professionals beat the S&P 500 over 10+ years?', options: ['Most of them', 'About half', 'Less than 20%', 'All of them'], correctIndex: 2, explanation: 'Studies consistently show fewer than 20% of actively managed funds beat the S&P 500 over a decade or more.' },
    ],
  },
  {
    id: 'pm-09', moduleId: 'portfolio-management', title: 'Performance Metrics', description: 'Numbers that tell you how well you are really doing.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Total return includes both price appreciation and dividends. If a stock goes from $100 to $110 and pays $3 in dividends, total return is 13%, not just 10%.' },
      { type: 'text', content: 'Sharpe ratio = (Portfolio Return - Risk-Free Rate) / Portfolio Volatility. It measures return per unit of risk. Above 1.0 is good, above 2.0 is excellent.' },
      { type: 'text', content: 'Max drawdown is the largest peak-to-trough decline. Alpha is your excess return above the benchmark after adjusting for risk. Positive alpha = skill.' },
    ],
    quiz: [
      { question: 'What does total return include?', options: ['Price change only', 'Price change plus dividends/distributions', 'Dividends only', 'Volume'], correctIndex: 1, explanation: 'Total return captures both price appreciation and income (dividends, distributions) for a complete picture.' },
      { question: 'What is a good Sharpe ratio?', options: ['Below 0', 'Above 1.0', 'Exactly 0', 'Above 100'], correctIndex: 1, explanation: 'A Sharpe ratio above 1.0 indicates good risk-adjusted performance — more than one unit of return per unit of risk.' },
      { question: 'What does "alpha" represent?', options: ['Total return', 'Risk level', 'Excess return above benchmark after risk adjustment', 'Trading volume'], correctIndex: 2, explanation: 'Alpha measures the value a manager adds (or destroys) beyond what the benchmark delivers for the same level of risk.' },
    ],
  },
  {
    id: 'pm-10', moduleId: 'portfolio-management', title: 'Tax Basics for Investors', description: 'Keep more of what you earn.', difficulty: 'intermediate', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Capital gains tax applies when you sell investments for a profit. Short-term gains (held < 1 year) are taxed as ordinary income. Long-term gains (held 1+ year) get a lower tax rate.' },
      { type: 'text', content: 'Tax-loss harvesting means selling losers to offset gains, reducing your tax bill. You can deduct up to $3,000 in net capital losses per year against ordinary income.' },
      { type: 'text', content: 'Tax-advantaged accounts (IRA, 401k, Roth IRA) let investments grow tax-free or tax-deferred, dramatically boosting long-term wealth through compounding.' },
    ],
    quiz: [
      { question: 'What is the benefit of holding a stock for more than a year?', options: ['No benefit', 'Lower long-term capital gains tax rate', 'Guaranteed profits', 'Free dividends'], correctIndex: 1, explanation: 'Long-term capital gains (held 1+ year) are taxed at a lower rate than short-term gains, saving you money.' },
      { question: 'What is tax-loss harvesting?', options: ['Avoiding all taxes', 'Selling losers to offset capital gains', 'Not filing taxes', 'Only buying tax-free bonds'], correctIndex: 1, explanation: 'Tax-loss harvesting involves selling investments at a loss to offset capital gains and reduce your tax liability.' },
      { question: 'Why are tax-advantaged accounts powerful?', options: ['Free money', 'Investments grow tax-free or tax-deferred, boosting compounding', 'No risk', 'Guaranteed returns'], correctIndex: 1, explanation: 'Without taxes dragging on returns each year, investments compound more efficiently in tax-advantaged accounts.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE 6: Advanced Strategies
// ═══════════════════════════════════════════════════════════════

const ADVANCED_STRATEGIES: Lesson[] = [
  {
    id: 'as-01', moduleId: 'advanced-strategies', title: 'Options Strategies', description: 'Beyond basic calls and puts.', difficulty: 'advanced', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'Covered calls: own 100 shares and sell a call option to earn premium income. You keep the premium but may have to sell your shares if the option is exercised.' },
      { type: 'text', content: 'Protective puts: buy a put option on stock you own as insurance. Iron condors: sell both a call spread and put spread, profiting when the stock stays in a range.' },
      { type: 'text', content: 'Options strategies let you profit from direction, volatility, time decay, or combinations of all three. They require understanding of "the Greeks" — delta, gamma, theta, vega.' },
    ],
    quiz: [
      { question: 'What is a covered call?', options: ['Buying a call option', 'Owning shares and selling a call option for income', 'A secret trading strategy', 'Calling your broker'], correctIndex: 1, explanation: 'A covered call involves holding 100 shares and selling a call option against them to earn premium income.' },
      { question: 'What does theta measure in options?', options: ['Direction', 'Volatility', 'Time decay — how much value an option loses each day', 'Interest rates'], correctIndex: 2, explanation: 'Theta represents time decay — the rate at which an option loses value as expiration approaches.' },
      { question: 'When does an iron condor profit?', options: ['Stock makes a big move', 'Stock stays within a defined range', 'Only when stock goes up', 'During market crashes'], correctIndex: 1, explanation: 'An iron condor profits when the underlying stock stays within the range defined by its strike prices.' },
    ],
  },
  {
    id: 'as-02', moduleId: 'advanced-strategies', title: 'Margin Trading', description: 'Borrowing money to amplify positions.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Margin trading means borrowing money from your broker to buy more securities. With 2:1 margin, $10K of your money controls $20K of stock — amplifying both gains and losses.' },
      { type: 'text', content: 'A margin call occurs when your equity falls below the maintenance requirement (typically 25-30%). You must deposit more funds or sell positions, often at the worst possible time.' },
      { type: 'text', content: 'Margin is a powerful tool but extremely dangerous for beginners. Many traders have been wiped out by margin calls during market crashes.' },
    ],
    quiz: [
      { question: 'What is 2:1 margin?', options: ['You pay twice the price', 'Your broker matches your investment dollar for dollar', 'You get a 2% discount', 'You can only buy 2 stocks'], correctIndex: 1, explanation: 'With 2:1 margin, you invest $10K of your own money and borrow $10K from the broker, controlling $20K total.' },
      { question: 'What is a margin call?', options: ['A phone call from your broker', 'When your equity falls below the maintenance requirement', 'A type of option', 'A trading signal'], correctIndex: 1, explanation: 'A margin call forces you to add funds or sell positions when your account equity drops below the minimum threshold.' },
      { question: 'What happens to losses with 2:1 margin?', options: ['Losses are halved', 'Losses are doubled', 'No change', 'Losses are eliminated'], correctIndex: 1, explanation: 'Just as margin doubles your gains, it doubles your losses. A 10% drop means a 20% loss on your invested capital.' },
    ],
  },
  {
    id: 'as-03', moduleId: 'advanced-strategies', title: 'Pairs Trading', description: 'Market-neutral strategy using correlated stocks.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Pairs trading involves going long one stock and short a correlated stock. You profit from the spread between them, regardless of market direction.' },
      { type: 'text', content: 'Example: Coca-Cola and Pepsi usually move together. If Coke drops more than Pepsi for no fundamental reason, go long Coke and short Pepsi, betting they\'ll converge.' },
      { type: 'text', content: 'This is a "market-neutral" strategy because you\'re hedged against broad market moves. Your profit comes from the relative performance of the two stocks.' },
    ],
    quiz: [
      { question: 'What is a pairs trade?', options: ['Buying two of the same stock', 'Going long one stock and short a correlated one', 'Buying and selling the same stock simultaneously', 'Trading only two stocks ever'], correctIndex: 1, explanation: 'Pairs trading involves a long and short position in two correlated stocks, betting on their relative performance.' },
      { question: 'Why is pairs trading considered "market-neutral"?', options: ['It never loses money', 'It\'s hedged against broad market movements', 'It only works in flat markets', 'It doesn\'t use real money'], correctIndex: 1, explanation: 'The long and short positions offset market-wide moves, so your return depends on relative performance, not market direction.' },
      { question: 'When would you enter a pairs trade?', options: ['When both stocks are rising', 'When the spread between two correlated stocks diverges from its norm', 'When one stock is delisted', 'Randomly'], correctIndex: 1, explanation: 'You enter when two normally-correlated stocks diverge abnormally, betting they\'ll revert to their historical relationship.' },
    ],
  },
  {
    id: 'as-04', moduleId: 'advanced-strategies', title: 'Sector Rotation', description: 'Ride the economic cycle from sector to sector.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Sector rotation systematically shifts investments between sectors based on the economic cycle: early recovery (Financials, Consumer Discretionary), mid-cycle (Technology, Industrials), late cycle (Energy, Materials), recession (Utilities, Healthcare, Staples).' },
      { type: 'text', content: 'Leading indicators (yield curve, PMI, consumer confidence) help identify where we are in the cycle. The rotation isn\'t always clean, but the general pattern holds.' },
      { type: 'text', content: 'In the simulator, scenario events often mirror economic cycle shifts. Watch for clues about where the economy is heading and position accordingly.' },
    ],
    quiz: [
      { question: 'Which sectors typically lead in early economic recovery?', options: ['Utilities and Healthcare', 'Energy and Materials', 'Financials and Consumer Discretionary', 'Only Technology'], correctIndex: 2, explanation: 'Financials benefit from rising loan demand and steepening yield curves, while consumers start spending again in recovery.' },
      { question: 'Which sectors are defensive during recessions?', options: ['Technology and Financials', 'Utilities, Healthcare, Consumer Staples', 'Energy and Materials', 'Real Estate'], correctIndex: 1, explanation: 'Defensive sectors provide essential goods/services people need regardless of economic conditions.' },
      { question: 'What is a leading indicator for the economic cycle?', options: ['Stock prices from last year', 'The yield curve and PMI', 'Number of IPOs', 'Celebrity tweets'], correctIndex: 1, explanation: 'The yield curve and Purchasing Managers Index (PMI) are key leading indicators that help forecast economic direction.' },
    ],
  },
  {
    id: 'as-05', moduleId: 'advanced-strategies', title: 'Momentum Investing', description: 'Following trends and riding winners.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Momentum investing buys stocks that have been rising and sells those that have been falling. The principle: stocks that have done well recently tend to continue doing well in the near term.' },
      { type: 'text', content: 'Momentum is one of the most academically validated "factors" in finance. It works across stocks, sectors, currencies, and commodities.' },
      { type: 'text', content: 'The risk: momentum crashes. When trends reverse (like in March 2009), momentum portfolios can suffer severe losses. Always use risk management with momentum strategies.' },
    ],
    quiz: [
      { question: 'What is the momentum principle?', options: ['What goes up must come down', 'Recent winners tend to keep winning in the near term', 'Buy the dip always', 'Sell everything frequently'], correctIndex: 1, explanation: 'Momentum investing is based on the empirical observation that stocks with recent strong performance tend to continue outperforming.' },
      { question: 'What is the biggest risk of momentum investing?', options: ['Low returns', 'Momentum crashes when trends suddenly reverse', 'Too much diversification', 'Dividends stop'], correctIndex: 1, explanation: 'Momentum strategies can suffer severe losses during trend reversals, when recent winners suddenly become losers.' },
      { question: 'Is momentum investing academically supported?', options: ['No, it\'s a myth', 'Yes, it\'s one of the most validated factors', 'Only in theory', 'Only for bonds'], correctIndex: 1, explanation: 'Momentum is one of the most robustly documented anomalies in financial research, validated across many markets and time periods.' },
    ],
  },
  {
    id: 'as-06', moduleId: 'advanced-strategies', title: 'Mean Reversion', description: 'What goes up too far tends to come back down.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Mean reversion is the theory that prices and returns eventually move back toward their average. Stocks that deviate significantly from their mean tend to snap back.' },
      { type: 'text', content: 'RSI, Bollinger Bands, and z-scores help identify mean reversion opportunities. When a stock is more than 2 standard deviations from its mean, a reversal becomes likely.' },
      { type: 'text', content: 'Mean reversion works best in range-bound markets. In trending markets, what looks "too far" can keep going (momentum). Combining both approaches covers more scenarios.' },
    ],
    quiz: [
      { question: 'What is mean reversion?', options: ['Markets always go up', 'Prices tend to return to their historical average', 'All stocks converge to the same price', 'Risk disappears over time'], correctIndex: 1, explanation: 'Mean reversion suggests that extreme price movements are temporary and prices tend to revert to their long-term average.' },
      { question: 'Which indicator helps identify mean reversion opportunities?', options: ['MACD only', 'Bollinger Bands showing price at 2+ standard deviations from the mean', 'Moving average direction', 'Volume only'], correctIndex: 1, explanation: 'Bollinger Bands highlight when prices are stretched far from the mean, signaling potential mean reversion setups.' },
      { question: 'When does mean reversion work best?', options: ['In strong trends', 'In range-bound, sideways markets', 'During crashes only', 'Never'], correctIndex: 1, explanation: 'Mean reversion works best when markets are trading in a range. In strong trends, prices can stay "extreme" longer.' },
    ],
  },
  {
    id: 'as-07', moduleId: 'advanced-strategies', title: 'Volatility Trading', description: 'Trading the fear and greed of markets.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'The VIX (Volatility Index) measures expected market volatility. It\'s called the "fear gauge" — it spikes during crashes and drops during calm markets.' },
      { type: 'text', content: 'Volatility mean-reverts strongly. When VIX spikes above 30, volatility tends to decline. When VIX is below 15, a spike is likely coming. Traders exploit these patterns.' },
      { type: 'text', content: 'Options prices increase with volatility. Selling options when volatility is high (collecting larger premiums) and buying when volatility is low is a core volatility strategy.' },
    ],
    quiz: [
      { question: 'What does the VIX measure?', options: ['Stock prices', 'Expected market volatility (the "fear gauge")', 'Trading volume', 'Interest rates'], correctIndex: 1, explanation: 'The VIX measures expected 30-day volatility of the S&P 500, derived from options prices. It rises with fear.' },
      { question: 'What tends to happen when VIX spikes above 30?', options: ['It keeps rising forever', 'Volatility tends to mean-revert back down', 'Markets close', 'Nothing predictable'], correctIndex: 1, explanation: 'Volatility strongly mean-reverts. Extreme VIX spikes tend to dissipate as markets calm down.' },
      { question: 'Why do options become more expensive during high volatility?', options: ['Brokers charge more', 'Higher expected price swings make options more valuable', 'Fewer options available', 'Interest rates rise'], correctIndex: 1, explanation: 'Higher volatility means larger expected price moves, increasing the probability that options finish profitably.' },
    ],
  },
  {
    id: 'as-08', moduleId: 'advanced-strategies', title: 'Global Macro', description: 'Trading the big picture — economies, currencies, and geopolitics.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Global macro investing makes bets based on economic trends across countries: interest rate policies, currency movements, trade balances, and geopolitical events.' },
      { type: 'text', content: 'George Soros famously "broke the Bank of England" by shorting the British pound in 1992, making $1 billion. This is global macro at its most dramatic.' },
      { type: 'text', content: 'In the simulator, scenario events often have macro themes: central bank decisions, trade wars, pandemics. Think about how these affect different asset classes and countries.' },
    ],
    quiz: [
      { question: 'What does global macro investing focus on?', options: ['Individual company earnings', 'Broad economic trends across countries', 'Only US stocks', 'Technical chart patterns'], correctIndex: 1, explanation: 'Global macro strategies analyze big-picture economic trends — interest rates, currencies, trade policies — across nations.' },
      { question: 'How do rising interest rates typically affect stocks?', options: ['Always positive', 'Often negative as borrowing costs rise and bonds become more attractive', 'No effect', 'Only affects banks'], correctIndex: 1, explanation: 'Rising rates increase borrowing costs, reduce corporate profits, and make bonds a more attractive alternative to stocks.' },
      { question: 'What is an example of a geopolitical risk?', options: ['Earnings miss', 'Trade war between major economies', 'A stock split', 'Dividend increase'], correctIndex: 1, explanation: 'Trade wars, military conflicts, and political instability are geopolitical risks that can move global markets.' },
    ],
  },
  {
    id: 'as-09', moduleId: 'advanced-strategies', title: 'Behavioral Finance', description: 'Understanding the psychology that drives markets.', difficulty: 'advanced', estimatedMinutes: 5,
    content: [
      { type: 'text', content: 'Behavioral finance studies how psychology affects financial decisions. Key biases: loss aversion (losses hurt 2x more than equivalent gains feel good), confirmation bias (seeking info that confirms your view), recency bias (overweighting recent events).' },
      { type: 'text', content: 'FOMO (fear of missing out) drives buying at tops. Panic drives selling at bottoms. Understanding these biases is the first step to avoiding them.' },
      { type: 'text', content: 'The best investors are emotionally disciplined. They buy when others are fearful and sell when others are greedy — the opposite of what feels natural.' },
    ],
    quiz: [
      { question: 'What is loss aversion?', options: ['Avoiding all investments', 'Losses feel roughly twice as painful as equivalent gains feel good', 'Always losing money', 'A trading strategy'], correctIndex: 1, explanation: 'Loss aversion means a $100 loss feels about twice as painful as a $100 gain feels good, leading to irrational decisions.' },
      { question: 'What is FOMO in investing?', options: ['A technical indicator', 'Fear of missing out — buying because everyone else is', 'A type of order', 'A sector'], correctIndex: 1, explanation: 'FOMO drives investors to buy into rallies because they fear missing gains, often leading to buying at market tops.' },
      { question: 'What is Warren Buffett\'s famous advice about market psychology?', options: ['Always follow the crowd', 'Be fearful when others are greedy, and greedy when others are fearful', 'Never invest emotionally', 'Only buy index funds'], correctIndex: 1, explanation: 'Buffett advocates contrarian thinking: buy when the market is fearful (cheap) and be cautious when it is euphoric (expensive).' },
    ],
  },
  {
    id: 'as-10', moduleId: 'advanced-strategies', title: 'Building Your System', description: 'Put everything together into your personal investment framework.', difficulty: 'advanced', estimatedMinutes: 6,
    content: [
      { type: 'text', content: 'Your investment system combines everything you\'ve learned: analysis method (fundamental, technical, or both), strategy type (growth, value, momentum, income), risk management rules, and portfolio construction guidelines.' },
      { type: 'text', content: 'Write down your rules. When do you buy? When do you sell? How much do you risk per trade? What is your rebalancing schedule? A written plan prevents emotional decisions.' },
      { type: 'text', content: 'Backtest your system on historical scenarios. Track your decisions and results. Review what works and what doesn\'t. The best traders are always learning and adapting.' },
      { type: 'interactive', content: 'Create a one-page trading plan covering your analysis method, entry/exit rules, risk management, and review schedule. Use the scenarios to test it.' },
    ],
    quiz: [
      { question: 'Why should you write down your trading rules?', options: ['For tax purposes', 'To prevent emotional decision-making', 'It\'s a legal requirement', 'To impress others'], correctIndex: 1, explanation: 'Written rules create accountability and prevent you from making impulsive decisions during emotional market moments.' },
      { question: 'What should you do after testing your system on scenarios?', options: ['Never change it', 'Review results, learn from mistakes, and adapt', 'Start over completely', 'Only celebrate wins'], correctIndex: 1, explanation: 'Continuous review and adaptation is key. Analyze what worked, what didn\'t, and refine your approach.' },
      { question: 'What elements should a complete investment system include?', options: ['Just stock picks', 'Analysis method, strategy, risk management, and portfolio rules', 'Only technical indicators', 'A prediction model'], correctIndex: 1, explanation: 'A complete system covers how you analyze (fundamental/technical), what you trade, how you manage risk, and how you build your portfolio.' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// MODULE DEFINITIONS
// ═══════════════════════════════════════════════════════════════

export const LESSON_MODULES: LessonModule[] = [
  {
    id: 'investing-basics',
    title: 'Investing Basics',
    description: 'Learn the fundamentals of stocks, markets, and why investing matters.',
    icon: '📖',
    lessons: INVESTING_BASICS,
  },
  {
    id: 'trading-fundamentals',
    title: 'Trading Fundamentals',
    description: 'Master order types, chart reading, and trade execution.',
    icon: '📊',
    lessons: TRADING_FUNDAMENTALS,
  },
  {
    id: 'technical-analysis',
    title: 'Technical Analysis',
    description: 'Indicators, patterns, and strategies for reading price action.',
    icon: '📈',
    lessons: TECHNICAL_ANALYSIS,
  },
  {
    id: 'fundamental-analysis',
    title: 'Fundamental Analysis',
    description: 'Evaluate companies by their financials, earnings, and value.',
    icon: '🔍',
    lessons: FUNDAMENTAL_ANALYSIS,
  },
  {
    id: 'portfolio-management',
    title: 'Portfolio Management',
    description: 'Build, manage, and protect a well-balanced portfolio.',
    icon: '💼',
    lessons: PORTFOLIO_MANAGEMENT,
  },
  {
    id: 'advanced-strategies',
    title: 'Advanced Strategies',
    description: 'Options, margin, macro, and building your own system.',
    icon: '🚀',
    lessons: ADVANCED_STRATEGIES,
  },
];

// ── Flat list of all lessons ──
export const ALL_LESSONS: Lesson[] = LESSON_MODULES.flatMap((m) => m.lessons);

// ── Lookup helpers ──
export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getModuleById(id: string): LessonModule | undefined {
  return LESSON_MODULES.find((m) => m.id === id);
}

export function getLessonsForModule(moduleId: string): Lesson[] {
  return ALL_LESSONS.filter((l) => l.moduleId === moduleId);
}
