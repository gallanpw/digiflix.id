import type { Metadata } from "next";
import Link from "next/link";
import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { db } from "@/db";
import { posts } from "@/db/schema";

export const dynamic = "force-dynamic";

async function getPublishedPost(slug: string) {
  const [post] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.slug, slug), eq(posts.status, "published"), isNull(posts.deletedAt)));
  return post ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan — Digiflix" };
  return {
    title: `${post.title} — Digiflix`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-(--color-muted) mb-8">
        <Link href="/" className="hover:text-(--color-primary) transition-colors">
          Beranda
        </Link>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/blog" className="hover:text-(--color-primary) transition-colors">
          Blog
        </Link>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-(--color-text) truncate">{post.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm text-(--color-muted) mb-2">{formatDate(post.publishedAt)}</p>
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-4 text-balance">{post.title}</h1>
        <p className="text-(--color-muted) leading-relaxed">{post.excerpt}</p>
      </div>

      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- external, unpredictable URLs entered via admin
        <img src={post.coverImageUrl} alt={post.title} className="w-full h-auto rounded-2xl border border-(--color-border) mb-10" />
      )}

      {/* Content */}
      <div>
        <ReactMarkdown
          components={{
            h2: (props) => <h2 className="text-xl font-bold text-(--color-text) mt-8 mb-3" {...props} />,
            h3: (props) => <h3 className="text-lg font-bold text-(--color-text) mt-6 mb-2" {...props} />,
            p: (props) => <p className="text-(--color-muted) leading-relaxed mb-4" {...props} />,
            ul: (props) => <ul className="list-disc list-inside text-(--color-muted) space-y-1.5 mb-4" {...props} />,
            ol: (props) => <ol className="list-decimal list-inside text-(--color-muted) space-y-1.5 mb-4" {...props} />,
            li: (props) => <li className="leading-relaxed" {...props} />,
            strong: (props) => <strong className="text-(--color-text) font-semibold" {...props} />,
            a: (props) => <a className="text-(--color-primary) hover:underline" {...props} />,
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      {/* Back link */}
      <div className="mt-12 pt-6 border-t border-(--color-border)">
        <Link href="/blog" className="text-sm font-semibold text-(--color-primary) hover:underline inline-flex items-center gap-1">
          <svg className="w-3.5 h-3.5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          Kembali ke Blog
        </Link>
      </div>
    </div>
  );
}
