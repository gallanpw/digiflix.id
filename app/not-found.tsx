import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-background) px-4">
      <div className="text-center">
        <p className="text-sm font-semibold text-(--color-primary) mb-3">404</p>
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-(--color-muted) mb-8 max-w-md mx-auto">
          Halaman yang kamu cari mungkin sudah dipindah, dihapus, atau memang belum pernah ada.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-(--color-primary) hover:bg-(--color-primary-hover) text-white font-semibold rounded-xl transition-all"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
