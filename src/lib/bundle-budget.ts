// E12-S07: Bundle Budget — size limits for CI enforcement

export interface BundleBudget {
  label: string;
  /** Maximum gzipped size in bytes */
  maxBytes: number;
  /** Human-readable limit */
  maxHuman: string;
}

export const BUNDLE_BUDGETS: BundleBudget[] = [
  {
    label: 'Initial JS (all routes)',
    maxBytes: 300 * 1024, // 300KB gzipped
    maxHuman: '300KB gzipped',
  },
  {
    label: 'Per-route JS',
    maxBytes: 100 * 1024, // 100KB gzipped
    maxHuman: '100KB gzipped',
  },
  {
    label: 'Largest chunk',
    maxBytes: 200 * 1024, // 200KB gzipped
    maxHuman: '200KB gzipped',
  },
];

/**
 * Check a bundle size against the budget and log warnings.
 * Returns true if within budget.
 */
export function checkBudget(label: string, sizeBytes: number): boolean {
  const budget = BUNDLE_BUDGETS.find((b) => b.label === label);
  if (!budget) {
    console.warn(`[BundleBudget] Unknown budget label: ${label}`);
    return true;
  }

  if (sizeBytes > budget.maxBytes) {
    const overBy = ((sizeBytes - budget.maxBytes) / 1024).toFixed(1);
    console.error(
      `[BundleBudget] OVER BUDGET: "${label}" is ${(sizeBytes / 1024).toFixed(1)}KB ` +
        `(limit: ${budget.maxHuman}, over by ${overBy}KB)`,
    );
    return false;
  }

  if (process.env.NODE_ENV === 'development') {
    const usage = ((sizeBytes / budget.maxBytes) * 100).toFixed(0);
    console.log(
      `[BundleBudget] "${label}": ${(sizeBytes / 1024).toFixed(1)}KB / ${budget.maxHuman} (${usage}% used)`,
    );
  }

  return true;
}

/**
 * Validate all budgets against a map of label -> size.
 * Returns false if any budget is exceeded.
 */
export function validateAllBudgets(sizes: Record<string, number>): boolean {
  let allPassed = true;
  for (const [label, size] of Object.entries(sizes)) {
    if (!checkBudget(label, size)) allPassed = false;
  }
  return allPassed;
}
