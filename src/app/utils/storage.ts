// in-memory storage for now
const urlMap = new Map<string, string>();

export function saveUrl(shortCode: string, url: string) {
  urlMap.set(shortCode, url);
}

export function getUrl(shortCode: string): string | undefined {
  return urlMap.get(shortCode);
}

export function urlExists(shortCode: string): boolean {
  return urlMap.has(shortCode);
}

export function getShortCodeByUrl(url: string): string | undefined {
  for (const [code, storedUrl] of urlMap.entries()) {
    if (storedUrl === url) {
      return code;
    }
  }
  return undefined;
}

