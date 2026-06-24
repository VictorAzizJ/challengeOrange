# No Signal Still Feeling

An exhibition experience built with Next.js 15, Tailwind CSS 4, Framer Motion, GSAP, and Convex.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Convex

```bash
npx convex dev
```

Copy the deployment URL into `.env.local` as `NEXT_PUBLIC_CONVEX_URL`.

## Stack

- **Next.js 15** — App Router, TypeScript
- **Tailwind CSS 4** — Custom orange palette, typography, grain overlays
- **Framer Motion** — Page transitions and scroll reveals
- **GSAP** — Track room interactions
- **Convex** — Guestbook backend

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run convex:dev` | Start Convex dev sync |
