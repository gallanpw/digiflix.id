import { and, asc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { platforms, paket } from "@/db/schema";
import type { Paket } from "@/db/schema";
import type { PlatformWithPaket } from "./product-format";

export type { PlatformWithPaket } from "./product-format";
export { formatPrice, getDiscount } from "./product-format";

// Data layer for the public storefront — reads only active, non-deleted
// rows so a platform/paket the admin sets to draft (or soft-deletes)
// disappears from (public) immediately.
//
// Server-only in practice: this file imports `@/db`, whose module-level
// createClient() call must never end up in a client bundle. Client
// Components needing formatPrice/getDiscount/PlatformWithPaket should
// import "./product-format" directly, not this file — see its header
// comment for why.

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const bigint = Number.parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

async function getActivePaketForPlatform(platformId: number): Promise<Paket[]> {
  return db
    .select()
    .from(paket)
    .where(and(eq(paket.platformId, platformId), eq(paket.status, "active"), isNull(paket.deletedAt)))
    .orderBy(asc(paket.durationMonths));
}

export async function getActivePlatforms(): Promise<PlatformWithPaket[]> {
  const rows = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.status, "active"), isNull(platforms.deletedAt)));

  const result: PlatformWithPaket[] = [];
  for (const platform of rows) {
    const paketRows = await getActivePaketForPlatform(platform.id);
    result.push({ ...platform, colorLight: hexToRgba(platform.color, 0.15), paket: paketRows });
  }
  return result;
}

export async function getActivePlatformBySlug(slug: string): Promise<PlatformWithPaket | null> {
  const [platform] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), eq(platforms.status, "active"), isNull(platforms.deletedAt)));
  if (!platform) return null;

  const paketRows = await getActivePaketForPlatform(platform.id);
  return { ...platform, colorLight: hexToRgba(platform.color, 0.15), paket: paketRows };
}
