"use server";

import { and, eq, isNull } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { platforms, paket } from "@/db/schema";
import { slugify } from "@/lib/slugify";

function isUniqueConstraintError(err: unknown): boolean {
  // Drizzle wraps the driver's error in a DrizzleQueryError whose own
  // .message is just "Failed query: ..." — the actual SQLite message
  // ("UNIQUE constraint failed: ...") lives on .cause, so walk the chain.
  let current: unknown = err;
  while (current instanceof Error) {
    if (/UNIQUE constraint failed/i.test(current.message)) return true;
    current = current.cause;
  }
  return false;
}

function nowIso() {
  return new Date().toISOString();
}

// ---------- Platforms ----------

function readPlatformFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const category = formData.get("category") === "app" ? "app" : "streaming";
  const color = String(formData.get("color") ?? "").trim();
  const logo = String(formData.get("logo") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const longDesc = String(formData.get("longDesc") ?? "").trim();
  const featuresRaw = String(formData.get("features") ?? "");
  const specsRaw = String(formData.get("specs") ?? "");
  const rating = Number(formData.get("rating") ?? 0);
  const reviewCount = Number(formData.get("reviewCount") ?? 0);
  const soldCount = String(formData.get("soldCount") ?? "").trim();
  const badge = String(formData.get("badge") ?? "").trim();
  const status = formData.get("status") === "active" ? "active" : "draft";

  const features = featuresRaw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const specs = specsRaw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split(":");
      return { label: label.trim(), value: rest.join(":").trim() };
    });

  return {
    name,
    slug: slugify(slugInput || name),
    category: category as "streaming" | "app",
    color,
    logo,
    tagline,
    description,
    longDesc,
    features,
    specs,
    rating,
    reviewCount,
    soldCount,
    badge: badge || null,
    status: status as "draft" | "active",
  };
}

export async function createPlatform(formData: FormData) {
  const fields = readPlatformFields(formData);

  if (!fields.name || !fields.slug || !fields.color || !fields.logo || !fields.description || !fields.longDesc) {
    redirect("/admin/produk/new?error=missing-fields");
  }

  try {
    await db.insert(platforms).values(fields);
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect("/admin/produk/new?error=duplicate-slug");
    }
    throw err;
  }

  revalidatePath("/admin/produk");
  revalidatePath("/");
  revalidatePath(`/produk/${fields.slug}`);
  redirect("/admin/produk");
}

export async function updatePlatform(currentSlug: string, formData: FormData) {
  const fields = readPlatformFields(formData);

  if (!fields.name || !fields.slug || !fields.color || !fields.logo || !fields.description || !fields.longDesc) {
    redirect(`/admin/produk/${currentSlug}/edit?error=missing-fields`);
  }

  const [existing] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, currentSlug), isNull(platforms.deletedAt)));
  if (!existing) redirect("/admin/produk");

  try {
    await db
      .update(platforms)
      .set({ ...fields, updatedAt: nowIso() })
      .where(eq(platforms.id, existing.id));
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect(`/admin/produk/${currentSlug}/edit?error=duplicate-slug`);
    }
    throw err;
  }

  revalidatePath("/admin/produk");
  revalidatePath("/");
  revalidatePath(`/produk/${existing.slug}`);
  revalidatePath(`/produk/${fields.slug}`);
  redirect("/admin/produk");
}

export async function deletePlatform(slug: string) {
  const [existing] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  if (existing) {
    await db.update(platforms).set({ deletedAt: nowIso() }).where(eq(platforms.id, existing.id));
    revalidatePath("/admin/produk");
    revalidatePath("/");
    revalidatePath(`/produk/${existing.slug}`);
  }
}

export async function togglePlatformStatus(slug: string) {
  const [existing] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  if (!existing) return;

  const nextStatus = existing.status === "active" ? "draft" : "active";
  await db.update(platforms).set({ status: nextStatus, updatedAt: nowIso() }).where(eq(platforms.id, existing.id));

  revalidatePath("/admin/produk");
  revalidatePath("/");
  revalidatePath(`/produk/${existing.slug}`);
}

// ---------- Paket ----------

function readPaketFields(formData: FormData) {
  const duration = String(formData.get("duration") ?? "").trim();
  const durationMonths = Number(formData.get("durationMonths") ?? 0);
  const price = Number(formData.get("price") ?? 0);
  const originalPrice = Number(formData.get("originalPrice") ?? 0);
  const popular = formData.get("popular") === "on";
  const status = formData.get("status") === "active" ? "active" : "draft";

  return {
    duration,
    durationMonths,
    price,
    originalPrice,
    popular,
    status: status as "draft" | "active",
  };
}

async function getActivePlatformBySlug(slug: string) {
  const [platform] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  return platform ?? null;
}

export async function createPaket(platformSlug: string, formData: FormData) {
  const fields = readPaketFields(formData);

  if (!fields.duration || fields.durationMonths <= 0 || fields.price <= 0 || fields.originalPrice <= 0) {
    redirect(`/admin/produk/${platformSlug}/paket/new?error=missing-fields`);
  }

  const platform = await getActivePlatformBySlug(platformSlug);
  if (!platform) redirect("/admin/produk");

  await db.insert(paket).values({ ...fields, platformId: platform.id });

  revalidatePath(`/admin/produk/${platformSlug}/paket`);
  revalidatePath("/");
  redirect(`/admin/produk/${platformSlug}/paket`);
}

export async function updatePaket(platformSlug: string, paketId: number, formData: FormData) {
  const fields = readPaketFields(formData);

  if (!fields.duration || fields.durationMonths <= 0 || fields.price <= 0 || fields.originalPrice <= 0) {
    redirect(`/admin/produk/${platformSlug}/paket/${paketId}/edit?error=missing-fields`);
  }

  await db
    .update(paket)
    .set({ ...fields, updatedAt: nowIso() })
    .where(eq(paket.id, paketId));

  revalidatePath(`/admin/produk/${platformSlug}/paket`);
  revalidatePath("/");
  redirect(`/admin/produk/${platformSlug}/paket`);
}

export async function deletePaket(platformSlug: string, paketId: number) {
  const [existing] = await db
    .select()
    .from(paket)
    .where(and(eq(paket.id, paketId), isNull(paket.deletedAt)));
  if (existing) {
    await db.update(paket).set({ deletedAt: nowIso() }).where(eq(paket.id, paketId));
    revalidatePath(`/admin/produk/${platformSlug}/paket`);
    revalidatePath("/");
  }
}

export async function togglePaketStatus(platformSlug: string, paketId: number) {
  const [existing] = await db
    .select()
    .from(paket)
    .where(and(eq(paket.id, paketId), isNull(paket.deletedAt)));
  if (!existing) return;

  const nextStatus = existing.status === "active" ? "draft" : "active";
  await db.update(paket).set({ status: nextStatus, updatedAt: nowIso() }).where(eq(paket.id, paketId));

  revalidatePath(`/admin/produk/${platformSlug}/paket`);
  revalidatePath("/");
}
