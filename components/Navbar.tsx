"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildWaLink } from "@/lib/whatsapp";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

// "Produk" isn't a route — it's an anchor link to the #produk section on
// the homepage (temanakun.com-style scroll nav). Works from any page:
// "/#produk" navigates home then the browser jumps to the hash. Keeps
// this list stable no matter how many platforms admins add later —
// no per-product nav entry to maintain.
const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/#produk", label: "Produk" },
  { href: "/blog", label: "Blog" },
];

const waChatLink = buildWaLink("Halo, saya mau tanya-tanya soal paket streaming di Digiflix.");

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-background)/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo className="text-xl" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? "text-(--color-primary) bg-(--color-primary)/10"
                    : "text-(--color-muted) hover:text-(--color-text) hover:bg-(--color-surface)"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={waChatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-(--color-muted) hover:text-(--color-text) hover:bg-(--color-surface)"
            >
              Chat CS
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a
              href={waChatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold bg-(--color-primary) hover:bg-(--color-primary-hover) text-white rounded-lg transition-colors"
            >
              Pesan via WhatsApp
            </a>
          </div>

          {/* Mobile: theme toggle + menu button */}
          <div className="flex md:hidden items-center gap-1">
            <ThemeToggle />
            <button
              className="p-2 rounded-lg text-(--color-muted) hover:text-(--color-text) hover:bg-(--color-surface) transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-(--color-border) bg-(--color-surface) px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive(link.href)
                  ? "text-(--color-primary) bg-(--color-primary)/10"
                  : "text-(--color-muted) hover:text-(--color-text)"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={waChatLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-(--color-muted) hover:text-(--color-text)"
          >
            Chat CS
          </a>
          <div className="flex gap-3 mt-3 pt-3 border-t border-(--color-border)">
            <a
              href={waChatLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 text-sm font-semibold bg-(--color-primary) text-white rounded-lg hover:bg-(--color-primary-hover) transition-colors"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
