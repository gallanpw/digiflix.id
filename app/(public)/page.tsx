import type { Metadata } from "next";
import Link from "next/link";
import { buildWaLink } from "@/lib/whatsapp";
import { getActivePlatforms, formatPrice } from "@/lib/data/products";
import type { Paket } from "@/db/schema";
import type { PlatformWithPaket } from "@/lib/data/product-format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const testimonials = [
  {
    name: "Budi Santoso",
    location: "Jakarta",
    avatar: "BS",
    platform: "Netflix",
    rating: 5,
    text: "Proses cepat banget! Dalam 5 menit akun sudah aktif dan langsung bisa ditonton. Harganya juga jauh lebih murah dari langganan biasa.",
  },
  {
    name: "Dewi Rahayu",
    location: "Bandung",
    avatar: "DR",
    platform: "Disney+",
    rating: 5,
    text: "Udah 6 bulan langganan Disney+ lewat Digiflix, gak pernah ada masalah. CS responsif dan ramah banget. Recommended!",
  },
  {
    name: "Arief Wibowo",
    location: "Surabaya",
    avatar: "AW",
    platform: "HBO Max",
    rating: 5,
    text: "Nonton Game of Thrones dan House of Dragon tanpa buffering. Akun premium quality, harga gak bikin kantong jebol. 10/10!",
  },
  {
    name: "Siti Nurhayati",
    location: "Yogyakarta",
    avatar: "SN",
    platform: "Netflix",
    rating: 5,
    text: "Pelayanan profesional, harga terjangkau, akun aman. Sudah repeat order 3x dan selalu puas. Terima kasih Digiflix!",
  },
];

const stats = [
  { label: "Pelanggan Aktif", value: "50K+" },
  { label: "Transaksi Sukses", value: "200K+" },
  { label: "Rating Kepuasan", value: "4.9/5" },
  { label: "Layanan Aktif", value: "24/7" },
];

const faqTeaser = [
  {
    q: "Apakah akun yang dijual legal dan aman?",
    a: "Ya. Semua akun berasal dari langganan resmi platform, bukan bajakan atau hasil retas.",
  },
  {
    q: "Berapa lama proses aktivasi setelah bayar?",
    a: "Rata-rata 1–5 menit setelah pembayaran dikonfirmasi, detail akun langsung dikirim.",
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Transfer bank, e-wallet (DANA, OVO, GoPay), dan QRIS.",
  },
  {
    q: "Apakah ada garansi kalau akun bermasalah?",
    a: "Ada, garansi penuh selama masa aktif paket yang dibeli.",
  },
];

const howItWorks = [
  { step: "01", title: "Pilih Paket", desc: "Pilih platform streaming dan durasi langganan yang sesuai kebutuhan Anda." },
  { step: "02", title: "Lakukan Pembayaran", desc: "Bayar dengan metode pembayaran favorit: transfer bank, e-wallet, QRIS." },
  { step: "03", title: "Terima Akun Instan", desc: "Akun streaming langsung dikirim ke email Anda dalam hitungan menit." },
  { step: "04", title: "Mulai Menikmati", desc: "Login dan nikmati ribuan konten hiburan premium tanpa batas." },
];

