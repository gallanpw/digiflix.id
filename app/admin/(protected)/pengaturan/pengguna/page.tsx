import Link from "next/link";
import { desc, isNull } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { deleteAdmin } from "./actions";
import DeleteAccountButton from "./DeleteAccountButton";

export const dynamic = "force-dynamic";

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" });
}

export default async function AccountsPage() {
  const session = await auth();
  const selfId = session?.user?.id ? Number(session.user.id) : null;

  const accounts = await db.select().from(admins).where(isNull(admins.deletedAt)).orderBy(desc(admins.createdAt));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <nav className="text-sm text-muted mb-2">
            <Link href="/admin/pengaturan" className="hover:text-text transition-colors">
              Pengaturan
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-text">Kelola Pengguna</span>
          </nav>
          <h1 className="text-3xl font-bold text-text mb-2">Kelola Pengguna</h1>
          <p className="text-muted">Akun admin & staff yang bisa masuk ke panel ini</p>
        </div>
        <Link
          href="/admin/pengaturan/pengguna/new"
          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
        >
          + Tambah Akun
        </Link>
      </div>

      {/* Accounts Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 text-muted font-medium">Nama</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Email</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Role</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Status</th>
                <th className="text-left py-4 px-6 text-muted font-medium">Dibuat</th>
                <th className="text-center py-4 px-6 text-muted font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr key={acc.id} className="border-b border-border hover:bg-surface-2 transition-colors">
                  <td className="py-4 px-6 text-text font-medium">
                    {acc.name}
                    {acc.id === selfId && <span className="ml-2 text-xs text-blue-400">(kamu)</span>}
                  </td>
                  <td className="py-4 px-6 text-muted text-xs">{acc.email}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        acc.role === "admin" ? "bg-(--color-badge-purple-bg) text-(--color-badge-purple-text)" : "bg-(--color-badge-blue-bg) text-(--color-badge-blue-text)"
                      }`}
                    >
                      {acc.role === "admin" ? "Admin" : "Staff"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        acc.status === "active" ? "bg-(--color-badge-green-bg) text-(--color-badge-green-text)" : "bg-gray-500/20 text-text"
                      }`}
                    >
                      {acc.status === "active" ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-muted text-xs">{formatDate(acc.createdAt)}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <Link href={`/admin/pengaturan/pengguna/${acc.id}/edit`} className="text-text hover:text-text font-medium text-xs">
                        Edit
                      </Link>
                      {acc.id !== selfId && <DeleteAccountButton action={deleteAdmin.bind(null, acc.id)} name={acc.name} />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
