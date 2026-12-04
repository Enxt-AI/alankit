"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { logout, useAuthSession } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BarChart2,
  Bell,
  Bookmark,
  CircleUserRound,
  ClipboardList,
  Home,
  LayoutDashboard,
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
  authOnly?: boolean;
  guestOnly?: boolean;
  skipActive?: boolean;
  children?: { label: string; href: string; description?: string }[];
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Stocks", href: "/stocks", icon: LayoutGrid },
  { label: "About us", href: "/about", icon: CircleUserRound },
  { label: "Support", href: "/support", icon: LifeBuoy },
];

const accountNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Portfolio", href: "/dashboard?view=portfolio", icon: BarChart2, skipActive: true },
  { label: "Watchlist", href: "/watchlist", icon: Bookmark },
  { label: "Orders", href: "/dashboard?view=orders", icon: ClipboardList, skipActive: true },
];

export function Header() {
  const isAuthenticated = useAuthSession();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  const visibleNavItems = navItems.filter(
    (item) =>
      (!item.authOnly || isAuthenticated) &&
      (!item.guestOnly || !isAuthenticated)
  );
  const drawerNavItems = [
    ...visibleNavItems.filter((item) => item.href !== "/support"),
    ...(isAuthenticated ? accountNavItems : []),
    ...visibleNavItems.filter((item) => item.href === "/support"),
  ];

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      setMobileMenuOpen(false);
      setProfileMenuOpen(false);
      router.push("/login");
    } finally {
      setLoggingOut(false);
    }
  }

  // Close profile dropdown on route change
  useEffect(() => {
    setProfileMenuOpen(false);
  }, [pathname]);

  // Close profile dropdown on outside click / Esc
  useEffect(() => {
    if (!profileMenuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [profileMenuOpen]);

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
      <div className="mx-auto flex h-[52px] sm:h-[56px] max-w-7xl items-center justify-between relative px-4 sm:px-6 lg:px-8">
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
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
          {visibleNavItems.map((item) => {
            const isActive =
              !item.skipActive &&
              (item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href));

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
          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => setProfileMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={profileMenuOpen}
              aria-label="Account menu"
              className={`inline-flex size-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                profileMenuOpen
                  ? "border-zinc-300 bg-zinc-100 text-zinc-900"
                  : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <User className="size-[17px]" strokeWidth={1.75} />
            </button>
            {profileMenuOpen && (
              <div
                role="menu"
                aria-label="Account"
                className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-lg border border-zinc-200/80 bg-white py-1 shadow-lg shadow-zinc-950/5"
              >
                <Link
                  href="/dashboard"
                  role="menuitem"
                  className="flex h-8 items-center gap-2 px-3 text-[12.5px] font-normal text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                >
                  <LayoutDashboard className="size-3.5" strokeWidth={1.75} />
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/profile"
                  role="menuitem"
                  className="flex h-8 items-center gap-2 px-3 text-[12.5px] font-normal text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                >
                  <User className="size-3.5" strokeWidth={1.75} />
                  <span>Profile</span>
                </Link>
                <div className="mx-3 my-1.5 border-t border-zinc-100" />
                <button
                  type="button"
                  role="menuitem"
                  disabled={loggingOut}
                  onClick={() => void handleLogout()}
                  className="flex h-8 w-full items-center gap-2 px-3 text-left text-[12.5px] font-normal text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="size-3.5" strokeWidth={1.75} />
                  <span>{loggingOut ? "Signing out…" : "Logout"}</span>
                </button>
              </div>
            )}
          </div>
          </>}

          {!isAuthenticated && <Link href="/login" className="inline-flex h-7 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 text-[12px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50">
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
              className="inline-flex h-7 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 text-[12px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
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
            {drawerNavItems.map((item) => {
              const isActive =
                !item.skipActive &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] transition-colors ${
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
        </nav>
      </div>
    </>
  );
}
