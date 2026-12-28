"use client";

import Link from "next/link";
import { StockLogo } from "@/components/stock-logo";
import { FEATURED_STOCKS } from "@/lib/featured-stocks";

export function RelatedStocksCard({ currentStockId }: { currentStockId?: string }) {
  const relatedStocks = FEATURED_STOCKS.filter(
    (stock) => stock.id !== currentStockId
  );

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-6 shadow-2xs">
      {/* Heading */}
      <h3 className="text-base font-medium text-zinc-900">Related Stocks</h3>

      <div className="mt-4 divide-y divide-zinc-100">
        {relatedStocks.map((stock) => (
          <Link
            key={stock.id}
            href={`/stocks/${stock.id}`}
            className="flex items-center justify-between gap-3 py-3.5 transition-colors hover:bg-zinc-50/70"
          >
            {/* Left: Logo + Name & Ticker */}
            <div className="flex min-w-0 items-center gap-3">
              <StockLogo stock={stock} size="md" />
              <div className="min-w-0">
                <p className="truncate text-xs font-normal text-zinc-900">
                  {stock.shortName}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400 uppercase">
                  {stock.ticker}
                </p>
              </div>
            </div>

            {/* Right: Price + Change Badge */}
            <div className="flex shrink-0 flex-col items-end">
              <span className="text-xs font-normal text-zinc-900">
                {stock.price}
              </span>
              <span
                className={`mt-1 inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium text-white ${
                  stock.isPositive ? "bg-[#4D9A78]" : "bg-[#C8524B]"
                }`}
              >
                {stock.change}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
