import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digiflix — Streaming Premium, Harga Terjangkau",
  description:
    "Berlangganan Netflix, Disney+ Hotstar, dan HBO Max dengan harga spesial. Akun instan, bergaransi, dan dukungan 24 jam.",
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
