<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project: বাজার দর (BazarDor)

Bangla market-price site, Next.js 16 App Router. All UI copy, dates and numerals are Bangla (`lang="bn"`, Hind Siliguri font).

### Commands

- `npm run lint` — plain `eslint` (Next 16 has no `next lint`). `npm run build` — Turbopack. Run both after changes; **there is no test suite**, so lint + build + manual route checks on `npx next start -p 3100` is the whole verification loop.

### Hard constraints

- **Plain JavaScript only** — no `.ts`/`.tsx` files, no TypeScript deps (explicit project decision). `jsconfig.json` maps `@/*` → `./src/*`.
- `.env` holds real secrets — never print values. `.env*` is git-ignored except `.env.example` (empty values, must stay committed).
- The two `<!-- BEGIN:nextjs-agent-* -->` blocks above are re-added by `next dev`; keep them committed unchanged.
- Code comments cite `docs/SPEC.md` sections — that file and `design/` were removed from the repo; the comments are historical pointers only, don't hunt for the files.

### Next.js 16 gotchas (verified in this repo)

- `params` / `searchParams` are Promises — always `await` them in pages.
- **Streaming status codes:** once the shell flushes (any `loading.js` or `<Suspense>`), `notFound()` and `redirect()` in the page return HTTP **200**, not 404/307. Not-found UI arrives in the RSC payload; redirects are emitted as `<meta id="__next-page-redirect" http-equiv="refresh">`. Documented behavior (see `node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md` → "Status codes") — not a bug to fix.
- ESLint `react-hooks/set-state-in-effect` rejects `useEffect(() => setOpen(false), [path])`. Use the adjust-during-render pattern: `if (lastPath !== path) { setLastPath(path); setOpen(false); }`.

### Architecture

- Routes: `/`, `/category/[slug]`, `/product/[slug]` (protected), `/profile` + `/profile/update` (protected), `/signin`, `/signup`, `/api/auth/[...all]`.
- Root layout order matters: skip-link → Header → `<Suspense>` Ticker → `<main id="main-content">` → Footer → Toaster → UrlToasts. Skip link targets `#main-content`; header is sticky (116px) and `#সব-পণ্য` uses `scroll-mt-33` (132px).
- Auth = Better Auth + MongoDB: `src/lib/auth.js` (server; `nextCookies()` must be the last plugin), `src/lib/auth-client.js` (React), handler at `api/auth/[...all]`. Google/GitHub register only when both keys of the pair exist in `.env`.
- Protected pages run `auth.api.getSession({ headers: await headers() })` server-side and `redirect('/signin?reason=auth&callbackUrl=…')`. The toast fires from `UrlToasts` reading the URL param — it removes only that param and keeps `callbackUrl`.
- Every route renders dynamic (ƒ): `src/lib/api.js` uses `cache: "no-store"` plus React `cache()` dedupe.

### Data layer

- Three base URLs in `src/lib/api.js`, tried in order: 4xx throws immediately; 5xx/network/timeout falls through to the next; all fail → throws a Bangla error so `error.js` shows a retry. `isDynamicServerError()` is rethrown so Next can mark the route dynamic.
- `/products/<slug>` lookup does not work on the API — fetch the list and find by slug (`getProductBySlug`).
- Category slugs are fixed: `chal, dal, tel, sobji, mach, mangsho, dim-dui, mosla` (`CATEGORY_SLUGS`). Invalid slug → `notFound()`.

### Conventions

- Price direction colors exist only in `PRICE_COLORS` (`src/lib/constants.js`): up `#1a9951`, down `#d03739`, flat gray. Format every number with `toBnNumber` — never render raw digits.
- Commit phase-wise with `feat:`/`chore:` messages and include the AGENTS.md blocks in the commit.
- PowerShell gotcha: `[slug]` / `[...all]` in paths act as wildcards for `Get-Content` and `git add` — add the parent directory instead (`git add src/app/category`) or use the edit tool.
