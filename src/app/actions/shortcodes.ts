"use server";

import { generateShortCode } from "../utils/generateShortCode";
import { saveShortCode, getUrl, ratelimit } from "../utils/redis-storage";

export type ShortenUrlResponse = {
  originalUrl: string;
  shortCode: string;
  message?: string;
  error?: string;
  rateLimitInfo?: {
    limit: number;
    remaining: number;
    reset: number;
  };
};

export async function createShortCode(url: string): Promise<ShortenUrlResponse> {
  const { success, limit, remaining, reset } = await ratelimit.limit("global");
  const rateLimitInfo = { limit, remaining, reset };

  const baseResponse = {
    originalUrl: url,
    shortCode: "",
    rateLimitInfo,
  };

  if (!success) {
    return {
      ...baseResponse,
      error: "Rate limit exceeded.",
    };
  }

  const invalidErrorMessage = getInvalidUrlMessage(url);

  if (invalidErrorMessage) {
    return {
      ...baseResponse,
      error: invalidErrorMessage,
    };
  }

  const shortCode = generateShortCode(url);
  const existingUrl = await getUrl(shortCode);

  // Handle case when different URLs produce the same short URL
  if (existingUrl && existingUrl !== url) {
    return {
      ...baseResponse,
      error: "Short code collision detected. Please try again.",
    };
  }

  if (!existingUrl) {
    await saveShortCode(shortCode, url);
  }

  return {
    originalUrl: url,
    shortCode,
    message: existingUrl ? "URL was already shortened" : "Short URL generated",
    rateLimitInfo,
  };
}

const getInvalidUrlMessage = (url?: string): string | undefined => {
  if (!url) return "URL is required";

  try {
    const parsedUrl = new URL(url);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return "Only HTTP and HTTPS protocols are allowed";
    }
  } catch {
    return "Invalid URL format";
  }
};

