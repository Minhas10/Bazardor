# বাজার দর — BazarDor

A Bangla-language daily market-price website built with Next.js (App Router). It shows today's
prices and day-over-day changes for everyday goods (rice, lentils, oil, vegetables, fish, meat,
eggs, spices) across markets in all eight divisions of Bangladesh.

## Features

- **Home page** — hero section, a scrolling price ticker, "দাম বাড়ছে ▲" (risers) and
  "দাম কমছে ▼" (fallers) sections with the top 6 movers, and a sortable grid of all products.
- **Category pages** — `/category/[slug]` for `chal`, `dal`, `tel`, `sobji`, `mach`, `mangsho`,
  `dim-dui`, `mosla`, each with its own product grid and sort control.
- **Product details** — `/product/[slug]` (login required): summary stats (lowest / highest /
  average price) plus a market-wise table of min / max / average, sorted by average price.
- **Authentication** — email/password sign-up and sign-in with Better Auth (MongoDB adapter),
  plus Google and GitHub social login (enabled automatically when the keys are configured).
- **Profile** — `/profile` shows account info; `/profile/update` edits the display name.
- **Protected routes** — product, profile and update pages redirect logged-out visitors to
  `/signin?reason=auth&callbackUrl=…` with a Bangla toast.
- **States** — loading skeletons per route, a friendly error boundary with retry, and a
  Bangla 404 page covering unknown URLs, invalid category slugs and unknown products.
- **UI** — sticky header with category chips, responsive layout, `react-hot-toast` notices,
  Hind Siliguri font, daisyUI light theme, Bangla numerals throughout.

## Tech stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router, React 19, Turbopack)        |
| Styling    | Tailwind CSS 4 + daisyUI 5                          |
| Auth       | Better Auth + `@better-auth/mongo-adapter`          |
| Database   | MongoDB (sessions / users)                          |
| Data       | Public market-price JSON APIs (server-side fetch)   |
| Toasts     | react-hot-toast                                     |
| Linting    | ESLint (`eslint-config-next`)                       |
| Language   | Plain JavaScript (no TypeScript)                    |

Prices come from three redundant base URLs, tried in order; the client falls back from one to the
next on 5xx / network errors / timeouts and only throws (so `error.js` can show a retry UI) when
all three fail. 4xx responses fail immediately — a failed API never masquerades as "no products".

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

| Variable              | Purpose                                             |
| --------------------- | --------------------------------------------------- |
| `MONGODB_URI`         | MongoDB connection string (users + sessions)        |
| `BETTER_AUTH_SECRET`  | Secret for signing auth sessions (`openssl rand -base64 32`) |
| `BETTER_AUTH_URL`     | Base URL, e.g. `http://localhost:3000`              |
| `GOOGLE_CLIENT_ID`    | Google OAuth — optional                             |
| `GOOGLE_CLIENT_SECRET`| Google OAuth — optional                             |
| `GITHUB_CLIENT_ID`    | GitHub OAuth — optional                             |
| `GITHUB_CLIENT_SECRET`| GitHub OAuth — optional                             |

Social login buttons only activate when **both** keys of a provider are present, so the app runs
fine with just `MONGODB_URI`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`.

> `.env` is git-ignored; only `.env.example` (with empty values) is committed.

### 3. Run the dev server

```bash
npm run dev
```

Open [https://bazardor-seven-sage.vercel.app](https://bazardor-seven-sage.vercel.app).

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Production build                 |
| `npm run start`   | Serve the production build       |
| `npm run lint`    | Run ESLint                       |

## Project structure

```
src/
├── app/
│   ├── layout.js              # Root layout: header → ticker → main → footer, Toaster
│   ├── page.js                # Home (hero + risers/fallers + all-products grid)
│   ├── loading.js             # Home loading skeleton
│   ├── error.js               # Error boundary with আবার চেষ্টা করুন
│   ├── global-error.js        # Catches root-layout errors
│   ├── not-found.js           # Bangla 404 page
│   ├── category/[slug]/       # Category page (+ loading.js)
│   ├── product/[slug]/        # Protected product details (+ loading.js)
│   ├── profile/               # Profile + profile/update (protected)
│   ├── signin/, signup/       # Auth pages (redirect if already signed in)
│   └── api/auth/[...all]/     # Better Auth route handler
├── components/                # Header, Ticker, ProductCard, grids, forms, etc.
└── lib/
    ├── api.js                 # Server-side API client (3 base URLs, React cache)
    ├── auth.js                # Better Auth server config (MongoDB adapter)
    ├── auth-client.js         # Better Auth React client
    ├── authErrors.js          # Bangla error translation + safe callbackUrl
    ├── format.js              # Bangla numerals, dates, percentages, units
    └── constants.js           # Price colors, category slugs, sort options
```

## Notes

- Server components fetch prices with `cache: "no-store"`, so pages render dynamically.
- Avatars are only loaded from Google (`lh3.googleusercontent.com`) and GitHub
  (`avatars.githubusercontent.com`) hosts; anything else falls back to a letter avatar.
- Price direction colors: **up = green**, **down = red**, unchanged = gray.
