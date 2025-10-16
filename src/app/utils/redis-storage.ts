import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
});

// global rate limit: 10 requests per minute
export const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "60 s"),
  analytics: true,
});

// using redis hash to store all mappings in one key
// probably should add TTL at some point
export async function saveShortCode(shortCode: string, url: string) {
  await redis.hset("sc:index", { [shortCode]: url });
}

export async function getUrl(shortCode: string) {
  return await redis.hget<string>("sc:index", shortCode);
}

export async function getAllUrls() {
  const urls = await redis.hgetall<Record<string, string>>("sc:index");
  return urls || {};
}

