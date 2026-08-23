import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { platforms } from "@/db/schema";
import PaketForm from "../PaketForm";
import { createPaket } from "../../../actions";

export default async function NewPaketPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { slug } = await params;
  const { error } = await searchParams;

  const [platform] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  if (!platform) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Tambah Paket — {platform.name}</h1>
        <p className="text-muted">Buat paket durasi baru untuk {platform.name}</p>
      </div>

      <PaketForm action={createPaket.bind(null, slug)} error={error} backHref={`/admin/produk/${slug}/paket`} />
    </div>
  );
}
