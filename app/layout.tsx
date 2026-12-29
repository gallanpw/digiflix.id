import type { Metadata } from "next";
import Script from "next/script";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  // Resolves the relative `alternates.canonical` set by each page. Canonical is
  // deliberately not set here, or every child route would inherit it.
  metadataBase: new URL(siteUrl),
  title: "Digiflix — Streaming Premium, Harga Terjangkau",
  description:
    "Langganan Netflix, Disney+ Hotstar, HBO Max, Spotify, ChatGPT Plus, Canva Pro, dan lainnya dengan harga spesial. Akun instan, bergaransi, dan dukungan 24 jam.",
};

// Runs before hydration so the correct theme is painted immediately —
// avoids a flash of the wrong theme on first load for returning visitors
// who explicitly picked light/dark before.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      document.documentElement.setAttribute("data-theme", stored);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </body>
    </html>
  );
}
