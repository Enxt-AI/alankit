"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { logout, useAuthSession } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  CircleUserRound,
  Home,
  LayoutGrid,
  LifeBuoy,
  LogOut,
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
  { label: "About", href: "/about", icon: CircleUserRound },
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
    <>
    <header className="font-header sticky top-0 z-30 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-[52px] sm:h-[56px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Hamburger + Brand Logo */}
        <div className="flex items-center gap-1.5">
          {/* Mobile Menu Button - LEFT side, fries icon, no border */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex size-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 md:hidden cursor-pointer"
            aria-label="Open navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-[18px]"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="14" y2="17" />
            </svg>
          </button>
          <Link href="/" className="flex items-center shrink-0" aria-label="UnlistedScripts home">
            <Image
              src="/logo-unlistedscripts.png"
              alt="unlistedscripts"
              width={192}
              height={49}
              className="h-[36px] w-auto max-w-[168px] object-contain"
              priority
            />
          </Link>
        </div>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[13px] transition-colors ${
                  isActive
                    ? "font-medium text-zinc-900"
                    : "font-normal text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Account controls depend on the current session. */}
        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated && <>
          <Link
            href="/notifications"
            title="Notifications"
            aria-label="Notifications"
            className="inline-flex size-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <Bell className="size-[17px]" strokeWidth={1.75} />
          </Link>
          <Link
            href="/profile"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 text-[13px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
          >
            <User className="size-3.5" strokeWidth={1.75} />
            <span>Profile</span>
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50"
          >
            <LogOut className="size-3.5" strokeWidth={1.75} />
            <span>{loggingOut ? "Signing out…" : "Logout"}</span>
          </button>
          </>}

          {!isAuthenticated && <Link href="/login" className="inline-flex h-8 items-center gap-1 rounded-full border border-zinc-200 bg-white px-4 text-[13px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50">
            <span>Sign In</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </Link>}
        </div>

        {/* Mobile right actions - visible on phone */}
        <div className="flex items-center gap-1.5 md:hidden">
          {isAuthenticated ? (
            <>
              <Link
                href="/notifications"
                aria-label="Notifications"
                className="inline-flex size-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100"
              >
                <Bell className="size-[18px]" strokeWidth={1.75} />
              </Link>
              <Link
                href="/profile"
                aria-label="Profile"
                className="inline-flex size-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100"
              >
                <User className="size-[18px]" strokeWidth={1.75} />
              </Link>
            </>
          ) : pathname !== "/login" ? (
            <Link
              href="/login"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3.5 text-[13px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
            >
              <span>Sign In</span>
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          ) : null}
        </div>

        </div>

      </header>

      {/* Mobile Sidebar with Icons - Drawer - outside header so fixed positioning isn't trapped by backdrop-blur */}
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
        className={`font-header fixed inset-y-0 left-0 z-50 flex w-[84%] max-w-[320px] flex-col bg-white text-[13px] shadow-xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-[52px] items-center justify-between border-b border-zinc-100 px-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="shrink-0" aria-label="UnlistedScripts home">
            <Image
              src="/logo-unlistedscripts.png"
              alt="unlistedscripts"
              width={192}
              height={49}
              className="h-[34px] w-auto max-w-[160px] object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex size-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            <X className="size-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Nav Links with Icons */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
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
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] transition-colors ${
                      isActive
                        ? "bg-zinc-100 font-medium text-zinc-900"
                        : "font-normal text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                    }`}
                  >
                    <span
                      className={`flex size-8 items-center justify-center rounded-full border ${
                        isActive ? "border-zinc-200 bg-white text-zinc-900" : "border-transparent bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Auth section inside drawer */}
          {isAuthenticated && (
            <div className="mt-4 border-t border-zinc-100 pt-4 space-y-1">
              <Link
                href="/notifications"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-normal text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                  <Bell className="size-4" strokeWidth={1.75} />
                </span>
                <span>Notifications</span>
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-normal text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                  <User className="size-4" strokeWidth={1.75} />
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
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white text-[13px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 disabled:opacity-50 cursor-pointer"
            >
              <LogOut className="size-3.5" strokeWidth={1.75} />
              <span>{loggingOut ? "Signing out…" : "Logout"}</span>
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-10 w-full items-center justify-center gap-1 rounded-full border border-zinc-200 bg-white text-[13px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50 cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