function ProductGrid({ platforms }: { platforms: PlatformWithPaket[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {platforms.map((p) => {
        const cheapest = p.paket.reduce<Paket | null>(
          (min, cur) => (min === null || cur.price < min.price ? cur : min),
          null
        );
        return (
          <Link
            key={p.slug}
            href={`/produk/${p.slug}`}
            className="group relative bg-(--color-surface) border border-(--color-border) rounded-2xl overflow-hidden hover:border-opacity-80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col"
          >
            <div className="h-1 w-full" style={{ background: p.color }} />

            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 50% 0%, ${p.color}18 0%, transparent 70%)` }}
            />

            <div className="p-6 flex flex-col flex-1 relative">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-lg shrink-0"
                    style={{ background: p.color }}
                  >
                    {p.logo}
                  </div>
                  <div>
                    <h3 className="font-bold text-(--color-text) text-lg leading-tight">{p.name}</h3>
                    <p className="text-xs text-(--color-muted)">{p.tagline}</p>
                  </div>
                </div>
                {p.badge && (
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full text-white shrink-0"
                    style={{ background: p.color }}
                  >
                    {p.badge}
                  </span>
                )}
              </div>

              <p className="text-sm text-(--color-muted) mb-5 leading-relaxed">{p.description}</p>

              <div className="grid grid-cols-2 gap-2 mb-5">
                {p.features.slice(0, 4).map((feature) => (
                  <div key={feature} className="flex items-center gap-1.5 text-xs text-(--color-text)">
                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: p.color }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mb-5 text-xs text-(--color-muted)">
                <div className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-(--color-accent)" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-(--color-text)">{p.rating}</span>
                </div>
                <span>{p.soldCount} terjual</span>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs text-(--color-muted)">Mulai dari</span>
                    <p className="text-xl font-black text-(--color-text)">
                      {cheapest ? `Rp ${formatPrice(cheapest.price)}` : "—"}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    {p.paket.map((item) => (
                      <span
                        key={item.id}
                        className="text-xs px-2 py-0.5 rounded border border-(--color-border) text-(--color-muted)"
                      >
                        {item.duration.replace(" Bulan", "Bln").replace(" Tahun", "Thn")}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 group-hover:brightness-110"
                  style={{ background: p.color }}
                >
                  Lihat Paket
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default async function HomePage() {
  const platforms = await getActivePlatforms();
  const streamingPlatforms = platforms.filter((p) => p.category === "streaming");
  const appPlatforms = platforms.filter((p) => p.category === "app");

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-(--color-primary)/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#6200ea]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-(--color-primary)/10 border border-(--color-primary)/30 text-(--color-primary) text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-(--color-primary) animate-pulse" />
            Terpercaya &amp; Bergaransi
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-(--color-text) mb-6 leading-tight text-balance">
            Streaming Premium,
            <br />
            <span className="text-(--color-primary)">Harga Terjangkau</span>
          </h1>

          <p className="text-lg md:text-xl text-(--color-muted) max-w-2xl mx-auto mb-10 leading-relaxed">
            Berlangganan Netflix, Disney+ Hotstar, dan HBO Max dengan harga spesial. Akun instan, bergaransi, dan
            dukungan 24 jam.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#produk"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-(--color-primary) hover:bg-(--color-primary-hover) text-white font-semibold rounded-xl transition-all duration-200 animate-pulse-glow"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Lihat Paket Sekarang
            </a>
            <a
              href={buildWaLink("Halo, saya mau tanya-tanya soal paket streaming di Digiflix.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-(--color-surface) border border-(--color-border) hover:border-(--color-primary)/50 text-(--color-text) font-semibold rounded-xl transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat via WhatsApp
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-(--color-surface) border border-(--color-border) rounded-xl p-4">
                <p className="text-2xl font-black text-(--color-text)">{stat.value}</p>
                <p className="text-xs text-(--color-muted) mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produk" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">Pilih Produk</h2>
          <p className="text-(--color-muted)">Semua paket tersedia dengan berbagai durasi dan harga terbaik</p>
        </div>

        {platforms.length > 0 ? (
          <div className="space-y-16">
            {streamingPlatforms.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-(--color-text) mb-6">Streaming</h3>
                <ProductGrid platforms={streamingPlatforms} />
              </div>
            )}
            {appPlatforms.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-(--color-text) mb-6">Aplikasi &amp; Tools</h3>
                <ProductGrid platforms={appPlatforms} />
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 bg-(--color-surface) border border-(--color-border) rounded-2xl">
            <p className="text-(--color-muted)">Belum ada produk yang tersedia saat ini.</p>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="py-16 bg-(--color-surface)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">Cara Berlangganan</h2>
            <p className="text-(--color-muted)">Proses mudah dan cepat hanya dalam 4 langkah</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => (
              <div key={item.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-full w-full h-px bg-(--color-border) z-0"
                    style={{ width: "calc(100% - 2rem)", left: "calc(50% + 2rem)" }}
                  />
                )}
                <div className="relative bg-(--color-background) border border-(--color-border) rounded-2xl p-6 text-center z-10">
                  <div className="w-14 h-14 rounded-2xl bg-(--color-primary)/10 border border-(--color-primary)/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-(--color-primary) font-black text-lg">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-(--color-text) mb-2">{item.title}</h3>
                  <p className="text-sm text-(--color-muted) leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">Kata Pelanggan Kami</h2>
          <p className="text-(--color-muted)">Bergabung dengan ribuan pelanggan yang puas</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 hover:border-(--color-primary)/30 transition-colors"
            >
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-(--color-accent)" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-(--color-text) leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-(--color-primary)/20 flex items-center justify-center text-xs font-bold text-(--color-primary)">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-(--color-text)">{t.name}</p>
                    <p className="text-xs text-(--color-muted)">{t.location}</p>
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-(--color-surface-2) border border-(--color-border) text-(--color-muted)">
                  {t.platform}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 bg-(--color-surface)">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-(--color-muted)">Beberapa hal yang paling sering ditanyakan sebelum berlangganan</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {faqTeaser.map((item) => (
              <div key={item.q} className="bg-(--color-background) border border-(--color-border) rounded-2xl p-5">
                <p className="font-semibold text-(--color-text) mb-2">{item.q}</p>
                <p className="text-sm text-(--color-muted) leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/faq"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-(--color-border) hover:border-(--color-primary)/50 text-(--color-text) font-semibold rounded-xl transition-all text-sm"
            >
              Lihat FAQ Lengkap
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative overflow-hidden bg-(--color-surface) border border-(--color-primary)/20 rounded-3xl p-8 md:p-12 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-(--color-primary)/10 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">Siap Mulai Streaming?</h2>
            <p className="text-(--color-muted) mb-8 max-w-xl mx-auto">
              Pesan sekarang dan dapatkan akun premium dengan harga terbaik. Proses instan, bergaransi, dan
              dukungan 24 jam siap membantu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={buildWaLink("Halo, saya mau pesan paket streaming di Digiflix.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-(--color-primary) hover:bg-(--color-primary-hover) text-white font-semibold rounded-xl transition-all"
              >
                Pesan Sekarang via WhatsApp
              </a>
              <a
                href="#produk"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-(--color-border) hover:border-(--color-primary)/50 text-(--color-text) font-semibold rounded-xl transition-all"
              >
                Lihat Semua Paket
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
