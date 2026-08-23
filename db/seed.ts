import { db } from "./index";
import { posts } from "./schema";

async function seed() {
  await db.insert(posts).values([
    {
      title: "5 Tips Hemat Berlangganan Netflix, Disney+, dan HBO Max",
      slug: "tips-hemat-berlangganan-streaming",
      excerpt:
        "Mau nonton konten premium tanpa bikin dompet jebol? Ini 5 cara pintar berlangganan platform streaming favorit.",
      content: `Streaming premium sekarang jadi kebutuhan hiburan sehari-hari. Tapi kalau langganan sendiri-sendiri secara resmi, total biayanya bisa membengkak. Berikut beberapa tips supaya tetap bisa nonton sepuasnya tanpa boros.

## 1. Manfaatkan Paket Sharing Resmi

Banyak platform streaming punya paket keluarga/multi-profil yang secara resmi mengizinkan beberapa profil dalam satu akun. Manfaatkan skema ini untuk membagi biaya.

## 2. Pilih Durasi Lebih Panjang

Paket 6 bulan atau 1 tahun biasanya punya harga per bulan yang jauh lebih murah dibanding paket bulanan.

## 3. Gunakan Layanan Reseller Terpercaya

Pastikan memilih reseller yang punya garansi jelas dan CS responsif — supaya kalau ada kendala akun, cepat ditangani.

## 4. Jangan Ubah Pengaturan Akun

Kalau menggunakan akun sharing, hindari mengubah email/password akun karena bisa mengganggu pengguna lain.

## 5. Bandingkan Harga Sebelum Beli

Selalu bandingkan harga antar platform dan promo yang tersedia sebelum memutuskan berlangganan.`,
      coverImageUrl: null,
      status: "published",
      publishedAt: new Date().toISOString(),
    },
    {
      title: "Perbandingan Netflix vs Disney+ Hotstar vs HBO Max (Draft)",
      slug: "perbandingan-netflix-disney-hbo",
      excerpt: "Bingung pilih platform streaming mana? Artikel ini masih disiapkan, belum publish.",
      content: `Artikel ini masih dalam tahap penulisan dan belum siap dipublikasikan ke pembaca.`,
      coverImageUrl: null,
      status: "draft",
      publishedAt: null,
    },
  ]);

  console.log("Seed selesai.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
