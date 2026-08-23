import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { platforms, paket } from "@/db/schema";
import PaketForm from "../../PaketForm";
import { updatePaket } from "../../../../actions";

export const dynamic = "force-dynamic";

export default async function EditPaketPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; paketId: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { slug, paketId } = await params;
  const { error } = await searchParams;
  const paketIdNum = Number(paketId);
  if (!Number.isInteger(paketIdNum)) notFound();

  const [platform] = await db
    .select()
    .from(platforms)
    .where(and(eq(platforms.slug, slug), isNull(platforms.deletedAt)));
  if (!platform) notFound();

  const [paketItem] = await db
    .select()
    .from(paket)
    .where(and(eq(paket.id, paketIdNum), eq(paket.platformId, platform.id), isNull(paket.deletedAt)));
  if (!paketItem) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Edit Paket — {platform.name}</h1>
        <p className="text-muted">{paketItem.duration}</p>
      </div>

      <PaketForm paketItem={paketItem} action={updatePaket.bind(null, slug, paketIdNum)} error={error} backHref={`/admin/produk/${slug}/paket`} />
    </div>
  );
}
