import { db } from "./index";
import { platforms, paket } from "./schema";

async function seed() {
  const [netflix] = await db
    .insert(platforms)
    .values({
      name: "Netflix",
      slug: "netflix",
      color: "#e50914",
      logo: "N",
      tagline: "Tontonan tanpa batas",
      description: "Film, serial, dokumenter, dan konten eksklusif dari seluruh dunia.",
      longDesc:
        "Netflix adalah platform streaming video on-demand terbesar di dunia dengan lebih dari 17.000 judul. Nikmati film Hollywood, serial original Netflix, dokumenter, dan konten anak-anak dalam kualitas 4K Ultra HD.",
      features: [
        "4K Ultra HD & HDR",
        "Hingga 4 layar bersamaan",
        "Tanpa iklan sama sekali",
        "Download untuk offline",
        "Profil personal hingga 5 orang",
        "Tersedia di semua perangkat",
        "Netflix Original eksklusif",
        "Subtitle 50+ bahasa",
      ],
      specs: [
        { label: "Kualitas Video", value: "4K Ultra HD + HDR" },
        { label: "Layar Bersamaan", value: "Hingga 4 Layar" },
        { label: "Profil", value: "Hingga 5 Profil" },
        { label: "Download", value: "Ya, tersedia" },
        { label: "Platform", value: "TV, HP, Tablet, PC" },
        { label: "Bahasa", value: "50+ Subtitle" },
      ],
      rating: 4.9,
      reviewCount: 3210,
      soldCount: "12.4K",
      badge: "Terlaris",
      status: "active",
    })
    .returning();

  const [disney] = await db
    .insert(platforms)
    .values({
      name: "Disney+ Hotstar",
      slug: "disney",
      color: "#113ccf",
      logo: "D+",
      tagline: "Dunia hiburan tak terbatas",
      description: "Marvel, Star Wars, Disney Classics, Pixar, National Geographic, dan live sport.",
      longDesc:
        "Disney+ Hotstar menghadirkan konten terbaik dari Disney, Marvel, Star Wars, Pixar, dan National Geographic. Ditambah konten lokal Asia Tenggara dan siaran langsung olahraga premium.",
      features: [
        "4K HDR Ultra HD",
        "Hingga 4 layar bersamaan",
        "Marvel & Star Wars eksklusif",
        "Live Sport streaming",
        "Disney Classics & Pixar",
        "National Geographic",
        "Konten Asia Tenggara",
        "Download offline",
      ],
      specs: [
        { label: "Kualitas Video", value: "4K HDR" },
        { label: "Layar Bersamaan", value: "Hingga 4 Layar" },
        { label: "Live Sport", value: "Ya, tersedia" },
        { label: "Download", value: "Ya, tersedia" },
        { label: "Platform", value: "TV, HP, Tablet, PC" },
        { label: "Konten", value: "Marvel, Disney, Pixar" },
      ],
      rating: 4.8,
      reviewCount: 2540,
      soldCount: "9.8K",
      badge: "Populer",
      status: "active",
    })
    .returning();

  const [hbo] = await db
    .insert(platforms)
    .values({
      name: "HBO Max",
      slug: "hbo",
      color: "#6200ea",
      logo: "HBO",
      tagline: "Premium tanpa kompromi",
      description: "Game of Thrones, House of Dragon, The Last of Us, dan ratusan judul HBO Original.",
      longDesc:
        "HBO Max menghadirkan konten premium terbaik dunia dari studio Warner Bros. Nikmati serial HBO Original seperti Game of Thrones, House of the Dragon, The Last of Us, Euphoria, dan film box office terbaru.",
      features: [
        "4K Ultra HD + Dolby Atmos",
        "Hingga 3 layar bersamaan",
        "HBO Original eksklusif",
        "Film Warner Bros terbaru",
        "Tanpa iklan (premium)",
        "Download offline",
        "Konten DC Universe",
        "Sesame Workshop & Looney Tunes",
      ],
      specs: [
        { label: "Kualitas Video", value: "4K + Dolby Atmos" },
        { label: "Layar Bersamaan", value: "Hingga 3 Layar" },
        { label: "HBO Originals", value: "Ya, lengkap" },
        { label: "Download", value: "Ya, tersedia" },
        { label: "Platform", value: "TV, HP, Tablet, PC" },
        { label: "Konten Eksklusif", value: "DC, Warner Bros" },
      ],
      rating: 4.7,
      reviewCount: 1870,
      soldCount: "6.2K",
      badge: "Premium",
      status: "active",
    })
    .returning();

  await db.insert(paket).values([
    // Netflix
    { platformId: netflix.id, duration: "1 Bulan", durationMonths: 1, price: 35000, originalPrice: 78000, popular: true, status: "active" },
    { platformId: netflix.id, duration: "3 Bulan", durationMonths: 3, price: 95000, originalPrice: 234000, status: "active" },
    { platformId: netflix.id, duration: "6 Bulan", durationMonths: 6, price: 180000, originalPrice: 468000, status: "active" },
    { platformId: netflix.id, duration: "1 Tahun", durationMonths: 12, price: 340000, originalPrice: 936000, status: "active" },
    // Disney+ Hotstar
    { platformId: disney.id, duration: "1 Bulan", durationMonths: 1, price: 28000, originalPrice: 79000, popular: true, status: "active" },
    { platformId: disney.id, duration: "3 Bulan", durationMonths: 3, price: 78000, originalPrice: 237000, status: "active" },
    { platformId: disney.id, duration: "6 Bulan", durationMonths: 6, price: 145000, originalPrice: 474000, status: "active" },
    { platformId: disney.id, duration: "1 Tahun", durationMonths: 12, price: 270000, originalPrice: 948000, status: "active" },
    // HBO Max
    { platformId: hbo.id, duration: "1 Bulan", durationMonths: 1, price: 32000, originalPrice: 89000, popular: true, status: "active" },
    { platformId: hbo.id, duration: "3 Bulan", durationMonths: 3, price: 88000, originalPrice: 267000, status: "active" },
    { platformId: hbo.id, duration: "6 Bulan", durationMonths: 6, price: 165000, originalPrice: 534000, status: "active" },
    { platformId: hbo.id, duration: "1 Tahun", durationMonths: 12, price: 310000, originalPrice: 1068000, status: "active" },
  ]);

  console.log("Seed produk (Netflix, Disney+ Hotstar, HBO Max) selesai.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
