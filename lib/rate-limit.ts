/**
 * Simple in-process rate limiter for API routes.
 *
 * Uses a sliding-window counter stored in a module-level Map.
 * Suitable for a single-instance Node.js server (portfolio scale).
 * For multi-instance / serverless deployments, swap the store for Redis.
 */

interface RateLimitEntry {
  /** Timestamps (ms) of requests in the current window. */
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

interface RateLimitOptions {
  /** Maximum number of requests allowed inside the window. */
  limit: number;
  /** Sliding-window duration in milliseconds. */
  windowMs: number;
}

interface RateLimitResult {
  success: boolean;
  /** How many requests remain in the current window. */
  remaining: number;
  /** Epoch ms when the oldest request in the window will expire. */
  resetAt: number;
}

/**
 * Check whether `key` (typically an IP address) is within the allowed rate.
 * Mutates the internal store on every call.
 */
export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions,
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;

  const entry = store.get(key) ?? { timestamps: [] };

  // Remove timestamps that have fallen outside the sliding window.
  entry.timestamps = entry.timestamps.filter((t) => t > windowStart);

  const remaining = Math.max(0, limit - entry.timestamps.length);
  const allowed = entry.timestamps.length < limit;

  if (allowed) {
    entry.timestamps.push(now);
  }

  store.set(key, entry);

  const oldestInWindow = entry.timestamps[0] ?? now;
  const resetAt = oldestInWindow + windowMs;

  return { success: allowed, remaining: allowed ? remaining - 1 : 0, resetAt };
}
