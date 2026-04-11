// Auto-mock for useMarketStore used in tests
export const useMarketStore = {
  getState: () => ({
    quotes: {
      AAPL: { price: 150, symbol: 'AAPL', name: 'Apple Inc.' },
      TSLA: { price: 250, symbol: 'TSLA', name: 'Tesla Inc.' },
      MSFT: { price: 400, symbol: 'MSFT', name: 'Microsoft Corp.' },
      SPY: { price: 500, symbol: 'SPY', name: 'S&P 500 ETF' },
    },
  }),
};
