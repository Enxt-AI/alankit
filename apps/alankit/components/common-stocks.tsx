"use client";

import { useState } from "react";
import Link from "next/link";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StockLogo } from "@/components/stock-logo";
import { FEATURED_STOCKS, type FeaturedStock } from "@/lib/featured-stocks";

const filterTabs = [
  "Overview",
  "Performance",
  "Extended Hours",
  "Valuation",
  "Dividends",
  "Profitability",
  "Income Statement",
  "Cash Flow",
];

type CommonStockRow = FeaturedStock;

const commonStocksData: CommonStockRow[] = FEATURED_STOCKS;

export function CommonStocks() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [showFilters, setShowFilters] = useState(false);
  const [sectorFilter, setSectorFilter] = useState("All");

  const sectors = ["All", ...Array.from(new Set(commonStocksData.map((row) => row.sector)))];

  const parseChange = (value: string) => parseFloat(value.replace("%", "")) || 0;
  const parsePrice = (value: string) => Number(value.replace(/[^0-9.]/g, "")) || 0;
  const parseDividend = (value: string) => parseFloat(value.replace("%", "")) || 0;
  const parseRelVolume = (value: string) => parseFloat(value) || 0;
  const parseVolume = (value: string) => {
    const num = parseFloat(value) || 0;
    if (value.endsWith("M")) return num * 1_000_000;
    if (value.endsWith("K")) return num * 1_000;
    return num;
  };

  const tabSort: Record<string, (a: CommonStockRow, b: CommonStockRow) => number> = {
    Overview: () => 0,
    Performance: (a, b) => parseChange(b.change) - parseChange(a.change),
    "Extended Hours": (a, b) => parseRelVolume(b.relVolume) - parseRelVolume(a.relVolume),
    Valuation: (a, b) => parsePrice(b.price) - parsePrice(a.price),
    Dividends: (a, b) => parseDividend(b.dividendYield) - parseDividend(a.dividendYield),
    Profitability: (a, b) => parseChange(b.change) - parseChange(a.change),
    "Income Statement": (a, b) => parseVolume(b.volume) - parseVolume(a.volume),
    "Cash Flow": (a, b) => parseVolume(b.volume) - parseVolume(a.volume),
  };

  const visibleRows = commonStocksData
    .filter((row) => sectorFilter === "All" || row.sector === sectorFilter)
    .sort(tabSort[activeTab] ?? (() => 0));

  const isFiltered = sectorFilter !== "All";

  return (
    <section className="w-full bg-white pb-20 pt-2">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <ScrollReveal variant="fade-up">
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-[38px]">
            Common Indian Unlisted stocks
          </h2>
        </ScrollReveal>

        {/* Description */}
        <ScrollReveal variant="fade-up" delayMs={100}>
          <p className="mt-3 sm:mt-4 max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-[15px]">
            As a shareholder, you are entitled to a share of the company&apos;s
            profits through dividends. Stock values can also rise or fall along
            with changes in the company&apos;s value. Here are some Indian stocks
            worth investing in.
          </p>
        </ScrollReveal>

        {/* Filter Tabs + Funnel Button */}
        <ScrollReveal variant="fade-up" delayMs={180}>
          <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`h-8 sm:h-10 rounded-md sm:rounded-lg px-3 sm:px-4 text-[11px] sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#2563EB] text-white"
                        : "border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Filter stocks"
              aria-expanded={showFilters}
              onClick={() => setShowFilters((open) => !open)}
              className={`relative flex size-8 sm:size-10 shrink-0 items-center justify-center rounded-md sm:rounded-lg border transition-colors cursor-pointer ${
                showFilters || isFiltered
                  ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                  : "border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <Filter className="size-3.5 sm:size-4" />
              {isFiltered && (
                <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-[#2563EB] ring-2 ring-white" />
              )}
            </button>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div className="mt-3 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-zinc-900">
                  Filter by sector
                  <span className="ml-2 font-normal text-zinc-500">
                    {visibleRows.length} of {commonStocksData.length} shown
                    {activeTab !== "Overview" ? ` · sorted by ${activeTab}` : ""}
                  </span>
                </p>
                {isFiltered && (
                  <button
                    type="button"
                    onClick={() => setSectorFilter("All")}
                    className="text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                {sectors.map((sector) => {
                  const isActive = sectorFilter === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setSectorFilter(sector)}
                      className={`h-7 sm:h-8 rounded-md px-2.5 sm:px-3 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-zinc-900 text-white"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                      }`}
                    >
                      {sector}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </ScrollReveal>

        {/* Stocks Table */}
        <ScrollReveal variant="fade-up" delayMs={260}>
          <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-100 text-xs font-normal text-zinc-500">
                    <th className="py-3.5 pl-5 pr-4 font-normal">Symbol</th>
                    <th className="px-4 py-3.5 font-normal">Price</th>
                    <th className="px-4 py-3.5 font-normal">Change %</th>
                    <th className="px-4 py-3.5 font-normal">Volume</th>
                    <th className="px-4 py-3.5 font-normal">Rel Volume</th>
                    <th className="px-4 py-3.5 font-normal">Market Cap</th>
                    <th className="px-4 py-3.5 font-normal">Dividend %</th>
                    <th className="py-3.5 pl-4 pr-5 font-normal">Sector</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-sm">
                  {visibleRows.map((row) => (
                    <tr
                      key={row.ticker}
                      className="transition-colors hover:bg-zinc-50/70"
                    >
                      {/* Symbol Column */}
                      <td className="py-4 pl-5 pr-4">
                        <Link
                          href={`/stocks/${row.id}`}
                          className="flex items-center gap-3 group"
                        >
                          <StockLogo stock={row} size="xs" />
                          <span className="inline-flex items-center rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-600 group-hover:bg-blue-50 group-hover:text-[#2563EB] transition-colors">
                            {row.ticker}
                          </span>
                          <span className="max-w-[200px] truncate text-xs sm:text-[13px] font-normal text-zinc-900 uppercase group-hover:text-[#2563EB] transition-colors">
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
                            row.isPositive ? "bg-[#4D9A78]" : "bg-[#C8524B]"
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
                  {visibleRows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-5 py-10 text-center text-sm text-zinc-500">
                        No stocks match this filter.{" "}
                        <button
                          type="button"
                          onClick={() => setSectorFilter("All")}
                          className="font-medium text-[#2563EB] hover:underline cursor-pointer"
                        >
                          Clear filter
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* Load More Button */}
        <ScrollReveal variant="fade-up" delayMs={340}>
          <div className="mt-6 sm:mt-8 flex justify-center">
            <Link href="/stocks">
              <Button
                variant="outline"
                className="h-8 sm:h-10 rounded-md sm:rounded-lg border-zinc-200 bg-white px-4 sm:px-5 text-[11px] sm:text-sm font-medium text-zinc-800 hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer"
              >
                Load More
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
