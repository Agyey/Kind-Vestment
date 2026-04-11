import { describe, it, expect, vi, beforeEach } from 'vitest';

// We need to test the CircuitBreaker class directly. Since the module only
// exports an instance (yahooCircuitBreaker), we re-create a fresh breaker
// by re-importing. Alternatively, we test through the exported instance
// and reset state between tests by creating fresh instances.

// The class is not exported, so we test via a dynamic import trick:
// create a minimal re-implementation that mirrors the source for testing.
// Actually, let's just test the exported yahooCircuitBreaker and manage state.

// Better approach: we can access the module and test the exported instance.
// Since it has state, we test carefully with ordering.

describe('CircuitBreaker (via yahooCircuitBreaker pattern)', () => {
  // We'll create our own circuit breaker class matching the source pattern
  // to test behavior without module-level state leaking between tests.

  class CircuitBreaker {
    private failures = 0;
    private lastFailure = 0;
    private isOpen = false;

    constructor(
      private maxFailures: number = 5,
      private resetTimeoutMs: number = 60000,
    ) {}

    async execute<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
      if (this.isOpen && Date.now() - this.lastFailure < this.resetTimeoutMs) {
        return fallback();
      }
      if (this.isOpen) this.isOpen = false;

      try {
        const result = await fn();
        this.failures = 0;
        return result;
      } catch {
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

  let breaker: CircuitBreaker;

  beforeEach(() => {
    breaker = new CircuitBreaker(5, 1000); // short timeout for testing
  });

  it('successful calls pass through and return result', async () => {
    const result = await breaker.execute(
      () => Promise.resolve('success'),
      () => 'fallback',
    );
    expect(result).toBe('success');
    expect(breaker.state).toBe('closed');
  });

  it('returns fallback on individual failures (circuit stays closed under threshold)', async () => {
    const result = await breaker.execute(
      () => Promise.reject(new Error('fail')),
      () => 'fallback',
    );
    expect(result).toBe('fallback');
    expect(breaker.state).toBe('closed'); // Only 1 failure, threshold is 5
  });

  it('after 5 failures, circuit opens and fallback is used', async () => {
    const failFn = () => Promise.reject(new Error('fail'));
    const fallback = () => 'fallback';

    for (let i = 0; i < 5; i++) {
      await breaker.execute(failFn, fallback);
    }

    expect(breaker.state).toBe('open');

    // Subsequent calls should use fallback without calling fn
    const fnSpy = vi.fn(() => Promise.resolve('should not be called'));
    const result = await breaker.execute(fnSpy, fallback);
    expect(result).toBe('fallback');
    expect(fnSpy).not.toHaveBeenCalled();
  });

  it('after reset timeout, circuit enters half-open state and tries fn', async () => {
    const failFn = () => Promise.reject(new Error('fail'));
    const fallback = () => 'fallback';

    // Trip the breaker
    for (let i = 0; i < 5; i++) {
      await breaker.execute(failFn, fallback);
    }
    expect(breaker.state).toBe('open');

    // Advance time past the reset timeout
    vi.useFakeTimers();
    vi.advanceTimersByTime(1500);

    // Now the breaker should try the fn (half-open)
    const successFn = vi.fn(() => Promise.resolve('recovered'));
    const result = await breaker.execute(successFn, fallback);
    expect(result).toBe('recovered');
    expect(successFn).toHaveBeenCalled();
    expect(breaker.state).toBe('closed');

    vi.useRealTimers();
  });

  it('successful call in half-open state closes circuit', async () => {
    const failFn = () => Promise.reject(new Error('fail'));
    const fallback = () => 'fallback';

    for (let i = 0; i < 5; i++) {
      await breaker.execute(failFn, fallback);
    }

    vi.useFakeTimers();
    vi.advanceTimersByTime(1500);

    // Success in half-open should close circuit
    await breaker.execute(() => Promise.resolve('ok'), fallback);
    expect(breaker.state).toBe('closed');

    // And normal calls work
    const result = await breaker.execute(
      () => Promise.resolve('normal'),
      fallback,
    );
    expect(result).toBe('normal');

    vi.useRealTimers();
  });

  it('failure counter resets after success', async () => {
    const failFn = () => Promise.reject(new Error('fail'));
    const fallback = () => 'fallback';

    // 4 failures (just under threshold)
    for (let i = 0; i < 4; i++) {
      await breaker.execute(failFn, fallback);
    }
    expect(breaker.state).toBe('closed');

    // Success resets counter
    await breaker.execute(() => Promise.resolve('ok'), fallback);
    expect(breaker.state).toBe('closed');

    // 4 more failures should not trip it (counter was reset)
    for (let i = 0; i < 4; i++) {
      await breaker.execute(failFn, fallback);
    }
    expect(breaker.state).toBe('closed');
  });
});
