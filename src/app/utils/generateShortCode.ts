import crypto from "crypto";

export function generateShortCode(url: string, attempt: number = 0) {
  // normalize the url so same url always generates same code
  const normalized = url.trim().toLowerCase();
  const input = attempt === 0 ? normalized : `${normalized}-${attempt}`;

  // md5 - for consistent hashing
  // base64url - for url-safe characters
  const hash = crypto.createHash("md5").update(input).digest("base64url");

  return hash.slice(0, 8);
}
