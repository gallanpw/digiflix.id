"use server";

import bcrypt from "bcryptjs";
import { and, count, eq, isNull, ne } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { admins } from "@/db/schema";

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

async function currentAdminId(): Promise<number | null> {
  const session = await auth();
  const id = session?.user?.id;
  return id ? Number(id) : null;
}

async function activeAdminCount(excludeId?: number): Promise<number> {
  const conditions = [eq(admins.role, "admin"), eq(admins.status, "active"), isNull(admins.deletedAt)];
  if (excludeId !== undefined) conditions.push(ne(admins.id, excludeId));
  const [row] = await db
    .select({ value: count() })
    .from(admins)
    .where(and(...conditions));
  return row?.value ?? 0;
}

export async function createAdmin(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = formData.get("role") === "admin" ? "admin" : "staff";

  if (!name || !email || password.length < 6) {
    redirect("/admin/pengaturan/pengguna/new?error=missing-fields");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await db.insert(admins).values({ name, email, passwordHash, role, status: "active" });
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect("/admin/pengaturan/pengguna/new?error=duplicate-email");
    }
    throw err;
  }

  revalidatePath("/admin/pengaturan/pengguna");
  redirect("/admin/pengaturan/pengguna");
}

export async function updateAdmin(id: number, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = formData.get("role") === "admin" ? "admin" : "staff";
  const status = formData.get("status") === "inactive" ? "inactive" : "active";

  if (!name || !email) {
    redirect(`/admin/pengaturan/pengguna/${id}/edit?error=missing-fields`);
  }

  const [existing] = await db
    .select()
    .from(admins)
    .where(and(eq(admins.id, id), isNull(admins.deletedAt)));
  if (!existing) redirect("/admin/pengaturan/pengguna");

  const selfId = await currentAdminId();
  const isSelf = selfId === id;

  // Guard against locking everyone out: can't demote/deactivate yourself,
  // and can't remove the last remaining active admin.
  if (isSelf && (role !== "admin" || status !== "active")) {
    redirect(`/admin/pengaturan/pengguna/${id}/edit?error=cannot-modify-self`);
  }
  if (existing.role === "admin" && (role !== "admin" || status !== "active")) {
    const remaining = await activeAdminCount(id);
    if (remaining === 0) {
      redirect(`/admin/pengaturan/pengguna/${id}/edit?error=last-admin`);
    }
  }

  const patch: Partial<typeof admins.$inferInsert> = { name, email, role, status, updatedAt: nowIso() };
  if (password) {
    if (password.length < 6) {
      redirect(`/admin/pengaturan/pengguna/${id}/edit?error=weak-password`);
    }
    patch.passwordHash = await bcrypt.hash(password, 10);
  }

  try {
    await db.update(admins).set(patch).where(eq(admins.id, id));
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      redirect(`/admin/pengaturan/pengguna/${id}/edit?error=duplicate-email`);
    }
    throw err;
  }

  revalidatePath("/admin/pengaturan/pengguna");
  redirect("/admin/pengaturan/pengguna");
}

export async function deleteAdmin(id: number) {
  const [existing] = await db
    .select()
    .from(admins)
    .where(and(eq(admins.id, id), isNull(admins.deletedAt)));
  if (!existing) return;

  const selfId = await currentAdminId();
  if (selfId === id) return; // can't delete yourself

  if (existing.role === "admin") {
    const remaining = await activeAdminCount(id);
    if (remaining === 0) return; // can't remove the last admin
  }

  await db.update(admins).set({ deletedAt: nowIso() }).where(eq(admins.id, id));
  revalidatePath("/admin/pengaturan/pengguna");
}
