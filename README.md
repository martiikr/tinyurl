# TinyURL

URL shortener built with Next.js 15 and Redis.

Try it here [https://tinyurl-opal.vercel.app/](https://tinyurl-opal.vercel.app/)

## Features

- Shorten URLs (uses MD5 hash for consistency)
- Same URL always generates the same short code
- Rate limiting: 10 requests per minute
- View all shortened URLs at `/shortcodes`

Built with Next.js 15, Upstash Redis (KV store), and Tailwind CSS.

## Getting Started

Started with the Next.js 15 starter template:
```bash
npx create-next-app@latest
```

Then added the URL shortening logic, Redis storage, and rate limiting.

## Setup

```bash
npm install
```

Create `.env.local`:

```
KV_REST_API_URL=your_upstash_redis_rest_url
KV_REST_API_TOKEN=your_upstash_redis_token
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

```bash
npm run dev
```

## How it works

1. User enters a URL
2. Generate an 8-character code from MD5 hash of the URL (normalized to lowercase)
3. Store the mapping in Redis using a hash
4. When someone visits `/{shortCode}`, look up the original URL and redirect

## Scripts

- `npm run dev` - Dev server
- `npm run build` - Production build
- `npm start` - Start production server

## TODO 

- Handle collision case when different URLs produce same short code
- Add pagination for shortcodes list (gets slow with lots of URLs)
- Maybe move redirect logic to middleware for better performance
- Search/filter on the shortcodes page
- Add TTL for URLs (auto-expire after X days)
- Per-IP rate limiting instead of global
- Unit tests
- Custom short codes (let users pick their own)
