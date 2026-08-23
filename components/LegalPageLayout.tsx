import Link from "next/link";

export default function LegalPageLayout({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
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
        <span className="text-(--color-text)">{title}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-2 text-balance">{title}</h1>
        <p className="text-sm text-(--color-muted)">Terakhir diperbarui: {updatedAt}</p>
      </div>

      {/* Content */}
      <div className="space-y-8">{children}</div>
    </div>
  );
}
