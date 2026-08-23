import Link from "next/link";
import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { platforms, paket } from "@/db/schema";
import { togglePaketStatus, deletePaket } from "../../actions";
import DeleteButton from "../../DeleteButton";

export const dynamic = "force-dynamic";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(value);
}

export default async function PlatformPaketPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [platform] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  if (!platform) notFound();

  const platformPaket = await db
    .select()
    .from(paket)
    .where(and(eq(paket.platformId, platform.id), isNull(paket.deletedAt)))
    .orderBy(paket.durationMonths);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <nav className="text-sm text-muted mb-2">
            <Link href="/admin/produk" className="hover:text-text transition-colors">
              Produk
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-text">{platform.name}</span>
          </nav>
          <h1 className="text-3xl font-bold text-text mb-2">Paket {platform.name}</h1>
          <p className="text-muted">Kelola paket durasi & harga — aktifkan untuk tampil di halaman produk</p>
        </div>
        <Link
          href={`/admin/produk/${slug}/paket/new`}
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
        >
          + Tambah Paket
        </Link>
      </div>

      {/* Paket Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 text-muted font-medium">Durasi</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Harga</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Harga Normal</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Populer</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Status</th>
                <th className="text-center py-4 px-6 text-muted font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {platformPaket.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-surface-2 transition-colors">
                  <td className="py-4 px-6 text-text font-medium">{item.duration}</td>
                  <td className="py-4 px-6 text-text font-semibold">{formatCurrency(item.price)}</td>
                  <td className="py-4 px-6 text-muted line-through">{formatCurrency(item.originalPrice)}</td>
                  <td className="py-4 px-6">
                    {item.popular && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-(--color-badge-purple-bg) text-(--color-badge-purple-text)">Populer</span>}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === "active" ? "bg-(--color-badge-green-bg) text-(--color-badge-green-text)" : "bg-(--color-badge-yellow-bg) text-(--color-badge-yellow-text)"
                      }`}
                    >
                      {item.status === "active" ? "Aktif" : "Draft"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <form action={togglePaketStatus.bind(null, slug, item.id)}>
                        <button type="submit" className="text-blue-400 hover:text-blue-300 font-medium text-xs">
                          {item.status === "active" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </form>
                      <Link href={`/admin/produk/${slug}/paket/${item.id}/edit`} className="text-text hover:text-text font-medium text-xs">
                        Edit
                      </Link>
                      <DeleteButton
                        action={deletePaket.bind(null, slug, item.id)}
                        confirmText={`Hapus paket "${item.duration}"? Aksi ini tidak bisa dibatalkan lewat UI.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {platformPaket.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted text-lg">Belum ada paket untuk {platform.name}</p>
            <Link href={`/admin/produk/${slug}/paket/new`} className="mt-4 inline-block text-blue-400 hover:text-blue-300 font-medium">
              Tambah paket pertama
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
