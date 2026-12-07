// Canonical public origin, shared by app/sitemap.ts and app/robots.ts.
// Set SITE_URL to the canonical domain. The Vercel fallback differs per
// Vercel project, so it is only a safety net.
export const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");
