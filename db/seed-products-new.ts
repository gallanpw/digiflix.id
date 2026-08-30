import { eq } from "drizzle-orm";
import { db } from "./index";
import { platforms, paket } from "./schema";

// Second wave of products (Aug 2026 catalog expansion). Every entry here
// ships with a single "1 Bulan" paket only, per client request — unlike
// seed-products.ts's Netflix/Disney/HBO which carry 4 durations each.
// Run once: `pnpm db:seed:products:new`. Re-running fails on the unique
// slug constraint (by design — this isn't idempotent).

const streamingSeeds = [
  {
    name: "Viu",
    slug: "viu",
    color: "#00d474",
    logo: "Viu",
    tagline: "Drama Asia nomor satu",
    description: "Drama Korea, variety show, dan konten Asia dengan subtitle Bahasa Indonesia.",
    longDesc:
      "Viu adalah platform streaming drama Korea dan konten Asia terpopuler, tayang bersamaan dengan siaran TV Korea. Nikmati ribuan judul drama, variety show, dan film Asia dengan subtitle lengkap.",
    features: ["Drama Korea tayang bersamaan", "Subtitle Bahasa Indonesia", "Tanpa iklan (Premium)", "Download offline"],
    specs: [
      { label: "Kualitas Video", value: "Full HD" },
      { label: "Konten", value: "Drama & Variety Show Asia" },
      { label: "Download", value: "Ya, tersedia" },
      { label: "Platform", value: "TV, HP, Tablet, PC" },
    ],
    rating: 4.6,
    reviewCount: 420,
    soldCount: "1.8K",
    badge: null as string | null,
  },
  {
    name: "Prime Video",
    slug: "prime-video",
    color: "#00a8e1",
    logo: "PV",
    tagline: "Hiburan tanpa batas dari Amazon",
    description: "Film blockbuster, serial original Amazon, dan siaran olahraga eksklusif.",
    longDesc:
      "Amazon Prime Video menghadirkan katalog film dan serial berkualitas tinggi termasuk Amazon Original seperti The Boys dan The Rings of Power, ditambah film box office terbaru.",
    features: ["4K Ultra HD & HDR", "Amazon Original eksklusif", "Download offline", "Tanpa iklan (paket ini)"],
    specs: [
      { label: "Kualitas Video", value: "4K Ultra HD" },
      { label: "Konten", value: "Amazon Original & Film" },
      { label: "Download", value: "Ya, tersedia" },
      { label: "Platform", value: "TV, HP, Tablet, PC" },
    ],
    rating: 4.7,
    reviewCount: 610,
    soldCount: "2.4K",
    badge: null as string | null,
  },
  {
    name: "WeTV",
    slug: "wetv",
    color: "#ffa639",
    logo: "WeTV",
    tagline: "Drama China & Asia terlengkap",
    description: "Drama China, variety show, dan serial Asia dari Tencent Video.",
    longDesc:
      "WeTV menghadirkan drama China populer, variety show, dan konten original Asia Tenggara dengan kualitas HD dan subtitle Bahasa Indonesia lengkap.",
    features: ["Drama China terbaru", "Subtitle Bahasa Indonesia", "Tanpa iklan (VIP)", "Download offline"],
    specs: [
      { label: "Kualitas Video", value: "Full HD" },
      { label: "Konten", value: "Drama China & Asia" },
      { label: "Download", value: "Ya, tersedia" },
      { label: "Platform", value: "TV, HP, Tablet, PC" },
    ],
    rating: 4.5,
    reviewCount: 305,
    soldCount: "1.2K",
    badge: null as string | null,
  },
  {
    name: "LokLok TV",
    slug: "loklok-tv",
    color: "#8b5cf6",
    logo: "LL",
    tagline: "Semua film & drama dalam 1 app",
    description: "Kumpulan film, drama, dan anime dari berbagai negara dalam satu aplikasi.",
    longDesc:
      "LokLok TV menggabungkan katalog film, drama Asia, dan anime dari berbagai sumber ke dalam satu aplikasi streaming, dengan kualitas HD dan update rutin.",
    features: ["Film & drama lintas negara", "Update konten rutin", "Kualitas HD", "Ringan di semua perangkat"],
    specs: [
      { label: "Kualitas Video", value: "HD" },
      { label: "Konten", value: "Film, Drama, Anime" },
      { label: "Platform", value: "HP, Tablet, PC" },
    ],
    rating: 4.3,
    reviewCount: 180,
    soldCount: "890",
    badge: null as string | null,
  },
  {
    name: "iQiyi",
    slug: "iqiyi",
    color: "#00be06",
    logo: "iQ",
    tagline: "Netflix-nya Asia",
    description: "Drama China, Korea, anime, dan variety show dengan kualitas 4K.",
    longDesc:
      "iQiyi adalah salah satu platform streaming terbesar Asia dengan katalog drama China, Korea, anime, dan variety show berkualitas tinggi, banyak dalam format 4K.",
    features: ["4K Ultra HD", "Drama & anime terlengkap", "Subtitle Bahasa Indonesia", "Download offline"],
    specs: [
      { label: "Kualitas Video", value: "4K Ultra HD" },
      { label: "Konten", value: "Drama, Anime, Variety" },
      { label: "Download", value: "Ya, tersedia" },
      { label: "Platform", value: "TV, HP, Tablet, PC" },
    ],
    rating: 4.6,
    reviewCount: 540,
    soldCount: "2.1K",
    badge: null as string | null,
  },
];

