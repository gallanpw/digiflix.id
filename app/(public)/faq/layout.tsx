import type { Metadata } from "next";

// Lives in a layout because page.tsx is a Client Component and cannot export metadata.
export const metadata: Metadata = {
  title: "FAQ — Digiflix",
  description: "Jawaban pertanyaan yang sering diajukan seputar pemesanan, pembayaran, dan garansi akun di Digiflix.",
  alternates: { canonical: "/faq" },
};

export default function FaqLayout({ children }: LayoutProps<"/faq">) {
  return children;
}
