import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Generated at build time, so a SITE_URL change needs a redeploy.
// /lp/* stays crawlable: ad platforms need to fetch the landing pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
