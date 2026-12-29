import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { posts } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog — Digiflix",
  description: "Tips, panduan, dan info seputar Netflix dan layanan langganan digital lainnya.",
};

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogListPage() {
  const publishedPosts = await db
    .select()
    .from(posts)
    .where(and(eq(posts.status, "published"), isNull(posts.deletedAt)))
    .orderBy(desc(posts.publishedAt));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-(--color-muted) mb-8">
        <Link href="/" className="hover:text-(--color-primary) transition-colors">
          Beranda
        </Link>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-(--color-text)">Blog</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">Blog Digiflix</h1>
        <p className="text-(--color-muted)">Tips, panduan, dan info seputar streaming favoritmu</p>
      </div>

      {/* Posts */}
      {publishedPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-(--color-surface) border border-(--color-border) rounded-2xl overflow-hidden hover:border-(--color-primary)/40 transition-colors flex flex-col"
            >
              {post.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- external, unpredictable URLs entered via admin
                <img src={post.coverImageUrl} alt={post.title} className="w-full h-44 object-cover" />
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-(--color-muted) mb-2">{formatDate(post.publishedAt)}</p>
                <h2 className="font-bold text-lg text-(--color-text) mb-2 group-hover:text-(--color-primary) transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-(--color-muted) leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
                <span className="mt-4 text-sm font-semibold text-(--color-primary) inline-flex items-center gap-1">
                  Baca selengkapnya
                  <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-(--color-surface) border border-(--color-border) rounded-2xl">
          <p className="text-(--color-muted)">Belum ada artikel yang dipublikasikan.</p>
        </div>
      )}
    </div>
  );
}
