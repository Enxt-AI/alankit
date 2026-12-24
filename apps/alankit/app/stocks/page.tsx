"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Columns3,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { allStocks } from "@/lib/stocks-directory";

type ViewMode = "card" | "col" | "details";


const MAX_STOCK_PRICE = 7500;

const sectorOptions = [
  "All Sectors",
  "Finance",
  "Technology Services",
  "Renewable Energy",
  "Consumer Durables",
  "Retail & Energy",
  "Communications",
  "Infrastructure",
];

type TrendFilter = "all" | "gainers" | "losers";

export default function StocksPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("card");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<number>(MAX_STOCK_PRICE);
  const [selectedSector, setSelectedSector] = useState<string>("All Sectors");
  const [trendFilter, setTrendFilter] = useState<TrendFilter>("all");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredStocks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allStocks.filter((stock) => {
      const matchesSearch =
        !q ||
        stock.ticker.toLowerCase().includes(q) ||
        stock.name.toLowerCase().includes(q) ||
        stock.sector.toLowerCase().includes(q);
      const matchesPrice = stock.numericPrice <= maxPrice;
      const matchesSector =
        selectedSector === "All Sectors" || stock.sector === selectedSector;
      const matchesTrend =
        trendFilter === "all" ||
        (trendFilter === "gainers" && stock.isPositive) ||
        (trendFilter === "losers" && !stock.isPositive);

      return matchesSearch && matchesPrice && matchesSector && matchesTrend;
    });
  }, [searchQuery, maxPrice, selectedSector, trendFilter]);

  const resetFilters = () => {
    setSearchQuery("");
    setMaxPrice(MAX_STOCK_PRICE);
    setSelectedSector("All Sectors");
    setTrendFilter("all");
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    maxPrice < MAX_STOCK_PRICE ||
    selectedSector !== "All Sectors" ||
    trendFilter !== "all";

  // Count active filters for badge
  const activeFilterCount = [
    searchQuery.trim().length > 0,
    maxPrice < MAX_STOCK_PRICE,
    selectedSector !== "All Sectors",
    trendFilter !== "all",
  ].filter(Boolean).length;

  // Lock body scroll when mobile drawer is open + handle Esc
  useEffect(() => {
    if (mobileFiltersOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileFiltersOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = original;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, [mobileFiltersOpen]);

  // Reusable filter panel content
  const FiltersInner = (
    <>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-900">
          <SlidersHorizontal className="size-4 text-[#2563EB]" />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
            >
              Reset all
            </button>
          )}
          {/* Close button only visible in mobile drawer */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            aria-label="Close filters"
            className="inline-flex size-7 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* 1. Search Input */}
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-2">
          Search Stock
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Symbol or company..."
            className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-7 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
            >
              <X className="size-3" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Price Seek Bar */}
      <div className="border-t border-zinc-100 pt-5">
        <div className="flex items-center justify-between text-xs mb-2.5">
          <span className="font-medium text-zinc-700">Price Range</span>
          <span className="font-semibold text-[#2563EB] tabular-nums">
            Up to ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <input
          type="range"
          min={10}
          max={MAX_STOCK_PRICE}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum stock price filter"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-[#2563EB]"
        />

        <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400">
          <span>₹10</span>
          <span>₹3,500</span>
          <span>₹{MAX_STOCK_PRICE.toLocaleString("en-IN")}</span>
        </div>

        {/* Quick Price Presets */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            { label: "Under ₹500", value: 500 },
            { label: "Under ₹1,500", value: 1500 },
            { label: "Under ₹3,000", value: 3000 },
            { label: "All", value: MAX_STOCK_PRICE },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setMaxPrice(preset.value)}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                maxPrice === preset.value
                  ? "bg-blue-50 text-[#2563EB] ring-1 ring-[#2563EB]/30"
                  : "bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/70"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Market Performance Filter */}
      <div className="border-t border-zinc-100 pt-5">
        <p className="text-xs font-medium text-zinc-700 mb-2.5">
          Market Trend
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "all", label: "All" },
            { id: "gainers", label: "Gainers" },
            { id: "losers", label: "Losers" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTrendFilter(item.id as TrendFilter)}
              className={`rounded-lg py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                trendFilter === item.id
                  ? "bg-[#2563EB] text-white"
                  : "border border-zinc-200/80 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Sector Filter List */}
      <div className="border-t border-zinc-100 pt-5">
        <p className="text-xs font-medium text-zinc-700 mb-2.5">Sector</p>
        <div className="space-y-1">
          {sectorOptions.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-blue-50/80 font-medium text-[#2563EB]"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                }`}
              >
                <span>{sector}</span>
                {active && (
                  <span className="size-1.5 rounded-full bg-[#2563EB]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Top Header Row: Title on Left + ONLY View Icons on Right */}
          <ScrollReveal variant="fade-up">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-100 pb-6">
              <div>
                <h1 className="text-3xl font-normal tracking-tight text-zinc-900 sm:text-[38px]">
                  Unlisted Stocks in India
                </h1>
                <p className="mt-2 text-xs sm:text-sm text-zinc-500">
                  Showing {filteredStocks.length} of {allStocks.length} Indian
                  stocks
                </p>
              </div>

              {/* Right: Compact View Mode Switcher ("View: [List] [Grid] [Col]") */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-medium text-zinc-500 mr-1 hidden sm:inline">
                  View:
                </span>

                {/* List / Details View Button */}
                <button
                  type="button"
                  onClick={() => setViewMode("details")}
                  aria-label="Details List View"
                  title="Details List View"
                  className={`flex size-8 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                    viewMode === "details"
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-2xs"
                      : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle
                      cx="4.5"
                      cy="6"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <line x1="9" y1="6" x2="20" y2="6" />
                    <circle
                      cx="4.5"
                      cy="12"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <line x1="9" y1="12" x2="20" y2="12" />
                    <circle
                      cx="4.5"
                      cy="18"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <line x1="9" y1="18" x2="20" y2="18" />
                  </svg>
                </button>

                {/* Card / Grid View Button */}
                <button
                  type="button"
                  onClick={() => setViewMode("card")}
                  aria-label="Card Grid View"
                  title="Card Grid View"
                  className={`flex size-8 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                    viewMode === "card"
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-2xs"
                      : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="12" y1="4" x2="12" y2="20" />
                  </svg>
                </button>

                {/* Column View Button */}
                <button
                  type="button"
                  onClick={() => setViewMode("col")}
                  aria-label="Column View"
                  title="Column View"
                  className={`flex size-8 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                    viewMode === "col"
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-2xs"
                      : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  <Columns3 className="size-[15px]" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Mobile Filter Trigger Bar — visible only on < lg */}
          <div className="mt-4 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 cursor-pointer"
            >
              <SlidersHorizontal className="size-3.5 text-[#2563EB]" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-1 py-0.5 text-[10px] font-bold leading-none text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <span className="text-[11px] text-zinc-500">
              {filteredStocks.length} stocks
            </span>
          </div>

          {/* Main 2-Column Layout: Left Sidebar Filters + Right Stocks Content */}
          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:mt-8 lg:grid-cols-12">
            {/* LEFT SIDEBAR: Desktop only — hidden on mobile, replaced by drawer */}
            <aside className="hidden lg:col-span-3 lg:sticky lg:top-6 lg:block">
              <div className="rounded-xl border border-zinc-200/80 bg-white p-5 space-y-6">
                {FiltersInner}
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT: Stocks in Card / Col / Details View */}
            <div className="lg:col-span-9">
              {filteredStocks.length === 0 ? (
                <div className="rounded-2xl border border-zinc-200/80 bg-white p-12 text-center">
                  <p className="text-base font-medium text-zinc-900">
                    No stocks match your current filters
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-500">
                    Try adjusting your search keyword, sector, or increasing the
                    price range in the sidebar.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-xs sm:text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <>
                  {/* VIEW 1: CARD VIEW (2-col on mobile, 3-col on desktop) */}
                  {viewMode === "card" && (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                      {filteredStocks.map((stock) => (
                        <Link
                          key={stock.id}
                          href={`/stocks/${stock.id}`}
                          className="flex h-full flex-col justify-between rounded-xl border border-zinc-200/80 bg-white p-3.5 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                        >
                          {/* Top: Logo + Ticker & Company Name */}
                          <div className="flex items-center gap-2.5 sm:gap-3.5">
                            {stock.logo}
                            <div className="min-w-0 flex-1">
                              <p className="text-xs sm:text-sm font-medium text-zinc-900 leading-tight truncate">
                                {stock.ticker}
                              </p>
                              <p className="mt-1 truncate text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wide leading-tight">
                                {stock.name}
                              </p>
                            </div>
                          </div>

                          {/* Bottom: Price + Change Badge */}
                          <div className="mt-4 sm:mt-7 flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className="text-xs sm:text-sm font-medium text-zinc-900">
                              {stock.price}
                            </span>
                            <span
                              className={`inline-flex items-center rounded px-1 sm:px-1.5 py-0.5 text-[10px] sm:text-xs font-medium text-white ${
                                stock.isPositive
                                  ? "bg-[#4D9A78]"
                                  : "bg-[#C8524B]"
                              }`}
                            >
                              {stock.change}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* VIEW 2: COL VIEW (2-Column Compact Row Layout next to Sidebar) */}
                  {viewMode === "col" && (
                    <div className="grid grid-cols-1 gap-x-8 gap-y-1 md:grid-cols-2">
                      {filteredStocks.map((stock) => (
                        <Link
                          key={stock.id}
                          href={`/stocks/${stock.id}`}
                          className="flex items-center justify-between gap-4 border-b border-zinc-100 py-4 transition-colors hover:bg-zinc-50/80 px-2 rounded-lg"
                        >
                          {/* Left: Logo + Company Name & Ticker */}
                          <div className="flex min-w-0 items-center gap-3.5">
                            {stock.logo}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-normal text-zinc-900">
                                {stock.name}
                              </p>
                              <p className="mt-0.5 text-xs text-zinc-500 uppercase">
                                {stock.ticker}
                              </p>
                            </div>
                          </div>

                          {/* Right: Price + Percentage Change Badge */}
                          <div className="flex shrink-0 flex-col items-end">
                            <span className="text-sm font-normal text-zinc-900">
                              {stock.price}
                            </span>
                            <span
                              className={`mt-1 inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium text-white ${
                                stock.isPositive
                                  ? "bg-[#4D9A78]"
                                  : "bg-[#C8524B]"
                              }`}
                            >
                              {stock.change}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* VIEW 3: DETAILS / LIST VIEW (Full Financial Table) */}
                  {viewMode === "details" && (
                    <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-zinc-100 text-xs font-normal text-zinc-500">
                              <th className="py-3.5 pl-5 pr-4 font-normal">
                                Symbol
                              </th>
                              <th className="px-4 py-3.5 font-normal">Price</th>
                              <th className="px-4 py-3.5 font-normal">
                                Change %
                              </th>
                              <th className="px-4 py-3.5 font-normal">
                                Volume
                              </th>
                              <th className="px-4 py-3.5 font-normal">
                                Rel Volume
                              </th>
                              <th className="px-4 py-3.5 font-normal">
                                Market Cap
                              </th>
                              <th className="px-4 py-3.5 font-normal">
                                Dividend %
                              </th>
                              <th className="py-3.5 pl-4 pr-5 font-normal">
                                Sector
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-100 text-sm">
                            {filteredStocks.map((row) => (
                              <tr
                                key={row.id}
                                className="transition-colors hover:bg-zinc-50/70"
                              >
                                {/* Symbol Column */}
                                <td className="py-4 pl-5 pr-4">
                                  <Link
                                    href={`/stocks/${row.id}`}
                                    className="flex items-center gap-3 group"
                                  >
                                    <div className="scale-75 origin-left -mr-2">
                                      {row.logo}
                                    </div>
                                    <span className="inline-flex items-center rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-600 group-hover:bg-blue-50 group-hover:text-[#2563EB] transition-colors">
                                      {row.ticker}
                                    </span>
                                    <span className="max-w-[180px] truncate text-xs sm:text-[13px] font-normal text-zinc-900 uppercase group-hover:text-[#2563EB] transition-colors">
                                      {row.name}
                                    </span>
                                  </Link>
                                </td>

                                {/* Price */}
                                <td className="px-4 py-4 text-xs sm:text-[13px] text-zinc-900">
                                  {row.price}
                                </td>

                                {/* Change % */}
                                <td className="px-4 py-4">
                                  <span
                                    className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium text-white ${
                                      row.isPositive
                                        ? "bg-[#4D9A78]"
                                        : "bg-[#C8524B]"
                                    }`}
                                  >
                                    {row.change}
                                  </span>
                                </td>

                                {/* Volume */}
                                <td className="px-4 py-4 text-xs sm:text-[13px] text-zinc-900">
                                  {row.volume}
                                </td>

                                {/* Rel Volume */}
                                <td className="px-4 py-4 text-xs sm:text-[13px] text-zinc-900">
                                  {row.relVolume}
                                </td>

                                {/* Market Cap */}
                                <td className="px-4 py-4 text-xs sm:text-[13px] text-zinc-900">
                                  {row.marketCap}
                                </td>

                                {/* Dividend % */}
                                <td className="px-4 py-4 text-xs sm:text-[13px] text-zinc-900">
                                  {row.dividendYield}
                                </td>

                                {/* Sector */}
                                <td className="py-4 pl-4 pr-5 text-xs sm:text-[13px] text-zinc-800">
                                  {row.sector}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE FILTER DRAWER */}
      {/* Backdrop */}
      <div
        aria-hidden={!mobileFiltersOpen}
        onClick={() => setMobileFiltersOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${
          mobileFiltersOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />
      {/* Drawer Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className={`fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-[360px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileFiltersOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer scrollable content */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-6">
          {FiltersInner}
        </div>
        {/* Drawer footer actions */}
        <div className="border-t border-zinc-100 p-4 flex gap-3 bg-white">
          <button
            type="button"
            onClick={resetFilters}
            className="flex-1 rounded-lg border border-zinc-200 bg-white py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="flex-1 rounded-lg bg-[#2563EB] py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Show {filteredStocks.length} stocks
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
