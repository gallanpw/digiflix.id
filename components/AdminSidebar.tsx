"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/app/admin/actions";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "📊" },
  { label: "Produk", href: "/admin/produk", icon: "🎬" },
  { label: "Blog", href: "/admin/blog", icon: "📝" },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: "⚙️", adminOnly: true },
];

export default function AdminSidebar({
  children,
  name,
  email,
  role,
}: {
  children: React.ReactNode;
  name: string;
  email: string;
  role: "admin" | "staff";
}) {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  const visibleNavItems = navItems.filter((item) => !item.adminOnly || role === "admin");

  function isActive(href: string): boolean {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className={`transition-all duration-300 bg-surface border-r border-border flex flex-col ${isOpen ? "w-64" : "w-20"}`}>
        {/* Logo */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          {isOpen && <Logo className="text-xl" />}
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-surface-2 rounded-lg transition-colors" aria-label="Toggle sidebar">
            {isOpen ? <span>◀</span> : <span>▶</span>}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-2">
            {visibleNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.href) ? "bg-gradient-to-r from-red-600 to-red-500 text-text" : "text-muted hover:text-text hover:bg-surface-2"
                  }`}
                >
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  {isOpen && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="border-t border-border p-4">
          {isOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center text-text text-xs font-bold shrink-0">
                {role === "admin" ? "A" : "S"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text truncate">{name}</p>
                <p className="text-xs text-muted truncate">{email}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted">{role === "admin" ? "Admin" : "Staff"}</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 mx-auto" />
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-surface border-b border-border px-8 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-text">Admin Panel</h2>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle className="hover:bg-surface-2" />
            <form action={logoutAdmin}>
              <button
                type="submit"
                className="px-3 py-2 rounded-lg text-sm font-medium text-muted hover:text-text hover:bg-surface-2 transition-colors"
              >
                Logout
              </button>
            </form>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-background p-8">{children}</div>
      </div>
    </div>
  );
}
