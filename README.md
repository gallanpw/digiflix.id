# Digiflix

Streaming-subscription reseller storefront (Netflix, Disney+ Hotstar, HBO
Max) with a WhatsApp-based ordering flow — there's no cart/checkout, every
"buy" button opens a pre-filled `wa.me` chat instead. Built with Next.js 16
(App Router, TypeScript), Tailwind CSS v4, Drizzle ORM + libSQL/Turso, and
Auth.js v5 for the admin panel.

## Stack

- **Framework:** Next.js 16.3.2 (App Router) — this version has real
  breaking changes vs older Next.js; see `AGENTS.md` before writing code.
- **Styling:** Tailwind CSS v4, light/dark theme via CSS custom properties
  (`app/globals.css`), toggle persisted to `localStorage`.
- **Database:** Drizzle ORM + `@libsql/client` — local SQLite file in dev,
  Turso (managed libSQL) in production, same code either way.
- **Auth:** Auth.js v5, Credentials provider, DB-backed admin/staff
  accounts with role-based access control.
- **Package manager:** pnpm (required — do not use npm/yarn).

## Getting started

```bash
pnpm install
```

Copy `.env.example` to `.env.local` and fill in `AUTH_SECRET` (generate one
with `npx auth secret` or `openssl rand -base64 32`). Leave `DATABASE_URL`
as the default `file:local.db` to use a local SQLite file — no external
service needed for dev.

Push the schema and seed some data:

```bash
pnpm db:push
pnpm db:seed            # blog posts
pnpm db:seed:products   # platforms + paket (Netflix/Disney+/HBO)
pnpm db:seed:admins     # admin@digiflix.id / admin123 (admin)
                        # staff@digiflix.id / staff123 (staff)
```

Then run the dev server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the storefront, or
[http://localhost:3000/admin/login](http://localhost:3000/admin/login) for
the admin panel.

## Project structure

```
app/(public)/       storefront — home, /produk/[slug], /blog, legal pages
app/admin/           /admin/login (public) + /admin/(protected)/* (RBAC)
components/          shared UI (Navbar, Footer, AdminSidebar, ThemeToggle)
db/                  Drizzle schema, client, seed scripts
lib/                 WhatsApp link builder, product data layer, auth helpers
auth.ts              Auth.js v5 config
proxy.ts             Next.js middleware — RBAC + admin login redirect guard
```

Admin panel covers 4 sections: **Dashboard**, **Produk** (platform + paket
CRUD, soft delete), **Blog** (CRUD, draft/published), and **Pengaturan**
(user account management, admin-only).

## Useful scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start dev server |
| `pnpm build` / `pnpm start` | Production build / run |
| `pnpm lint` | ESLint |
| `pnpm db:push` | Sync `db/schema.ts` to the database (dev workflow, no formal migrations) |
| `pnpm db:studio` | Open Drizzle Studio (browse the DB visually) |
| `pnpm db:seed` / `db:seed:products` / `db:seed:admins` | Seed sample data |

## Deploying

1. Create a [Turso](https://turso.tech) database, grab its `libsql://` URL
   and an auth token.
2. In your hosting provider (e.g. Vercel), set `AUTH_SECRET`,
   `DATABASE_URL`, and `DATABASE_AUTH_TOKEN` as environment variables —
   **before** the first deploy, since the DB client is created at module
   import time.
3. Run `pnpm db:push` (pointed at the Turso credentials, e.g. via a local
   `.env.local` temporarily set to them) to sync the schema, then seed.
4. Deploy. No code changes are needed to switch from local SQLite to
   Turso — same client, different env vars.

Change the seeded `admin123`/`staff123` passwords (via Kelola Pengguna)
before going live — they're dev-only defaults.
