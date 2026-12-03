"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo.png";
import { logout, useAuthSession } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Home,
  LayoutGrid,
  LifeBuoy,
  LogIn,
  LogOut,
  PanelLeft,
  User,
  X,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: { label: string; href: string; description?: string }[];
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Stocks", href: "/stocks", icon: LayoutGrid },
  { label: "Support", href: "/support", icon: LifeBuoy },
];

export function Header() {
  const isAuthenticated = useAuthSession();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      setMobileMenuOpen(false);
      router.push("/login");
    } finally {
      setLoggingOut(false);
    }
  }

  // Lock body scroll + Esc to close
  useEffect(() => {
    if (mobileMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileMenuOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = original;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, [mobileMenuOpen]);

  return (
    <header className="w-full bg-white border-b border-zinc-100">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left: Hamburger + Brand Logo */}
        <div className="flex items-center gap-2.5">
          {/* Mobile Menu Button - LEFT side with different icon */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 md:hidden cursor-pointer"
            aria-label="Open navigation menu"
          >
            <PanelLeft className="size-4" />
          </button>
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image src={logo} alt="UnlistedStocx" className="h-auto w-32 sm:w-40" preload />
          </Link>
        </div>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "font-medium text-zinc-900 underline underline-offset-4 decoration-zinc-900"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Account controls depend on the current session. */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && <>
          <Link
            href="/notifications"
            title="Notifications"
            aria-label="Notifications"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
          >
            <Bell className="size-4" />
          </Link>
          <Link
            href="/profile"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
          >
            <User className="size-4 text-[#2563EB]" />
            <span>Profile</span>
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 disabled:opacity-50"
          >
            <LogOut className="size-4" />
            <span>{loggingOut ? "Signing out…" : "Logout"}</span>
          </button>
          </>}

          {!isAuthenticated && <Link href="/login" className="inline-flex h-9 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]">
            Sign In
          </Link>}
        </div>

      </div>

      {/* Mobile Sidebar with Icons - Drawer */}
      {/* Backdrop */}
      <div
        aria-hidden={!mobileMenuOpen}
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      {/* Drawer Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[78%] max-w-[300px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-14 sm:h-16 items-center justify-between border-b border-zinc-100 px-6">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="shrink-0">
            <Image src={logo} alt="UnlistedStocx" className="h-auto w-32" preload />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex size-8 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Nav Links with Icons */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                    }`}
                  >
                    <span
                      className={`flex size-8 items-center justify-center rounded-lg ${
                        isActive ? "bg-[#2563EB] text-white" : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Auth section inside drawer */}
          {isAuthenticated && (
            <div className="mt-6 border-t border-zinc-100 pt-6 space-y-1.5">
              <Link
                href="/notifications"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
                  <Bell className="size-4" />
                </span>
                <span>Notifications</span>
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-100 text-[#2563EB]">
                  <User className="size-4" />
                </span>
                <span>Profile</span>
              </Link>
            </div>
          )}
        </nav>

        {/* Drawer Footer */}
        <div className="border-t border-zinc-100 p-4">
          {isAuthenticated ? (
            <button
              type="button"
              disabled={loggingOut}
              onClick={() => void handleLogout()}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
            >
              <LogOut className="size-4" />
              <span>{loggingOut ? "Signing out…" : "Logout"}</span>
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <LogIn className="size-4" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
