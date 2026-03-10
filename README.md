# ⚡ Next.js Starter

A sample project covering the essential Next.js concepts: frontend rendering strategies, API routes (backend), and proxy rewrites.

## 🚀 Getting Started

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 📁 What's Inside

| Path | What it demonstrates |
|---|---|
| `app/page.tsx` | **SSR** — Server Component, rendered on every request |
| `app/about/page.tsx` | **SSG** — Static page, built at compile time |
| `app/dashboard/page.tsx` | **CSR** — `"use client"` component with `useState` + `useEffect` |
| `app/api/hello/route.ts` | **API Route** — Simple GET endpoint |
| `app/api/users/route.ts` | **API Route** — GET + POST with request parsing |
| `next.config.js` | **Proxy Rewrites** — `/api/proxy/*` → external API |
| `lib/api.ts` | Shared fetch utilities with cache options |
| `components/UserCard.tsx` | Reusable component |

## 🔀 Proxy Rewrite

In `next.config.js`:

```js
rewrites: [
  { source: '/api/proxy/:path*', destination: 'https://jsonplaceholder.typicode.com/:path*' }
]
```

Now `fetch('/api/proxy/posts')` in your app hits `jsonplaceholder.typicode.com/posts` — no CORS, URL is hidden from browser.

## 🌐 Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

Or just push to GitHub and connect the repo at [vercel.com](https://vercel.com) — zero config needed.

## 🔑 Environment Variables

```bash
cp .env.example .env.local
# Fill in your values
```

On Vercel: set them in **Project Settings → Environment Variables**.

- `NEXT_PUBLIC_*` → available in browser + server  
- Everything else → server only (safe for secrets)
