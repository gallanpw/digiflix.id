"use server";

import { and, eq, isNull } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { posts } from "@/db/schema";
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

function readPostFields(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const coverImageUrl = String(formData.get("coverImageUrl") ?? "").trim();
  const status = formData.get("status") === "published" ? "published" : "draft";

  return {
    title,
    slug: slugify(slugInput || title),
    excerpt,
    content,
    coverImageUrl: coverImageUrl || null,
    status: status as "draft" | "published",
  };
}

export async function createPost(formData: FormData) {
  const fields = readPostFields(formData);

  if (!fields.title || !fields.slug || !fields.excerpt || !fields.content) {
    redirect("/admin/blog/new?error=missing-fields");
  }

  try {
    await db.insert(posts).values({
      ...fields,
      publishedAt: fields.status === "published" ? new Date().toISOString() : null,
    });
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect("/admin/blog/new?error=duplicate-slug");
    }
    throw err;
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect("/admin/blog");
}

export async function updatePost(id: number, formData: FormData) {
  const fields = readPostFields(formData);

  if (!fields.title || !fields.slug || !fields.excerpt || !fields.content) {
    redirect(`/admin/blog/${id}/edit?error=missing-fields`);
  }

  const [existing] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.id, id), isNull(posts.deletedAt)));
  if (!existing) redirect("/admin/blog");

  try {
    await db
      .update(posts)
      .set({
        ...fields,
        // Keep the original publish date if it was already published;
        // stamp a new one only the first time it flips to published.
        publishedAt: fields.status === "published" ? (existing.publishedAt ?? new Date().toISOString()) : existing.publishedAt,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(posts.id, id));
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect(`/admin/blog/${id}/edit?error=duplicate-slug`);
    }
    throw err;
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
  revalidatePath(`/blog/${fields.slug}`);
  redirect("/admin/blog");
}

export async function deletePost(id: number) {
  const [existing] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.id, id), isNull(posts.deletedAt)));
  if (existing) {
    // Soft delete — stamp deletedAt instead of removing the row, so the
    // record (and its history) is recoverable straight from the database.
    await db.update(posts).set({ deletedAt: new Date().toISOString() }).where(eq(posts.id, id));
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${existing.slug}`);
  }
}

export async function togglePublish(id: number) {
  const [existing] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.id, id), isNull(posts.deletedAt)));
  if (!existing) return;

  const nextStatus = existing.status === "published" ? "draft" : "published";

  await db
    .update(posts)
    .set({
      status: nextStatus,
      publishedAt: nextStatus === "published" ? (existing.publishedAt ?? new Date().toISOString()) : existing.publishedAt,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(posts.id, id));

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
}
