import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
});

// using redis hash to store all mappings in one key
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

