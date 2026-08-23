"use client";

import type { Admin } from "@/db/schema";

const ERROR_MESSAGES: Record<string, string> = {
  "missing-fields": "Nama dan email wajib diisi (password minimal 6 karakter).",
  "duplicate-email": "Email sudah dipakai akun lain.",
  "weak-password": "Password baru minimal 6 karakter.",
  "cannot-modify-self": "Tidak bisa mengubah role/status akun sendiri jadi non-admin/non-aktif.",
  "last-admin": "Tidak bisa mengubah akun ini — minimal harus ada 1 admin aktif.",
};

export default function AccountForm({
  account,
  action,
  error,
  isSelf,
}: {
  account?: Admin;
  action: (formData: FormData) => void;
  error?: string;
  isSelf?: boolean;
}) {
  return (
    <form action={action} className="space-y-6">
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-6 py-3 rounded-lg">
          {ERROR_MESSAGES[error] ?? "Terjadi kesalahan, coba lagi."}
        </div>
      )}

      <div className="bg-surface rounded-xl p-6 border border-border space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
              Nama <span className="text-red-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={account?.name}
              placeholder="Nama lengkap"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={account?.email}
              placeholder="nama@digiflix.id"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-muted mb-2">
            Password {account ? "(kosongkan jika tidak ganti)" : <span className="text-red-400">*</span>}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required={!account}
            placeholder={account ? "••••••••" : "Minimal 6 karakter"}
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-muted mb-3">Role</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="role" value="staff" defaultChecked={!account || account.role === "staff"} className="accent-blue-600" />
            <span className="text-text text-sm">Staff — Dashboard, Blog, Produk</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="role" value="admin" defaultChecked={account?.role === "admin"} className="accent-blue-600" />
            <span className="text-text text-sm">Admin — semua akses + Pengaturan</span>
          </label>
        </div>
        {isSelf && <p className="text-xs text-muted mt-2">Tidak bisa mengubah role akun sendiri.</p>}
      </div>

      {account && (
        <div className="bg-surface rounded-xl p-6 border border-border">
          <label className="block text-sm font-medium text-muted mb-3">Status</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="active" defaultChecked={account.status === "active"} className="accent-blue-600" />
              <span className="text-text text-sm">Aktif</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="inactive" defaultChecked={account.status === "inactive"} className="accent-blue-600" />
              <span className="text-text text-sm">Nonaktif (tidak bisa login)</span>
            </label>
          </div>
          {isSelf && <p className="text-xs text-muted mt-2">Tidak bisa menonaktifkan akun sendiri.</p>}
        </div>
      )}

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold rounded-lg transition-all"
        >
          {account ? "Simpan Perubahan" : "Buat Akun"}
        </button>
        <a href="/admin/pengaturan/pengguna" className="px-8 py-3 bg-border hover:bg-surface-2 text-text font-semibold rounded-lg transition-colors">
          Batal
        </a>
      </div>
    </form>
  );
}
