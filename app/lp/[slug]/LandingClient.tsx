"use client";

import { useState } from "react";
import { formatPrice, getDiscount, type PlatformWithPaket } from "@/lib/data/product-format";
import { buildWaLink } from "@/lib/whatsapp";
import { trackFbEvent } from "@/lib/fbpixel";
import Logo from "@/components/Logo";

const trustBadges = [
  { icon: "⚡", label: "Aktivasi Instan", desc: "Akun aktif dalam menit" },
  { icon: "🛡️", label: "Bergaransi", desc: "Garansi penuh selama periode" },
  { icon: "💬", label: "CS 24 Jam", desc: "Siap membantu kapanpun" },
  { icon: "🔒", label: "Pembayaran Aman", desc: "Transaksi terenkripsi" },
];

// Deliberately single-purpose: hero, plan picker, one CTA. No breadcrumb,
// no nav, no links to other products or pages — every element that could
// pull ad traffic away from the WhatsApp CTA is left out on purpose.
export default function LandingClient({ platform }: { platform: PlatformWithPaket }) {
  const defaultPlanId = platform.paket.length
    ? (platform.paket.find((p) => p.popular)?.id ?? platform.paket[0].id)
    : null;

  const [selectedPlan, setSelectedPlan] = useState<number | null>(defaultPlanId);
  const plan = selectedPlan ? platform.paket.find((p) => p.id === selectedPlan) : undefined;
  const planDiscount = plan ? getDiscount(plan.originalPrice, plan.price) : 0;

  function handleOrderClick() {
    if (!plan) return;
    trackFbEvent("Lead", {
      content_name: platform.name,
      content_category: plan.duration,
      value: plan.price,
      currency: "IDR",
    });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Minimal header — wordmark only, no nav links */}
      <div className="mb-8">
        <Logo className="text-2xl" />
      </div>

      {/* Hero */}
      <section
        className="rounded-3xl p-8 mb-6 text-center"
        style={{ background: `linear-gradient(135deg, ${platform.colorLight} 0%, transparent 70%)` }}
      >
        {platform.badge && (
          <span
            className="inline-block text-xs font-bold px-2.5 py-1 rounded-full text-white mb-3"
            style={{ background: platform.color }}
          >
            {platform.badge}
          </span>
        )}
        <h1 className="text-3xl md:text-4xl font-black text-(--color-text) mb-2">{platform.name}</h1>
        <p className="text-(--color-muted) mb-4">{platform.tagline}</p>
        <div className="flex items-center justify-center gap-2 text-sm text-(--color-muted)">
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
            <span className="font-bold text-(--color-text) ml-1">{platform.rating}</span>
          </div>
          <span>•</span>
          <span>{platform.soldCount} terjual</span>
        </div>
      </section>

      {/* Trust badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {trustBadges.map((badge) => (
          <div key={badge.label} className="bg-(--color-surface) border border-(--color-border) rounded-xl p-3 text-center">
            <span className="text-lg block mb-1">{badge.icon}</span>
            <p className="text-xs font-semibold text-(--color-text)">{badge.label}</p>
          </div>
        ))}
      </div>

      {/* Plan picker */}
      <section className="mb-6">
        <h2 className="font-bold text-(--color-text) mb-3">Pilih Paket</h2>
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
      </section>

      {/* Order summary + single CTA */}
      {plan && (
        <section className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 sticky bottom-4">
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
              `Halo, saya mau pesan ${platform.name} paket ${plan.duration} seharga Rp ${formatPrice(plan.price)} (dari Iklan).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOrderClick}
            className="w-full py-3.5 rounded-xl text-white font-bold text-sm transition-all hover:brightness-110 active:scale-95 flex items-center justify-center gap-2"
            style={{ background: platform.color }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Pesan Sekarang via WhatsApp
          </a>

          <p className="text-center text-xs text-(--color-muted) mt-3">
            <svg className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Pembayaran aman &amp; terenkripsi
          </p>
        </section>
      )}
    </div>
  );
}
