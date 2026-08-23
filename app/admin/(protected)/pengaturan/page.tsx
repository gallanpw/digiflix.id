"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminPengaturanPage() {
  const [storeName, setStoreName] = useState("Digiflix");
  const [storeEmail, setStoreEmail] = useState("admin@digiflix.id");
  const [phone, setPhone] = useState("081234567890");
  const [address, setAddress] = useState("Jl. Contoh No. 123, Jakarta");
  const [successMessage, setSuccessMessage] = useState("");

  function saveSettings() {
    setSuccessMessage("Pengaturan berhasil disimpan!");
    setTimeout(() => setSuccessMessage(""), 3000);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Pengaturan</h1>
        <p className="text-muted">Kelola pengaturan toko dan akun Anda</p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-500/20 border border-green-500/50 text-green-300 px-6 py-3 rounded-lg flex items-center justify-between">
          <span>{successMessage}</span>
          <button onClick={() => setSuccessMessage("")} className="text-green-300 hover:text-green-200">
            ✕
          </button>
        </div>
      )}

      {/* Kelola Pengguna */}
      <div className="bg-surface rounded-xl p-6 border border-border flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text mb-1">Kelola Pengguna</h3>
          <p className="text-muted text-sm">Atur akun admin & staff yang bisa masuk ke panel ini</p>
        </div>
        <Link
          href="/admin/pengaturan/pengguna"
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-text font-semibold rounded-lg transition-colors text-sm shrink-0"
        >
          Kelola Pengguna →
        </Link>
      </div>

      {/* Store Settings */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold text-text mb-6">Informasi Toko</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted mb-2">Nama Toko</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-2">Email Toko</label>
              <input
                type="email"
                value={storeEmail}
                onChange={(e) => setStoreEmail(e.target.value)}
                className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">Telepon</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-2">Alamat</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <button
          onClick={saveSettings}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold rounded-lg transition-all transform hover:scale-105"
        >
          Simpan Pengaturan
        </button>
        <button className="px-8 py-3 bg-border hover:bg-surface-2 text-text font-semibold rounded-lg transition-colors">Batal</button>
      </div>
    </div>
  );
}
