"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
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
  LoaderCircle,
  LogOut,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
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

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const signInButtonClass = `inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2563EB] font-medium text-white transition-colors hover:bg-[#1D4ED8] ${focusRing}`;
const ghostIconButtonClass = `inline-flex shrink-0 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 ${focusRing}`;
const logoClassName = "h-6 w-auto max-w-[140px] object-contain sm:h-7 sm:max-w-[180px] md:max-w-[196px] lg:h-8 lg:max-w-[224px]";

export function Header() {
  const isAuthenticated = useAuthSession();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const profileButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isItemActive = (item: NavItem) =>
    !item.skipActive &&
    (item.href === "/"
      ? pathname === "/"
      : pathname.startsWith(item.href));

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
  const notificationsActive = pathname.startsWith("/notifications");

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

  function closeMobileMenu(restoreFocus = false) {
    setMobileMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus({ preventScroll: true });
  }

  function handleProfileButtonKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    setProfileMenuOpen(true);
    requestAnimationFrame(() => {
      const items = profileMenuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled])'
      );
      if (!items?.length) return;
      (event.key === "ArrowDown" ? items[0] : items[items.length - 1]).focus();
    });
  }

  function handleProfileMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const items = Array.from(
      profileMenuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled])'
      ) ?? []
    );
    if (!items.length) return;
    event.preventDefault();
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex = 0;
    if (event.key === "ArrowDown") {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }
    items[nextIndex].focus();
  }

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
      if (event.key !== "Escape") return;
      setProfileMenuOpen(false);
      profileButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [profileMenuOpen]);

  // Lock body scroll, focus the drawer, trap Tab, and close on Esc
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="font-header sticky top-0 z-30 w-full border-b border-zinc-200/70 bg-white/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-16 lg:px-10">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-1">
            {/* Mobile Menu Button - LEFT side, open menu icon, no border */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`inline-flex size-10 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 md:hidden ${focusRing}`}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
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
            <Link
              href="/"
              className={`flex shrink-0 items-center rounded-md ${focusRing}`}
              aria-label="UnlistedScripts home"
            >
              <Image
                src="/logo2.png?v=2"
                alt="unlistedscripts"
                width={224}
                height={32}
                className={logoClassName}
                priority
              />
            </Link>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex"
          >
            {visibleNavItems.map((item) => {
              const isActive = isItemActive(item);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex h-9 items-center rounded-full px-3 text-sm transition-colors lg:px-3.5 ${focusRing} ${
                    isActive
                      ? "bg-zinc-100 font-medium text-zinc-900"
                      : "font-normal text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Account controls depend on the current session. */}
          <div className="hidden items-center gap-1 md:flex">
            {isAuthenticated && (
              <>
                <Link
                  href="/notifications"
                  title="Notifications"
                  aria-label="Notifications"
                  aria-current={notificationsActive ? "page" : undefined}
                  className={`size-9 ${ghostIconButtonClass} ${
                    notificationsActive ? "bg-zinc-100 text-zinc-900" : ""
                  }`}
                >
                  <Bell className="size-[18px]" strokeWidth={1.75} />
                </Link>
                <div
                  className="relative flex h-16 items-center"
                  ref={profileMenuRef}
                  onBlur={(event) => {
                    if (
                      event.relatedTarget &&
                      !event.currentTarget.contains(event.relatedTarget as Node)
                    ) {
                      setProfileMenuOpen(false);
                    }
                  }}
                >
                  <button
                    ref={profileButtonRef}
                    type="button"
                    onClick={() => setProfileMenuOpen((open) => !open)}
                    onKeyDown={handleProfileButtonKeyDown}
                    aria-haspopup="menu"
                    aria-expanded={profileMenuOpen}
                    aria-controls={profileMenuOpen ? "account-menu" : undefined}
                    aria-label="Account menu"
                    className={`size-9 ${ghostIconButtonClass} ${
                      profileMenuOpen ? "bg-zinc-100 text-zinc-900" : ""
                    }`}
                  >
                    <User className="size-[18px]" strokeWidth={1.75} />
                  </button>
                  {profileMenuOpen && (
                    <div
                      id="account-menu"
                      role="menu"
                      aria-label="Account"
                      onKeyDown={handleProfileMenuKeyDown}
                      className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-zinc-200/80 bg-white p-1.5 shadow-lg shadow-zinc-950/[0.06]"
                    >
                      <Link
                        href="/dashboard"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-zinc-700 outline-none transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:bg-zinc-100 focus:text-zinc-900"
                      >
                        <LayoutDashboard className="size-4 shrink-0" strokeWidth={1.75} />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/profile"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-zinc-700 outline-none transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:bg-zinc-100 focus:text-zinc-900"
                      >
                        <User className="size-4 shrink-0" strokeWidth={1.75} />
                        <span>Profile</span>
                      </Link>
                      <div className="my-1.5 h-px bg-zinc-100" role="separator" />
                      <button
                        type="button"
                        role="menuitem"
                        disabled={loggingOut}
                        aria-busy={loggingOut}
                        onClick={() => void handleLogout()}
                        className="flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left text-sm text-zinc-700 outline-none transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:bg-zinc-100 focus:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loggingOut ? (
                          <LoaderCircle
                            className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
                            strokeWidth={1.75}
                          />
                        ) : (
                          <LogOut className="size-4 shrink-0" strokeWidth={1.75} />
                        )}
                        <span>{loggingOut ? "Signing out…" : "Logout"}</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {isAuthenticated === false && pathname !== "/login" && (
              <Link
                href="/login"
                className={`h-9 px-4 text-[13px] ${signInButtonClass}`}
              >
                <span>Sign In</span>
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
              </Link>
            )}
          </div>

          {/* Mobile right actions - visible on phone */}
          <div className="flex items-center gap-1 md:hidden">
            {isAuthenticated ? (
              <>
                <Link
                  href="/notifications"
                  aria-label="Notifications"
                  aria-current={notificationsActive ? "page" : undefined}
                  className={`size-10 ${ghostIconButtonClass} ${
                    notificationsActive ? "bg-zinc-100 text-zinc-900" : ""
                  }`}
                >
                  <Bell className="size-[18px]" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/profile"
                  aria-label="Profile"
                  aria-current={pathname.startsWith("/profile") ? "page" : undefined}
                  className={`size-10 ${ghostIconButtonClass} ${
                    pathname.startsWith("/profile") ? "bg-zinc-100 text-zinc-900" : ""
                  }`}
                >
                  <User className="size-[18px]" strokeWidth={1.75} />
                </Link>
              </>
            ) : isAuthenticated === false && pathname !== "/login" ? (
              <Link
                href="/login"
                className={`h-9 px-3.5 text-[13px] ${signInButtonClass}`}
              >
                <span>Sign In</span>
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      {/* Mobile Sidebar with Icons - Drawer - outside header so fixed positioning isn't trapped by backdrop-blur */}
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => closeMobileMenu(true)}
        className={`fixed inset-0 z-40 bg-zinc-950/35 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          mobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`font-header fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-[320px] flex-col rounded-r-2xl bg-white text-sm text-zinc-900 shadow-xl shadow-zinc-950/10 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-100 pl-4 pr-3">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex shrink-0 items-center rounded-md ${focusRing}`}
            aria-label="UnlistedScripts home"
          >
            <Image
              src="/logo2.png?v=2"
              alt="unlistedscripts"
              width={224}
              height={32}
              className={logoClassName}
            />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => closeMobileMenu(true)}
            aria-label="Close navigation menu"
            className={`size-10 ${ghostIconButtonClass}`}
          >
            <X className="size-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Nav Links with Icons */}
        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {drawerNavItems.map((item) => {
              const isActive = isItemActive(item);
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${focusRing} ${
                      isActive
                        ? "bg-zinc-100 font-medium text-zinc-900"
                        : "font-normal text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                    }`}
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? "bg-white text-zinc-900 shadow-2xs ring-1 ring-zinc-200/70"
                          : "bg-zinc-50 text-zinc-500 group-hover:bg-zinc-100 group-hover:text-zinc-700"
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
