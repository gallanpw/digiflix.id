"use client";

import { useState } from "react";
import Link from "next/link";
import { buildWaLink } from "@/lib/whatsapp";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

const faqCategories: FaqCategory[] = [
  {
    title: "Umum",
    items: [
      {
        q: "Apa itu Digiflix?",
        a: "Digiflix adalah platform yang menjual paket langganan streaming (Netflix, Disney+ Hotstar, HBO Max) dengan harga lebih terjangkau dibanding harga resmi, lewat skema sharing/private slot yang tetap legal dan aman digunakan.",
      },
      {
        q: "Kenapa harga di Digiflix bisa lebih murah dari harga resmi?",
        a: "Kami membeli paket langganan dalam skema keluarga/multi-profil resmi dari masing-masing platform, lalu membagi slot profil ke beberapa pelanggan. Harga per profil jadi jauh lebih murah tanpa mengurangi kualitas tontonan.",
      },
      {
        q: "Apakah akun yang dijual legal dan aman?",
        a: "Ya. Semua akun berasal dari langganan resmi platform terkait (Netflix, Disney+ Hotstar, HBO Max), bukan bajakan atau hasil retas. Kami hanya membagi slot profil sesuai batas layar yang diizinkan tiap paket.",
      },
      {
        q: "Apakah data pribadi saya aman?",
        a: "Aman. Kami hanya membutuhkan email untuk pengiriman detail akun dan nomor WhatsApp untuk komunikasi pemesanan. Data tidak dibagikan ke pihak ketiga mana pun.",
      },
    ],
  },
  {
    title: "Pemesanan & Pembayaran",
    items: [
      {
        q: "Bagaimana cara memesan?",
        a: "Pilih platform dan paket durasi yang diinginkan di halaman produk, klik \"Beli Sekarang\", lalu lanjutkan pemesanan lewat chat WhatsApp yang otomatis terbuka dengan detail paket sudah terisi.",
      },
      {
        q: "Metode pembayaran apa saja yang tersedia?",
        a: "Transfer bank (BCA, BRI), e-wallet (DANA, OVO, GoPay), dan QRIS. Detail pembayaran akan diberikan CS kami saat proses chat di WhatsApp.",
      },
      {
        q: "Berapa lama proses aktivasi setelah bayar?",
        a: "Rata-rata 1–5 menit setelah pembayaran dikonfirmasi. Detail akun (email, password, nama profil, PIN) akan dikirim langsung lewat WhatsApp atau email yang kamu daftarkan.",
      },
      {
        q: "Bisa pesan tanpa daftar akun dulu?",
        a: "Bisa. Semua pemesanan diproses langsung lewat chat WhatsApp dengan CS kami, tidak perlu membuat akun atau login di website.",
      },
    ],
  },
  {
    title: "Akun & Garansi",
    items: [
      {
        q: "Berapa lama garansi yang diberikan?",
        a: "Garansi berlaku penuh selama masa aktif paket yang dibeli (1, 3, 6 bulan, atau 1 tahun). Jika akun bermasalah dalam periode tersebut, kami akan ganti/perbaiki tanpa biaya tambahan.",
      },
      {
        q: "Apa yang harus dilakukan jika akun tidak bisa login atau logout sendiri?",
        a: "Langsung hubungi CS via WhatsApp dengan menyertakan ID pesanan. Tim kami akan cek dan aktifkan ulang akun kamu secepatnya, biasanya dalam hitungan menit.",
      },
      {
        q: "Berapa banyak perangkat yang bisa dipakai bersamaan?",
        a: "Tergantung paket yang dipilih — mulai dari 1 layar (paket Mobile/Basic) sampai 4 layar bersamaan (paket Premium). Detail jumlah layar tercantum di setiap pilihan paket.",
      },
      {
        q: "Apakah boleh mengubah email atau password akun?",
        a: "Tidak. Akun dipakai bersama pelanggan lain, jadi mengubah email atau password akan mengganggu akses semua pengguna dan bisa membuat garansi hangus. Cukup gunakan profil yang sudah ditentukan.",
      },
    ],
  },
  {
    title: "Lainnya",
    items: [
      {
        q: "Apakah bisa refund kalau berubah pikiran?",
        a: "Karena akun langsung diaktifkan setelah pembayaran, refund hanya berlaku jika akun terbukti bermasalah dan tidak bisa diperbaiki dalam waktu wajar. Hubungi CS untuk kasus seperti ini.",
      },
      {
        q: "Bisa perpanjang langganan?",
        a: "Bisa. Hubungi CS kami via WhatsApp sebelum masa aktif habis untuk perpanjangan tanpa perlu ganti akun baru.",
      },
      {
        q: "Jam operasional CS Digiflix?",
        a: "CS kami aktif 24 jam setiap hari untuk membantu pemesanan maupun kendala akun.",
      },
    ],
  },
];

export default function FaqPage() {
  const [openKey, setOpenKey] = useState<string | null>("Umum-0");

  function toggle(key: string) {
    setOpenKey((prev) => (prev === key ? null : key));
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-(--color-muted) mb-8">
        <Link href="/" className="hover:text-(--color-primary) transition-colors">
          Beranda
        </Link>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-(--color-text)">FAQ</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-3 text-balance">
          Pertanyaan yang Sering Diajukan
        </h1>
        <p className="text-(--color-muted)">Semua yang perlu kamu tahu sebelum berlangganan di Digiflix</p>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-10">
        {faqCategories.map((category) => (
          <div key={category.title}>
            <h2 className="text-sm font-semibold text-(--color-primary) uppercase tracking-wider mb-4">
              {category.title}
            </h2>
            <div className="space-y-3">
              {category.items.map((item, i) => {
                const key = `${category.title}-${i}`;
                const isOpen = openKey === key;
                return (
                  <div
                    key={key}
                    className="bg-(--color-surface) border border-(--color-border) rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggle(key)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                    >
                      <span className="font-semibold text-(--color-text) text-sm md:text-base">{item.q}</span>
                      <svg
                        className={`w-4 h-4 shrink-0 text-(--color-muted) transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-(--color-muted) leading-relaxed">{item.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-14 text-center bg-(--color-surface) border border-(--color-primary)/20 rounded-3xl p-8 md:p-10">
        <h3 className="text-xl font-black text-(--color-text) mb-2">Masih ada pertanyaan?</h3>
        <p className="text-sm text-(--color-muted) mb-6">Tim CS kami siap membantu 24 jam lewat WhatsApp.</p>
        <a
          href={buildWaLink("Halo, saya ada pertanyaan soal Digiflix.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-(--color-primary) hover:bg-(--color-primary-hover) text-white font-semibold rounded-xl transition-all"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          Chat via WhatsApp
        </a>
      </div>
    </div>
  );
}
