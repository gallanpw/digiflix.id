import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/disclaimer" },
  title: "Penafian — Digiflix",
  description: "Penafian (disclaimer) terkait layanan yang disediakan oleh Digiflix.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout title="Penafian" updatedAt="22 Agustus 2026">
      <section>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Halaman ini menjelaskan batasan tanggung jawab Digiflix atas layanan yang kami sediakan. Dengan
          menggunakan situs dan layanan kami, Anda dianggap memahami dan menyetujui penafian di bawah ini.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">1. Bukan Afiliasi Resmi</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Digiflix adalah pihak independen yang menjual akses berbagi akun streaming premium. Kami{" "}
          <strong className="text-(--color-text)">bukan</strong> agen resmi, mitra, sponsor, atau afiliasi
          dari Netflix, Disney+ Hotstar, HBO Max, maupun penyedia layanan streaming lain yang disebutkan di
          situs ini. Seluruh nama, logo, dan merek dagang terkait tetap menjadi hak milik masing-masing pemilik
          resmi.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">2. Risiko Penggunaan Akun Bersama</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Layanan yang kami sediakan menggunakan skema berbagi profil dalam satu akun langganan resmi. Meskipun
          skema ini diperbolehkan selama masih dalam batas jumlah layar/profil yang diizinkan tiap paket, tetap
          ada kemungkinan perubahan kebijakan sewaktu-waktu dari pihak platform yang berada di luar kendali kami.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">3. Ketersediaan Layanan</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Kami berupaya menjaga ketersediaan dan kualitas akun sebaik mungkin, namun tidak dapat menjamin bahwa
          layanan akan selalu bebas dari gangguan, error, atau downtime yang disebabkan oleh pihak penyedia
          platform, jaringan internet, atau faktor teknis lain di luar kendali kami.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">4. Informasi di Situs</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Informasi harga, fitur, dan deskripsi produk di situs ini disajikan sebaik mungkin agar akurat, namun
          dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya. Kami menyarankan untuk mengonfirmasi detail
          terbaru langsung melalui WhatsApp sebelum melakukan pemesanan.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">5. Batasan Tanggung Jawab</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Sepanjang diizinkan oleh hukum yang berlaku, Digiflix tidak bertanggung jawab atas kerugian tidak
          langsung, insidental, atau konsekuensial yang timbul dari penggunaan layanan kami, termasuk namun tidak
          terbatas pada gangguan akses akun akibat kebijakan pihak ketiga.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">6. Kontak</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Jika ada pertanyaan terkait penafian ini, silakan hubungi kami melalui email{" "}
          <span className="text-(--color-text)">support@digiflix.id</span> atau WhatsApp yang tersedia di
          situs.
        </p>
      </section>
    </LegalPageLayout>
  );
}
