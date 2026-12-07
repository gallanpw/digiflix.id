import type { MetadataRoute } from "next";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { platforms, posts } from "@/db/schema";

// sitemap.ts is cached by default; render per request so published/unpublished
// articles and products are reflected without a redeploy, like their pages.
export const dynamic = "force-dynamic";

// Set SITE_URL to the canonical domain. The Vercel fallback differs per
// Vercel project, so it is only a safety net.
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

// /admin is private and /lp/* is ads-only traffic, so neither is listed.
const staticPaths = ["", "/blog", "/faq", "/disclaimer", "/privacy-policy", "/terms-and-conditions"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [activePlatforms, publishedPosts] = await Promise.all([
    db
      .select({ slug: platforms.slug, updatedAt: platforms.updatedAt })
      .from(platforms)
      .where(and(eq(platforms.status, "active"), isNull(platforms.deletedAt))),
    db
      .select({ slug: posts.slug, updatedAt: posts.updatedAt })
      .from(posts)
      .where(and(eq(posts.status, "published"), isNull(posts.deletedAt))),
  ]);

  return [
    ...staticPaths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...activePlatforms.map((platform) => ({
      url: `${siteUrl}/produk/${platform.slug}`,
      lastModified: platform.updatedAt,
    })),
    ...publishedPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
    })),
  ];
}
