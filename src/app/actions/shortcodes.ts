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

export async function createShortCode(
  url: string
): Promise<ShortenUrlResponse> {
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

  let shortCode: string;
  let existingUrl: string | null;

  // Try to generate a unique short code
  for (let i = 0; i < 10; i++) {
    shortCode = generateShortCode(url, i);
    existingUrl = await getUrl(shortCode);

    // Found an unused short code
    if (!existingUrl) {
      await saveShortCode(shortCode, url);
      return {
        originalUrl: url,
        shortCode,
        message: "Short URL generated",
        rateLimitInfo,
      };
    }

    // Same URL already exists with this short code
    if (existingUrl === url) {
      return {
        originalUrl: url,
        shortCode,
        message: "URL was already shortened",
        rateLimitInfo,
      };
    }
  }

  // Could not generate a unique short code
  return {
    ...baseResponse,
    error: "Unable to generate a unique short URL. Please try again later.",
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
