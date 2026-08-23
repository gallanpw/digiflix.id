import Link from "next/link";
import { desc, isNull, eq, and } from "drizzle-orm";
import { db } from "@/db";
import { platforms, paket } from "@/db/schema";
import { togglePlatformStatus, deletePlatform } from "./actions";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminProdukPage() {
  const allPlatforms = await db.select().from(platforms).where(isNull(platforms.deletedAt)).orderBy(desc(platforms.createdAt));

  const paketCounts = await Promise.all(
    allPlatforms.map(async (p) => {
      const rows = await db
        .select()
        .from(paket)
        .where(and(eq(paket.platformId, p.id), isNull(paket.deletedAt)));
      return { platformId: p.id, count: rows.length };
    })
  );
  const countByPlatform = new Map(paketCounts.map((p) => [p.platformId, p.count]));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Produk</h1>
          <p className="text-muted">Kelola platform streaming & paketnya — aktifkan untuk tampil di halaman publik</p>
        </div>
        <Link
          href="/admin/produk/new"
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
        >
          + Tambah Platform
        </Link>
      </div>

      {/* Platforms Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 text-muted font-medium">Platform</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Slug</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Paket</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Status</th>
                <th className="text-center py-4 px-6 text-muted font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {allPlatforms.map((platform) => (
                <tr key={platform.id} className="border-b border-border hover:bg-surface-2 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-text font-black text-sm shrink-0"
                        style={{ background: platform.color }}
                      >
                        {platform.logo}
                      </div>
                      <span className="text-text font-medium">{platform.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-muted text-xs font-mono">{platform.slug}</td>
                  <td className="py-4 px-6">
                    <Link href={`/admin/produk/${platform.slug}/paket`} className="text-blue-400 hover:text-blue-300 text-xs font-medium">
                      {countByPlatform.get(platform.id) ?? 0} paket →
                    </Link>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        platform.status === "active" ? "bg-(--color-badge-green-bg) text-(--color-badge-green-text)" : "bg-(--color-badge-yellow-bg) text-(--color-badge-yellow-text)"
                      }`}
                    >
                      {platform.status === "active" ? "Aktif" : "Draft"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <form action={togglePlatformStatus.bind(null, platform.slug)}>
                        <button type="submit" className="text-blue-400 hover:text-blue-300 font-medium text-xs">
                          {platform.status === "active" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </form>
                      <Link href={`/admin/produk/${platform.slug}/edit`} className="text-text hover:text-text font-medium text-xs">
                        Edit
                      </Link>
                      <DeleteButton
                        action={deletePlatform.bind(null, platform.slug)}
                        confirmText={`Hapus platform "${platform.name}"? Aksi ini tidak bisa dibatalkan lewat UI.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {allPlatforms.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted text-lg">Belum ada platform</p>
            <Link href="/admin/produk/new" className="mt-4 inline-block text-blue-400 hover:text-blue-300 font-medium">
              Tambah platform pertama
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
