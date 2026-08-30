"use client";

import { useState } from "react";
import { slugify } from "@/lib/slugify";
import type { Platform } from "@/db/schema";
import ColorPicker from "./ColorPicker";

const ERROR_MESSAGES: Record<string, string> = {
  "missing-fields": "Nama, slug, warna, logo, dan deskripsi wajib diisi.",
  "duplicate-slug": "Slug sudah dipakai platform lain — ganti slug-nya.",
};

export default function PlatformForm({
  platform,
  action,
  error,
}: {
  platform?: Platform;
  action: (formData: FormData) => void;
  error?: string;
}) {
  const [name, setName] = useState(platform?.name ?? "");
  const [slug, setSlug] = useState(platform?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(platform));

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  const featuresText = platform?.features?.join("\n") ?? "";
  const specsText = platform?.specs?.map((s) => `${s.label}: ${s.value}`).join("\n") ?? "";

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
              Nama Platform <span className="text-red-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Netflix"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-muted mb-2">
              Slug <span className="text-red-400">*</span>
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="netflix"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm"
            />
            <p className="text-xs text-muted mt-1.5">URL publik: /produk/{slug || "..."}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="color" className="block text-sm font-medium text-muted mb-2">
              Warna Brand <span className="text-red-400">*</span>
            </label>
            <ColorPicker name="color" defaultValue={platform?.color} />
          </div>
          <div>
            <label htmlFor="logo" className="block text-sm font-medium text-muted mb-2">
              Logo (teks singkat) <span className="text-red-400">*</span>
            </label>
            <input
              id="logo"
              name="logo"
              type="text"
              required
              defaultValue={platform?.logo}
              placeholder="N"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="badge" className="block text-sm font-medium text-muted mb-2">
              Badge (opsional)
            </label>
            <input
              id="badge"
              name="badge"
              type="text"
              defaultValue={platform?.badge ?? ""}
              placeholder="Terlaris"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="tagline" className="block text-sm font-medium text-muted mb-2">
            Tagline
          </label>
          <input
            id="tagline"
            name="tagline"
            type="text"
            defaultValue={platform?.tagline}
            placeholder="Tontonan tanpa batas"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-muted mb-2">
            Deskripsi Singkat <span className="text-red-400">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={2}
            defaultValue={platform?.description}
            placeholder="Ditampilkan di kartu produk homepage"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        <div>
          <label htmlFor="longDesc" className="block text-sm font-medium text-muted mb-2">
            Deskripsi Lengkap <span className="text-red-400">*</span>
          </label>
          <textarea
            id="longDesc"
            name="longDesc"
            required
            rows={3}
            defaultValue={platform?.longDesc}
            placeholder="Ditampilkan di halaman detail produk"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="features" className="block text-sm font-medium text-muted mb-2">
              Fitur (satu per baris)
            </label>
            <textarea
              id="features"
              name="features"
              rows={6}
              defaultValue={featuresText}
              placeholder={"4K Ultra HD & HDR\nHingga 4 layar bersamaan"}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-sm resize-y"
            />
          </div>
          <div>
            <label htmlFor="specs" className="block text-sm font-medium text-muted mb-2">
              Spesifikasi — format &quot;Label: Value&quot; per baris
            </label>
            <textarea
              id="specs"
              name="specs"
              rows={6}
              defaultValue={specsText}
              placeholder={"Kualitas Video: 4K Ultra HD\nLayar Bersamaan: Hingga 4 Layar"}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-sm resize-y"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-muted mb-2">
              Rating
            </label>
            <input
              id="rating"
              name="rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              defaultValue={platform?.rating ?? 4.8}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="reviewCount" className="block text-sm font-medium text-muted mb-2">
              Jumlah Ulasan
            </label>
            <input
              id="reviewCount"
              name="reviewCount"
              type="number"
              min="0"
              defaultValue={platform?.reviewCount ?? 0}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="soldCount" className="block text-sm font-medium text-muted mb-2">
              Jumlah Terjual
            </label>
            <input
              id="soldCount"
              name="soldCount"
              type="text"
              defaultValue={platform?.soldCount ?? ""}
              placeholder="12.4K"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-muted mb-3">Kategori</label>
        <p className="text-xs text-muted mb-3">Menentukan section homepage tempat produk ini muncul.</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              value="streaming"
              defaultChecked={!platform || platform.category === "streaming"}
              className="accent-blue-600"
            />
            <span className="text-text text-sm">Streaming (Netflix, Disney+, HBO Max, ...)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              value="app"
              defaultChecked={platform?.category === "app"}
              className="accent-blue-600"
            />
            <span className="text-text text-sm">Aplikasi &amp; Tools (ChatGPT, CapCut Pro, ...)</span>
          </label>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-muted mb-3">Status</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="draft" defaultChecked={!platform || platform.status === "draft"} className="accent-blue-600" />
            <span className="text-text text-sm">Draft</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="active" defaultChecked={platform?.status === "active"} className="accent-blue-600" />
            <span className="text-text text-sm">Aktif (tampil di halaman publik)</span>
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold rounded-lg transition-all"
        >
          {platform ? "Simpan Perubahan" : "Buat Platform"}
        </button>
        <a href="/admin/produk" className="px-8 py-3 bg-border hover:bg-surface-2 text-text font-semibold rounded-lg transition-colors">
          Batal
        </a>
      </div>
    </form>
  );
}
