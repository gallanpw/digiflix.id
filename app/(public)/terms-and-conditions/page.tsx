import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-and-conditions" },
  title: "Syarat dan Ketentuan — Digiflix",
  description: "Syarat dan ketentuan penggunaan layanan Digiflix.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout title="Syarat dan Ketentuan" updatedAt="22 Agustus 2026">
      <section>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Dengan mengakses situs dan menggunakan layanan Digiflix, Anda dianggap telah membaca, memahami, dan
          menyetujui seluruh syarat dan ketentuan berikut. Jika Anda tidak menyetujui salah satu poin di bawah ini,
          mohon untuk tidak melanjutkan penggunaan layanan kami.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">1. Tentang Layanan</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <p>
            Digiflix menyediakan akses berbagi (sharing) akun streaming premium — Netflix, Disney+ Hotstar, dan HBO
            Max — dalam bentuk slot profil yang dijual per periode langganan tertentu (1 bulan, 3 bulan, 6 bulan,
            atau 1 tahun).
          </p>
          <p>
            Akun yang kami sediakan berasal dari langganan resmi yang dibeli langsung dari masing-masing
            penyedia layanan. Digiflix bukan merupakan agen resmi, mitra, atau afiliasi dari Netflix, Disney+
            Hotstar, maupun HBO Max.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">2. Pemesanan dan Pembayaran</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <ul className="list-disc list-inside space-y-1.5">
            <li>Pemesanan dilakukan melalui website dan diselesaikan lewat komunikasi WhatsApp dengan tim kami.</li>
            <li>Pembayaran dapat dilakukan melalui transfer bank, e-wallet, atau QRIS sesuai instruksi CS.</li>
            <li>Akun akan diaktifkan dan detail login dikirim setelah pembayaran berhasil dikonfirmasi.</li>
            <li>Harga yang tertera dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">3. Ketentuan Penggunaan Akun</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <ul className="list-disc list-inside space-y-1.5">
            <li>Pelanggan wajib menggunakan hanya profil yang telah ditentukan oleh tim kami.</li>
            <li>Dilarang mengubah email, password, PIN profil, atau pengaturan akun dalam bentuk apa pun.</li>
            <li>Akses hanya boleh digunakan pada jumlah perangkat sesuai paket yang dibeli.</li>
            <li>Pelanggaran terhadap ketentuan ini dapat menyebabkan akses dihentikan tanpa kompensasi.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">4. Garansi dan Pengembalian Dana</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <p>
            Garansi berlaku penuh selama masa aktif paket yang dibeli. Jika terjadi kendala akses yang bukan
            disebabkan oleh pelanggaran ketentuan penggunaan, kami akan memperbaiki atau mengganti akun tanpa
            biaya tambahan.
          </p>
          <p>
            Karena akun diaktifkan segera setelah pembayaran, pengembalian dana (refund) hanya diberikan untuk
            kasus tertentu yang tidak dapat diselesaikan melalui penggantian akun, dan akan dievaluasi oleh tim
            kami berdasarkan kasus per kasus.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">5. Batasan Tanggung Jawab</h2>
        <div className="text-sm text-(--color-muted) leading-relaxed space-y-3">
          <p>
            Digiflix tidak bertanggung jawab atas gangguan layanan yang disebabkan oleh pihak penyedia platform
            (Netflix, Disney+ Hotstar, HBO Max), termasuk perubahan kebijakan, pemblokiran wilayah, atau
            penghentian sepihak dari pihak platform terkait — namun kami akan berupaya membantu penggantian akun
            selama masa garansi berlaku.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">6. Perubahan Ketentuan</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Kami dapat memperbarui syarat dan ketentuan ini sewaktu-waktu. Perubahan akan berlaku efektif sejak
          dipublikasikan di halaman ini. Penggunaan layanan setelah perubahan dianggap sebagai persetujuan
          terhadap ketentuan yang telah diperbarui.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-(--color-text) mb-3">7. Kontak</h2>
        <p className="text-sm text-(--color-muted) leading-relaxed">
          Untuk pertanyaan seputar syarat dan ketentuan ini, silakan hubungi kami melalui email{" "}
          <span className="text-(--color-text)">support@digiflix.id</span> atau WhatsApp yang tersedia di
          situs.
        </p>
      </section>
    </LegalPageLayout>
  );
}
