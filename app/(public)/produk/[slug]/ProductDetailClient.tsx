"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice, getDiscount, type PlatformWithPaket } from "@/lib/data/product-format";
import { buildWaLink } from "@/lib/whatsapp";

const subscriptionScheme = [
  (name: string) => `Digiflix membuat akun dan membeli Paket Premium di ${name}`,
  () => "Dalam 1 akun tersebut, Digiflix membuat profile sebanyak 5",
  () => "Profile disesuaikan dengan nama masing-masing member",
  () => "Profile dilengkapi PIN yang berbeda-beda",
  () => "Akun dishare HANYA ke 1 member dalam 1 grup",
];

const trustBadges = [
  { icon: "⚡", label: "Aktivasi Instan", desc: "Akun aktif dalam menit" },
  { icon: "🛡️", label: "Bergaransi", desc: "Garansi penuh selama periode" },
  { icon: "💬", label: "CS 24 Jam", desc: "Siap membantu kapanpun" },
  { icon: "🔒", label: "Pembayaran Aman", desc: "Transaksi terenkripsi" },
];

const tabs: [string, string][] = [
  ["plans", "Pilih Paket"],
  ["features", "Fitur"],
  ["skema", "Skema Berlangganan"],
];

export default function ProductDetailClient({ platform }: { platform: PlatformWithPaket }) {
  const defaultPlanId = platform.paket.length
    ? (platform.paket.find((p) => p.popular)?.id ?? platform.paket[0].id)
    : null;

  const [selectedPlan, setSelectedPlan] = useState<number | null>(defaultPlanId);
  const [activeTab, setActiveTab] = useState<"plans" | "features" | "skema">("plans");

  const plan = selectedPlan ? platform.paket.find((p) => p.id === selectedPlan) : undefined;
  const planDiscount = plan ? getDiscount(plan.originalPrice, plan.price) : 0;

  return (
    <>
      {/* Hero Banner */}
      <section
        className="relative overflow-hidden py-12"
        style={{ background: `linear-gradient(135deg, ${platform.colorLight} 0%, transparent 60%)` }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: platform.color }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-(--color-muted) mb-6">
            <Link href="/" className="hover:text-(--color-primary) transition-colors">
              Beranda
            </Link>
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-(--color-text)">{platform.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Platform Info */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-2xl shrink-0 shadow-lg"
                  style={{ background: platform.color }}
                >
                  {platform.logo}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-3xl md:text-4xl font-black text-(--color-text)">{platform.name}</h1>
                    {platform.badge && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: platform.color }}>
                        {platform.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-(--color-muted)">{platform.tagline}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(platform.rating) ? "text-(--color-accent)" : "text-(--color-border)"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm font-bold text-(--color-text) ml-1">{platform.rating}</span>
                  <span className="text-sm text-(--color-muted)">({platform.reviewCount.toLocaleString("id-ID")} ulasan)</span>
                </div>
                <span className="text-sm text-(--color-muted)">•</span>
                <span className="text-sm text-(--color-muted)">{platform.soldCount} terjual</span>
              </div>

              <p className="text-(--color-muted) leading-relaxed max-w-xl">{platform.longDesc}</p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
                {platform.specs.map((spec) => (
                  <div key={spec.label} className="bg-(--color-surface) border border-(--color-border) rounded-xl p-3">
                    <p className="text-xs text-(--color-muted) mb-0.5">{spec.label}</p>
                    <p className="text-sm font-semibold text-(--color-text)">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div className="md:w-64 grid grid-cols-2 md:grid-cols-1 gap-3 w-full">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="bg-(--color-surface) border border-(--color-border) rounded-xl p-3 flex items-start gap-2.5">
                  <span className="text-lg leading-none">{badge.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-(--color-text)">{badge.label}</p>
                    <p className="text-xs text-(--color-muted)">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Tabs Content */}
          <div className="flex-1 min-w-0">
            {/* Tabs */}
            <div className="flex gap-1 bg-(--color-surface) border border-(--color-border) rounded-xl p-1 mb-6">
              {tabs.map(([tab, label]) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as typeof activeTab)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab ? "bg-(--color-background) text-(--color-text) shadow" : "text-(--color-muted) hover:text-(--color-text)"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Plans Tab */}
            {activeTab === "plans" && (
              <div className="space-y-3">
                {platform.paket.length === 0 && (
                  <div className="text-center py-10 bg-(--color-surface) border border-(--color-border) rounded-2xl">
                    <p className="text-(--color-muted)">Belum ada paket yang tersedia untuk {platform.name}.</p>
                  </div>
                )}
                {platform.paket.map((p) => {
                  const discount = getDiscount(p.originalPrice, p.price);
                  const isSelected = selectedPlan === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPlan(p.id)}
                      className={`w-full text-left border rounded-2xl p-4 transition-all duration-200 cursor-pointer relative overflow-hidden ${
                        isSelected ? "border-2 bg-(--color-surface)" : "border border-(--color-border) bg-(--color-surface) hover:border-opacity-60"
                      }`}
                      style={isSelected ? { borderColor: platform.color, background: platform.colorLight } : undefined}
                    >
                      {p.popular && (
                        <span className="absolute top-3 right-3 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: platform.color }}>
                          Terpopuler
                        </span>
                      )}
                      <div className="flex items-center justify-between pr-20">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all"
                            style={{ borderColor: isSelected ? platform.color : "var(--color-border)" }}
                          >
                            {isSelected && <div className="w-2.5 h-2.5 rounded-full" style={{ background: platform.color }} />}
                          </div>
                          <p className="font-semibold text-(--color-text)">{p.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-lg text-(--color-text)">Rp {formatPrice(p.price)}</p>
                          <div className="flex items-center gap-2 justify-end">
                            <p className="text-xs text-(--color-muted) line-through">Rp {formatPrice(p.originalPrice)}</p>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">-{discount}%</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Features Tab */}
            {activeTab === "features" && (
              <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6">
                <h3 className="font-bold text-(--color-text) mb-5">Fitur {platform.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {platform.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-3 bg-(--color-background) rounded-xl border border-(--color-border)">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: platform.colorLight }}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: platform.color }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-(--color-text)">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skema Berlangganan Tab */}
            {activeTab === "skema" && (
              <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6">
                <h3 className="font-bold text-(--color-text) mb-5">Skema Berlangganan {platform.name}</h3>
                <ol className="space-y-4">
                  {subscriptionScheme.map((line, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                        style={{ background: platform.color }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm text-(--color-text) leading-relaxed pt-0.5">{line(platform.name)}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="lg:w-80 shrink-0">
            <div className="sticky top-20 bg-(--color-surface) border border-(--color-border) rounded-2xl p-6">
              <h3 className="font-bold text-(--color-text) mb-5">Ringkasan Pesanan</h3>

              {plan ? (
                <>
                  <div className="flex items-center gap-3 mb-5 p-3 rounded-xl" style={{ background: platform.colorLight }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black shrink-0" style={{ background: platform.color }}>
                      {platform.logo}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-(--color-text)">{platform.name}</p>
                      <p className="text-xs text-(--color-muted)">{plan.duration}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-(--color-muted)">Harga Normal</span>
                      <span className="text-(--color-muted) line-through">Rp {formatPrice(plan.originalPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-(--color-muted)">Diskon</span>
                      <span className="text-emerald-400 font-semibold">-{planDiscount}%</span>
                    </div>
                    <div className="border-t border-(--color-border) pt-2 flex justify-between font-bold text-base">
                      <span className="text-(--color-text)">Total</span>
                      <span className="text-(--color-text)">Rp {formatPrice(plan.price)}</span>
                    </div>
                  </div>

                  <a
                    href={buildWaLink(
                      `Halo, saya mau pesan ${platform.name} paket ${plan.duration} seharga Rp ${formatPrice(plan.price)}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl text-white font-bold text-sm transition-all hover:brightness-110 active:scale-95 mb-3 flex items-center justify-center gap-2"
                    style={{ background: platform.color }}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Beli Sekarang via WhatsApp
                  </a>

                  <p className="text-center text-xs text-(--color-muted)">
                    <svg className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Pembayaran aman &amp; terenkripsi
                  </p>
                </>
              ) : (
                <p className="text-sm text-(--color-muted) text-center py-4">Pilih paket terlebih dahulu</p>
              )}

              {/* Payment methods */}
              <div className="mt-5 pt-4 border-t border-(--color-border)">
                <p className="text-xs text-(--color-muted) mb-3">Metode Pembayaran:</p>
                <div className="flex flex-wrap gap-2">
                  {["DANA", "OVO", "GoPay", "BCA", "BRI", "QRIS"].map((method) => (
                    <span key={method} className="text-xs px-2 py-1 bg-(--color-background) border border-(--color-border) rounded font-medium text-(--color-muted)">
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
