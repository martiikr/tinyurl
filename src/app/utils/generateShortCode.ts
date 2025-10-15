import crypto from "crypto";

export function generateShortCode(url: string) {
  // normalize the url so same url always generates same code
  const normalized = url.trim().toLowerCase();

  // md5 - for consistent hashing
  // base64url - for url-safe characters
  const hash = crypto.createHash("md5").update(normalized).digest("base64url");

  return hash.slice(0, 8);
}
