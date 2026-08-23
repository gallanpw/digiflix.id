"use client";

import type { Paket } from "@/db/schema";

const ERROR_MESSAGES: Record<string, string> = {
  "missing-fields": "Durasi, jumlah bulan, harga, dan harga normal wajib diisi dengan nilai valid.",
};

export default function PaketForm({
  paketItem,
  action,
  error,
  backHref,
}: {
  paketItem?: Paket;
  action: (formData: FormData) => void;
  error?: string;
  backHref: string;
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
            <label htmlFor="duration" className="block text-sm font-medium text-muted mb-2">
              Label Durasi <span className="text-red-400">*</span>
            </label>
            <input
              id="duration"
              name="duration"
              type="text"
              required
              defaultValue={paketItem?.duration}
              placeholder="1 Bulan"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="durationMonths" className="block text-sm font-medium text-muted mb-2">
              Jumlah Bulan <span className="text-red-400">*</span>
            </label>
            <input
              id="durationMonths"
              name="durationMonths"
              type="number"
              min="1"
              required
              defaultValue={paketItem?.durationMonths}
              placeholder="1"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-muted mb-2">
              Harga (Rp) <span className="text-red-400">*</span>
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="1"
              required
              defaultValue={paketItem?.price}
              placeholder="35000"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="originalPrice" className="block text-sm font-medium text-muted mb-2">
              Harga Normal / Coret (Rp) <span className="text-red-400">*</span>
            </label>
            <input
              id="originalPrice"
              name="originalPrice"
              type="number"
              min="1"
              required
              defaultValue={paketItem?.originalPrice}
              placeholder="78000"
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer w-fit">
          <input type="checkbox" name="popular" defaultChecked={paketItem?.popular} className="accent-blue-600" />
          <span className="text-text text-sm">Tandai sebagai paket populer (badge &quot;Terpopuler&quot;)</span>
        </label>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-muted mb-3">Status</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="draft" defaultChecked={!paketItem || paketItem.status === "draft"} className="accent-blue-600" />
            <span className="text-text text-sm">Draft</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="active" defaultChecked={paketItem?.status === "active"} className="accent-blue-600" />
            <span className="text-text text-sm">Aktif (tampil di halaman publik)</span>
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold rounded-lg transition-all"
        >
          {paketItem ? "Simpan Perubahan" : "Tambah Paket"}
        </button>
        <a href={backHref} className="px-8 py-3 bg-border hover:bg-surface-2 text-text font-semibold rounded-lg transition-colors">
          Batal
        </a>
      </div>
    </form>
  );
}