const appSeeds = [
  {
    name: "ChatGPT Plus",
    slug: "chatgpt",
    color: "#10a37f",
    logo: "GPT",
    tagline: "Asisten AI produktivitas",
    description: "Akses GPT model terbaru, respons lebih cepat, dan prioritas saat traffic tinggi.",
    longDesc:
      "ChatGPT Plus memberikan akses ke model GPT terbaru OpenAI dengan kecepatan respons lebih tinggi, akses prioritas, dan fitur tambahan dibanding versi gratis.",
    features: ["Model GPT terbaru", "Respons lebih cepat", "Akses prioritas jam sibuk", "Fitur browsing & image"],
    specs: [
      { label: "Kuota Pesan", value: "Lebih tinggi dari gratis" },
      { label: "Model", value: "GPT terbaru" },
      { label: "Platform", value: "Web, HP, Desktop" },
    ],
    rating: 4.8,
    reviewCount: 720,
    soldCount: "3.1K",
    badge: "Populer" as string | null,
  },
  {
    name: "CapCut Pro",
    slug: "capcut-pro",
    color: "#000000",
    logo: "CC",
    tagline: "Edit video tanpa watermark",
    description: "Fitur editing premium, template eksklusif, dan export tanpa watermark.",
    longDesc:
      "CapCut Pro membuka fitur editing video premium: template eksklusif, efek AI, aset stok tanpa batas, dan export video tanpa watermark dalam kualitas tinggi.",
    features: ["Tanpa watermark", "Template & efek eksklusif", "Aset stok unlimited", "Export kualitas tinggi"],
    specs: [
      { label: "Watermark", value: "Tidak ada" },
      { label: "Template", value: "Akses penuh" },
      { label: "Platform", value: "HP, Tablet, PC" },
    ],
    rating: 4.7,
    reviewCount: 390,
    soldCount: "1.6K",
    badge: null as string | null,
  },
  {
    name: "Canva Pro",
    slug: "canva-pro",
    color: "#00c4cc",
    logo: "Cv",
    tagline: "Desain profesional lebih mudah",
    description: "Ribuan template premium, background remover, dan penyimpanan cloud besar.",
    longDesc:
      "Canva Pro membuka akses ke ribuan template premium, jutaan foto & elemen berbayar, background remover instan, resize desain otomatis, dan penyimpanan cloud 1TB.",
    features: ["Template premium", "Background remover", "Resize otomatis", "Cloud storage 1TB"],
    specs: [
      { label: "Template", value: "Akses penuh premium" },
      { label: "Storage", value: "1TB" },
      { label: "Platform", value: "Web, HP, Desktop" },
    ],
    rating: 4.8,
    reviewCount: 460,
    soldCount: "1.9K",
    badge: null as string | null,
  },
  {
    name: "Spotify",
    slug: "spotify",
    color: "#1db954",
    logo: "Sp",
    tagline: "Musik tanpa iklan, sepuasnya",
    description: "Jutaan lagu dan podcast tanpa iklan, kualitas audio tinggi, dan download offline.",
    longDesc:
      "Spotify Premium menghadirkan jutaan lagu dan podcast tanpa iklan, kualitas audio tinggi, unlimited skip, dan download untuk didengarkan offline kapan saja.",
    features: ["Tanpa iklan", "Kualitas audio tinggi", "Download offline", "Unlimited skip"],
    specs: [
      { label: "Iklan", value: "Tidak ada" },
      { label: "Kualitas Audio", value: "Very High (320kbps)" },
      { label: "Platform", value: "HP, Tablet, PC, Speaker" },
    ],
    rating: 4.9,
    reviewCount: 980,
    soldCount: "4.5K",
    badge: "Terlaris" as string | null,
  },
];

async function seedGroup(seeds: typeof streamingSeeds, category: "streaming" | "app") {
  for (const s of seeds) {
    // Idempotent: someone (admin, or a prior partial run) may already have
    // created this slug by hand — skip re-inserting the platform row in
    // that case rather than crash the whole batch on a unique constraint,
    // but still backfill its "1 Bulan" paket if it's missing one.
    const [existing] = await db.select().from(platforms).where(eq(platforms.slug, s.slug));

    let platformId: number;
    if (existing) {
      console.log(`Skip platform "${s.name}" (slug "${s.slug}" sudah ada, id=${existing.id}).`);
      platformId = existing.id;
    } else {
      const [row] = await db
        .insert(platforms)
        .values({
          name: s.name,
          slug: s.slug,
          category,
          color: s.color,
          logo: s.logo,
          tagline: s.tagline,
          description: s.description,
          longDesc: s.longDesc,
          features: s.features,
          specs: s.specs,
          rating: s.rating,
          reviewCount: s.reviewCount,
          soldCount: s.soldCount,
          badge: s.badge,
          status: "active",
        })
        .returning();
      platformId = row.id;
    }

    const existingPaket = await db.select().from(paket).where(eq(paket.platformId, platformId));
    if (existingPaket.length > 0) {
      console.log(`Skip paket "${s.name}" (sudah punya ${existingPaket.length} paket).`);
      continue;
    }

    // Client-requested: 1 Bulan only for this whole batch.
    await db.insert(paket).values({
      platformId,
      duration: "1 Bulan",
      durationMonths: 1,
      price: 25000,
      originalPrice: 60000,
      popular: true,
      status: "active",
    });
  }
}

async function seed() {
  await seedGroup(streamingSeeds, "streaming");
  await seedGroup(appSeeds, "app");
  console.log(`Seed produk baru selesai: ${streamingSeeds.length + appSeeds.length} platform, masing-masing 1 paket (1 Bulan).`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
