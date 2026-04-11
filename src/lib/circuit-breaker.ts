// Cluster 5: Circuit breaker for Yahoo Finance API calls
// Prevents cascading failures when the upstream service is down

class CircuitBreaker {
  private failures = 0;
  private lastFailure = 0;
  private isOpen = false;

  constructor(
    private maxFailures: number = 5,
    private resetTimeoutMs: number = 60000,
  ) {}

  async execute<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
    // If circuit is open and timeout hasn't passed, use fallback
    if (this.isOpen && Date.now() - this.lastFailure < this.resetTimeoutMs) {
      return fallback();
    }
    // If timeout passed, try half-open
    if (this.isOpen) this.isOpen = false;

    try {
      const result = await fn();
      this.failures = 0; // Reset on success
      return result;
    } catch (error) {
      this.failures++;
      this.lastFailure = Date.now();
      if (this.failures >= this.maxFailures) {
        this.isOpen = true;
      }
      return fallback();
    }
  }

  get state() {
    return this.isOpen ? 'open' : 'closed';
  }
}

export const yahooCircuitBreaker = new CircuitBreaker(5, 60000);
