import Link from "next/link";
import { desc, isNull } from "drizzle-orm";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { togglePublish } from "./actions";
import DeletePostButton from "./DeletePostButton";

export const dynamic = "force-dynamic";

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "—";
  return new Date(isoDate).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" });
}

export default async function AdminBlogPage() {
  const allPosts = await db.select().from(posts).where(isNull(posts.deletedAt)).orderBy(desc(posts.createdAt));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Blog</h1>
          <p className="text-muted">Kelola artikel — publish artikel untuk tampil di halaman publik</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
        >
          + Tambah Artikel
        </Link>
      </div>

      {/* Results Summary */}
      <p className="text-muted">
        Total <span className="text-text font-semibold">{allPosts.length}</span> artikel —{" "}
        <span className="text-green-400 font-semibold">{allPosts.filter((p) => p.status === "published").length} published</span>,{" "}
        <span className="text-yellow-400 font-semibold">{allPosts.filter((p) => p.status === "draft").length} draft</span>
      </p>

      {/* Posts Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 text-muted font-medium">Judul</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Slug</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Status</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Tanggal Publish</th>
                <th className="text-center py-4 px-6 text-muted font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {allPosts.map((post) => (
                <tr key={post.id} className="border-b border-border hover:bg-surface-2 transition-colors">
                  <td className="py-4 px-6 text-text font-medium max-w-xs truncate">{post.title}</td>
                  <td className="py-4 px-6 text-muted text-xs font-mono">{post.slug}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.status === "published" ? "bg-(--color-badge-green-bg) text-(--color-badge-green-text)" : "bg-(--color-badge-yellow-bg) text-(--color-badge-yellow-text)"
                      }`}
                    >
                      {post.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-muted text-xs">{formatDate(post.publishedAt)}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <form action={togglePublish.bind(null, post.id)}>
                        <button type="submit" className="text-blue-400 hover:text-blue-300 font-medium text-xs">
                          {post.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                      </form>
                      <Link href={`/admin/blog/${post.id}/edit`} className="text-text hover:text-text font-medium text-xs">
                        Edit
                      </Link>
                      <DeletePostButton id={post.id} title={post.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {allPosts.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted text-lg">Belum ada artikel</p>
            <Link href="/admin/blog/new" className="mt-4 inline-block text-blue-400 hover:text-blue-300 font-medium">
              Tulis artikel pertama
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
