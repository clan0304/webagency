import "server-only";
import { Redis } from "@upstash/redis";

// Lifetime free-draft quota per account. Backed by Upstash Redis (atomic INCR)
// when configured; otherwise an in-memory counter (resets on restart) so dev
// works without keys. Set FREE_DRAFT_LIMIT to tune the cap.

export const FREE_DRAFT_LIMIT = Number(process.env.FREE_DRAFT_LIMIT ?? 5);

const upstashConfigured = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);

const redis = upstashConfigured
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

// In-memory fallback (per server instance). Not durable — for dev only.
const memory = new Map<string, number>();

const keyFor = (userId: string) => `draft:count:${userId}`;

export type QuotaState = {
  allowed: boolean;
  used: number;
  remaining: number;
  limit: number;
};

/** Atomically count one generation against the user's quota. */
export async function consumeDraftQuota(userId: string): Promise<QuotaState> {
  const limit = FREE_DRAFT_LIMIT;
  const key = keyFor(userId);

  let used: number;
  if (redis) {
    used = await redis.incr(key);
  } else {
    used = (memory.get(key) ?? 0) + 1;
    memory.set(key, used);
  }

  return {
    allowed: used <= limit,
    used: Math.min(used, limit),
    remaining: Math.max(0, limit - used),
    limit,
  };
}

/** Read current usage without consuming (for displaying remaining). */
export async function peekDraftQuota(
  userId: string,
): Promise<Omit<QuotaState, "allowed">> {
  const limit = FREE_DRAFT_LIMIT;
  const key = keyFor(userId);

  let used: number;
  if (redis) {
    used = Number((await redis.get<number>(key)) ?? 0);
  } else {
    used = memory.get(key) ?? 0;
  }

  return {
    used: Math.min(used, limit),
    remaining: Math.max(0, limit - used),
    limit,
  };
}
