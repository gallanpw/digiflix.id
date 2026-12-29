import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getActivePlatformBySlug } from "@/lib/data/products";
import ProductDetailClient from "./ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const platform = await getActivePlatformBySlug(slug);
  if (!platform) return { title: "Produk Tidak Ditemukan — Digiflix" };
  return {
    title: `Langganan ${platform.name} Murah — Digiflix`,
    description: platform.description,
    alternates: { canonical: `/produk/${platform.slug}` },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const platform = await getActivePlatformBySlug(slug);

  if (!platform) notFound();

  return <ProductDetailClient platform={platform} />;
}
