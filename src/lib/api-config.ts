const SENSITIVE_PATTERNS = ['sk-', 'service_role', 'secret'];

/**
 * Validates that no NEXT_PUBLIC_ env var exposes sensitive values.
 * Call once at app startup (e.g. in a layout or middleware).
 */
export function validatePublicEnvVars(): void {
  if (typeof window !== 'undefined') return; // server-only check

  for (const [key, value] of Object.entries(process.env)) {
    if (!key.startsWith('NEXT_PUBLIC_') || !value) continue;
    for (const pattern of SENSITIVE_PATTERNS) {
      if (value.toLowerCase().includes(pattern)) {
        console.warn(
          `[SEC-05] NEXT_PUBLIC_ env var "${key}" contains sensitive pattern "${pattern}". ` +
            `This value will be exposed to the client bundle. Move it to a server-only env var.`,
        );
      }
    }
  }
}

/**
 * Get an environment variable that must only be read on the server.
 * Throws if called from client-side code.
 */
export function getServerOnlyEnv(key: string): string {
  if (typeof window !== 'undefined') {
    throw new Error(
      `[SEC-05] Attempted to access server-only env var "${key}" on the client. ` +
        `Use a server action or API route instead.`,
    );
  }

  const value = process.env[key];
  if (!value) {
    throw new Error(`[SEC-05] Required server env var "${key}" is not set.`);
  }
  return value;
}

// Auto-validate in development
if (process.env.NODE_ENV === 'development') {
  validatePublicEnvVars();
}
