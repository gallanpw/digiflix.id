import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getActivePlatformBySlug } from "@/lib/data/products";
import LandingClient from "./LandingClient";

// Facebook Ads landing page — one per platform, no site navigation, single
// CTA. Uses the same DB-backed lookup as /produk/[slug] (data source stays
// shared; only presentation differs). See AGENTS.md.
export const dynamic = "force-dynamic";

// Same content as the product page, so point search engines there.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { alternates: { canonical: `/produk/${slug}` } };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const platform = await getActivePlatformBySlug(slug);

  if (!platform) notFound();

  return <LandingClient platform={platform} />;
}
