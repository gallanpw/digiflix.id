import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Kebijakan Privasi — Digiflix",
  description: "Kebijakan privasi dan perlindungan data pengguna Digiflix.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Kebijakan Privasi" updatedAt="22 Agustus 2026">
      <section>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Digiflix berkomitmen menjaga kerahasiaan dan keamanan data pribadi pelanggan. Kebijakan privasi ini
          menjelaskan data apa saja yang kami kumpulkan, bagaimana data tersebut digunakan, dan hak yang Anda
          miliki atas data pribadi Anda.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">1. Data yang Kami Kumpulkan</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <ul className="list-disc list-inside space-y-1.5">
            <li>Nama lengkap</li>
            <li>Alamat email</li>
            <li>Nomor WhatsApp</li>
            <li>Riwayat pemesanan (platform, paket, dan status transaksi)</li>
          </ul>
          <p>Kami tidak pernah meminta atau menyimpan data kartu kredit/debit maupun kredensial akun bank Anda.</p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">2. Tujuan Penggunaan Data</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <ul className="list-disc list-inside space-y-1.5">
            <li>Memproses pemesanan dan mengirimkan detail akun streaming.</li>
            <li>Menghubungi pelanggan terkait status pesanan, aktivasi, atau kendala akun.</li>
            <li>Memberikan dukungan pelanggan dan menangani klaim garansi.</li>
            <li>Meningkatkan kualitas layanan berdasarkan riwayat transaksi.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">3. Penyimpanan dan Keamanan Data</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Data pelanggan disimpan dengan langkah keamanan yang wajar untuk mencegah akses, perubahan, atau
          pengungkapan yang tidak sah. Data hanya diakses oleh tim internal yang membutuhkan untuk memproses
          pesanan dan dukungan pelanggan.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">4. Berbagi Data dengan Pihak Ketiga</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Digiflix tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga mana pun untuk
          tujuan pemasaran. Data hanya dapat diungkapkan jika diwajibkan oleh hukum yang berlaku.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">5. Hak Anda atas Data Pribadi</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <p>Anda berhak untuk:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Meminta akses atau salinan data pribadi yang kami simpan.</li>
            <li>Meminta koreksi apabila data yang kami simpan tidak akurat.</li>
            <li>Meminta penghapusan data pribadi Anda, selama tidak melanggar kewajiban hukum yang berlaku.</li>
          </ul>
          <p>Permintaan dapat diajukan melalui email atau WhatsApp yang tercantum di bagian kontak.</p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">6. Perubahan Kebijakan</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Kebijakan privasi ini dapat diperbarui sewaktu-waktu mengikuti perkembangan layanan kami. Perubahan
          signifikan akan diinformasikan melalui halaman ini.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">7. Kontak</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Pertanyaan seputar kebijakan privasi ini dapat disampaikan melalui email{" "}
          <span className="text-(--color-text)">support@digiflix.id</span> atau WhatsApp yang tersedia di
          situs.
        </p>
      </section>
    </LegalPageLayout>
  );
}
