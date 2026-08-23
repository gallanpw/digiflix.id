import type { Platform, Paket } from "@/db/schema";

// Pure, DB-free helpers — safe to import from Client Components. Keep the
// actual db-touching queries in products.ts; importing anything from that
// file (even just a function) drags its top-level `import { db }` into the
// client bundle too, since webpack can't tree-shake away db/index.ts's
// module-level createClient() side effect.

export type PlatformWithPaket = Platform & { colorLight: string; paket: Paket[] };

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID").format(price);
}

export function getDiscount(original: number, price: number): number {
  if (original <= 0) return 0;
  return Math.round(((original - price) / original) * 100);
}
