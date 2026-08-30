import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url"),
  status: text("status", { enum: ["draft", "published"] })
    .notNull()
    .default("draft"),
  // Stored as ISO 8601 text (not an integer epoch) so the raw value is
  // human-readable when browsing the database directly. Drizzle's sqlite
  // `text()` column has no built-in "timestamp" mode, so conversion
  // to/from JS Date happens explicitly in application code.
  publishedAt: text("published_at"),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  // Soft delete: "Delete" in the UI stamps this instead of removing the
  // row. Every read query must exclude rows where this is set.
  deletedAt: text("deleted_at"),
});

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;

const nowIso = sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`;

export const platforms = sqliteTable("platforms", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  // "streaming" = Netflix/Disney+/etc, "app" = non-video subscriptions
  // (ChatGPT, CapCut Pro, Canva Pro, Spotify, ...). Drives the homepage
  // grouping into separate sections — see (public)/page.tsx.
  category: text("category", { enum: ["streaming", "app"] })
    .notNull()
    .default("streaming"),
  color: text("color").notNull(),
  logo: text("logo").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  longDesc: text("long_desc").notNull(),
  // Small, always-rendered-alongside-the-platform lists — kept as JSON
  // rather than their own tables since they're never queried independently.
  features: text("features", { mode: "json" }).notNull().$type<string[]>(),
  specs: text("specs", { mode: "json" }).notNull().$type<{ label: string; value: string }[]>(),
  rating: real("rating").notNull().default(0),
  reviewCount: integer("review_count").notNull().default(0),
  soldCount: text("sold_count").notNull().default("0"),
  badge: text("badge"),
  status: text("status", { enum: ["draft", "active"] })
    .notNull()
    .default("draft"),
  createdAt: text("created_at").notNull().default(nowIso),
  updatedAt: text("updated_at").notNull().default(nowIso),
  deletedAt: text("deleted_at"),
});

export const paket = sqliteTable("paket", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  platformId: integer("platform_id")
    .notNull()
    .references(() => platforms.id),
  duration: text("duration").notNull(), // e.g. "1 Bulan"
  durationMonths: integer("duration_months").notNull(),
  price: integer("price").notNull(),
  originalPrice: integer("original_price").notNull(),
  popular: integer("popular", { mode: "boolean" }).notNull().default(false),
  status: text("status", { enum: ["draft", "active"] })
    .notNull()
    .default("draft"),
  createdAt: text("created_at").notNull().default(nowIso),
  updatedAt: text("updated_at").notNull().default(nowIso),
  deletedAt: text("deleted_at"),
});

export type Platform = typeof platforms.$inferSelect;
export type NewPlatform = typeof platforms.$inferInsert;
export type Paket = typeof paket.$inferSelect;
export type NewPaket = typeof paket.$inferInsert;

// Admin/staff accounts (RBAC). Auth looks up this table by email — no more
// env-var-only credential. Passwords are bcrypt hashes, never plain text.
export const admins = sqliteTable("admins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["admin", "staff"] })
    .notNull()
    .default("staff"),
  status: text("status", { enum: ["active", "inactive"] })
    .notNull()
    .default("active"),
  createdAt: text("created_at").notNull().default(nowIso),
  updatedAt: text("updated_at").notNull().default(nowIso),
  deletedAt: text("deleted_at"),
});

export type Admin = typeof admins.$inferSelect;
export type NewAdmin = typeof admins.$inferInsert;
