import "server-only";

/**
 * Simple in-memory fixed-window rate limiter. Adequate for a single-instance
 * deployment; for multi-instance hosting swap for a shared store (e.g. Redis).
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, b] of buckets) if (b.resetAt < now) buckets.delete(k);
    }
    return { ok: true };
  }
  bucket.count += 1;
  return { ok: bucket.count <= limit };
}
