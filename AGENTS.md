<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Notes — Digiflix

Digiflix is a streaming-subscription reseller storefront (Netflix, Disney+
Hotstar, HBO Max) with a WhatsApp-based ordering flow — there is no real
checkout/payment; every "buy" CTA builds a `wa.me` link (`lib/whatsapp.ts`)
and the sale happens over chat. Keep that model in mind before adding any
cart/payment logic — it isn't wanted.

## Stack

- Next.js 16.3.2 (App Router, TS) — see the breaking-changes warning above,
  it's real for this version.
- Tailwind CSS v4 — tokens live in `app/globals.css` under `@theme`, with
  light/dark overrides via `@media (prefers-color-scheme)` **and**
  `:root[data-theme]` (explicit toggle always wins over system preference).
  Use the shorthand arbitrary-value syntax `bg-(--color-x)`, not
  `bg-[var(--color-x)]` — Tailwind v4 canonical form, keeps VSCode's
  Problems tab clean.
- Drizzle ORM + `@libsql/client` (`db/index.ts`) — SQLite locally
  (`file:local.db`), Turso in production via `DATABASE_URL` +
  `DATABASE_AUTH_TOKEN`, zero code changes either way.
- Auth.js v5 (Credentials provider, JWT sessions) — `auth.ts`. Admin/staff
  accounts are DB-backed (`admins` table, bcrypt hashes), not env vars.

## Data model (`db/schema.ts`)

- `platforms` / `paket` — one-to-many (a platform has many pricing
  packages). Both have `status: "draft" | "active"` and a nullable
  `deletedAt` (soft delete). **Every read must filter
  `eq(status, "active")` + `isNull(deletedAt)` for anything the public
  site shows** — draft/deleted rows must never leak to `(public)`.
- `posts` (blog) — same `status`/`deletedAt` pattern, `"draft" | "published"`.
- `admins` — RBAC roles `"admin" | "staff"`. `staff` is blocked from
  `/admin/pengaturan/*` by `proxy.ts` (checks `req.auth.user.role`).
- Timestamps are ISO 8601 **text**, not integer epoch — SQLite has no
  native datetime type, text was chosen for human-readability when
  browsing the DB directly. Convert to/from `Date` explicitly in app code.
- `paket` intentionally has no "type"/"screens" columns (no Standard vs
  Premium split) — that was in the original static mock data but was
  dropped when the real schema was designed. Don't reintroduce it without
  also adding the columns + admin form fields.
- `platforms.category` (`"streaming" | "app"`, default `"streaming"`) —
  added when the catalog grew past Netflix/Disney+/HBO into non-video
  subscriptions (ChatGPT Plus, CapCut Pro, Canva Pro, Spotify, ...).
  Drives the homepage split into "Streaming" vs "Aplikasi & Tools"
  sections (`(public)/page.tsx`) and has a matching radio in
  `PlatformForm.tsx`. Pick "app" for anything that isn't video streaming.

## Homepage navigation — scroll, not per-product links

`Navbar.tsx`'s "Produk" item is a single `/#produk` anchor link (scrolls
to the homepage's `id="produk"` section), not a route. This is deliberate
— the catalog is expected to keep growing (12 platforms as of Aug 2026,
split across the two categories above) and a per-product nav entry
doesn't scale. **Don't re-add individual platform links to `navLinks`** —
every active platform already renders itself in the homepage's
`ProductGrid` sections purely from the DB query, no code change needed
to add a product to the nav. The section has `scroll-mt-20` so the
sticky navbar doesn't cover it after the jump.

## Server/Client data-fetching boundary

`lib/data/products.ts` (DB-backed queries) and `lib/data/product-format.ts`
(pure helpers: `formatPrice`, `getDiscount`, the `PlatformWithPaket` type)
are deliberately separate files. **A Client Component must only import
from `product-format.ts`.** Importing anything — even a single pure
function — from `products.ts` drags its top-level `import { db } from
"@/db"` into the browser bundle, since webpack can't tree-shake away
`db/index.ts`'s module-level `createClient()` side effect. That crashes
at runtime (`libsql` picks its Web-standard-API client in the browser,
which rejects `file:` URLs). Keep this split pattern for any future
db-touching module that also exports client-safe helpers.

## Rendering strategy

- All DB-backed pages (`(public)/page.tsx`, `/blog`, `/blog/[slug]`,
  `/produk/[slug]`) use `export const dynamic = "force-dynamic"` — data
  must be fresh every request so admin changes (draft/soft-delete) show
  up immediately.
- Every `/admin/*` route is dynamically rendered too, but implicitly: the
  shared `app/admin/(protected)/layout.tsx` calls `auth()` (reads
  cookies), which forces the whole subtree dynamic even on pages with no
  data fetching of their own (e.g. `blog/new`).
- Static legal pages (`/faq`, `/disclaimer`, `/privacy-policy`,
  `/terms-and-conditions`) have no dynamic export and no dynamic API
  calls, so they're prerendered at build time (SSG) — `/faq` is
  `"use client"` for its accordion but that doesn't change this.
- No ISR (`revalidate`) and no client-side data fetching (`useEffect` +
  `fetch`/SWR) anywhere — all data arrives via Server Components or
  Server Actions, `"use client"` is only for local UI state.

## Known gotchas already hit once

- `next/script` with `strategy="beforeInteractive"` must be a child
  inside `<body>`, sibling to `{children}` — not inside a manual `<head>`,
  not a sibling of `<body>`. See `app/layout.tsx`.
- `DrizzleQueryError`'s `.message` is just `"Failed query: ..."` — the
  real SQLite error (e.g. `UNIQUE constraint failed`) is on `.cause`.
  Every `actions.ts` walks the `.cause` chain (`isUniqueConstraintError`)
  instead of regexing `.message` directly.
- SQLite has no boolean/NULL UI affordance in some DB clients — clearing
  a column value by hand in DBeaver can write `''` instead of `NULL`,
  which silently breaks `isNull(deletedAt)` filters. Use DBeaver's
  explicit "Set to NULL" action, not delete-and-leave-blank.
- Turso's dashboard "upload database" feature requires the uploaded
  `.db` file to be in `journal_mode=WAL` (`PRAGMA journal_mode=WAL;` then
  `PRAGMA wal_checkpoint(TRUNCATE);` to flush) — the Drizzle/libSQL
  client's default local mode is `delete`, which Turso rejects.
- Admin login page (`app/admin/login/page.tsx`) intentionally keeps
  hardcoded dark colors instead of theme tokens — it has no `ThemeToggle`
  affordance of its own, so it must not silently follow whatever theme
  was last set from a previous admin session.
- `.env.local` already points `DATABASE_URL`/`DATABASE_AUTH_TOKEN` at the
  Turso prod DB in this project (not `file:local.db`) — running a bare
  `npx drizzle-kit push` or `tsx db/seed-*.ts` in a shell that hasn't
  sourced `.env.local` silently falls back to `local.db` and does
  **nothing** to the DB the app actually reads (dev and prod both use
  whatever `DATABASE_URL` resolves to at runtime). Hit this once: schema
  pushed to `local.db`, homepage crashed with `no such column` because
  Turso never got the migration. Always `set -a; source .env.local; set
  +a` before drizzle-kit/seed commands, then verify against Turso
  directly before assuming a migration landed.
- `db/seed-products-new.ts` is written idempotent on purpose (checks for
  an existing slug before inserting, backfills a missing `paket` row
  instead of skipping the whole platform) — the Turso DB already had a
  manually-added "Prime Video" row before this script existed. Keep new
  batch-seed scripts idempotent the same way; don't assume a fresh table.

## Admin UI components

- `app/admin/(protected)/produk/ColorPicker.tsx` — replaces the raw hex
  `<input>` on the platform form's "Warna Brand" field. Client tidak
  perlu tahu/ketik kode heksadesimal manual: klik swatch bulat (palet
  ala Google Docs, 7×10) untuk pilih warna, popover tertutup otomatis
  saat klik di luar. Text input hex tetap ada di sampingnya dan tetap
  jadi sumber kebenaran (`name="color"`, `required`) — dua arah sinkron,
  jadi override manual (mis. warna brand resmi Netflix `#e50914`) masih
  bisa. Hanya dipasang di `PlatformForm.tsx`; `PaketForm.tsx` tidak
  punya field warna. Kalau field warna baru ditambahkan di form lain,
  pakai ulang komponen ini alih-alih bikin picker baru.

## Deploy

Production DB is Turso (`DATABASE_URL`/`DATABASE_AUTH_TOKEN` env vars,
same client code as local dev). Hosting is Vercel. Set all three env vars
(`AUTH_SECRET`, `DATABASE_URL`, `DATABASE_AUTH_TOKEN`) in the Vercel
project *before* the first deploy — `db/index.ts` creates the libsql
client at module import time, so a missing/wrong `DATABASE_URL` can bite
even on routes that are otherwise fine at build time.
