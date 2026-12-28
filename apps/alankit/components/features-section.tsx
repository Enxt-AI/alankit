import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StockLogo } from "@/components/stock-logo";
import { FEATURED_STOCKS } from "@/lib/featured-stocks";

const watchlistStocks = FEATURED_STOCKS.slice(0, 4).map((stock, index) => ({
  ...stock,
  featured: index === 1,
}));

const mainWatchlistStock = watchlistStocks[0];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="w-full bg-white py-10 sm:py-24 overflow-hidden scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-12 sm:space-y-32">
        {/* Top Feature Row: Watchlist UI + "Easily track unlisted stocks on UnlistedScripts" */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Purple Gradient Card with Watchlist UI */}
          <ScrollReveal variant="fade-left" delayMs={80} className="mx-auto w-full max-w-[360px] sm:max-w-[440px]">
            <div className="relative flex items-center justify-center rounded-3xl sm:rounded-4xl bg-linear-to-br from-[#2E1A68] via-[#1D1046] to-[#11092B] p-4 sm:p-10 shadow-xl">
              {/* Subtle radial glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl sm:rounded-4xl bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.28),transparent_65%)]"
                aria-hidden="true"
              />

              {/* Inner White Watchlist Card */}
              <div className="relative w-full max-w-[280px] sm:max-w-[310px] rounded-2xl bg-white/95 py-4 sm:py-5 shadow-lg">
                {/* Watchlist Header */}
                <div className="flex items-center justify-between px-4 sm:px-5 pb-2.5 sm:pb-3">
                  <span className="text-xs sm:text-sm font-semibold text-zinc-900">
                    My watchlist
                  </span>
                  <Plus className="size-3.5 sm:size-4 text-zinc-400" />
                </div>

                {/* Watchlist Rows */}
                {watchlistStocks.map((stock) =>
                  stock.featured ? (
                    <div
                      key={stock.ticker}
                      className="relative z-10 -mx-5 my-1.5 flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.15)] ring-1 ring-black/5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <StockLogo stock={stock} size="lg" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-zinc-900 leading-tight">
                            {stock.ticker}
                          </p>
                          <p className="truncate text-xs text-zinc-400">
                            {stock.shortName}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 pl-3 text-right">
                        <p className="text-sm font-bold text-zinc-900">
                          {stock.price}
                        </p>
                        <span
                          className={`mt-1 inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-white ${
                            stock.isPositive ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        >
                          {stock.change}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={stock.ticker}
                      className="flex items-center justify-between px-5 py-2.5 opacity-80"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <StockLogo stock={stock} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-zinc-900 leading-tight">
                            {stock.ticker}
                          </p>
                          <p className="truncate text-[10px] uppercase tracking-tight text-zinc-400">
                            {stock.shortName}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 pl-2 text-right">
                        <p className="text-xs font-semibold text-zinc-900">
                          {stock.price}
                        </p>
                        <span
                          className={`mt-1 inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-semibold text-white ${
                            stock.isPositive ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        >
                          {stock.change}
                        </span>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Text Content */}
          <ScrollReveal variant="fade-right" delayMs={200} className="max-w-md">
            <h2 className="text-2xl font-medium tracking-tight text-zinc-900 sm:text-4xl sm:leading-[1.2]">
              Easily track
              <br />
              unlisted stocks
              <br />
              on{" "}
              <span className="bg-linear-to-r from-[#6366F1] to-[#60A5FA] bg-clip-text text-transparent">
                UnlistedScripts
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 text-xs leading-relaxed text-zinc-500 sm:text-sm">
              Follow price movements of India&apos;s top unlisted companies,
              <br className="hidden sm:inline" /> with real-time updates and
              easy-to-read insights
            </p>

            <ul className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
              <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-600">
                <span className="flex size-4 sm:size-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
                  <Check className="size-3 stroke-[2.5]" />
                </span>
                <span>Track unlisted share prices and trends in real time</span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-600">
                <span className="flex size-4 sm:size-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
                  <Check className="size-3 stroke-[2.5]" />
                </span>
                <span>Build a watchlist and get regular updates on your holdings</span>
              </li>
            </ul>

            <div className="mt-6 sm:mt-8">
              <Button className="h-9 sm:h-11 rounded-full bg-zinc-950 px-6 sm:px-7 text-xs sm:text-sm font-medium text-white hover:bg-zinc-800 cursor-pointer">
                Learn more
              </Button>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Feature Row: "A curated range of India's top unlisted companies" + Stacked Unlisted Stock Cards */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text Content */}
          <ScrollReveal variant="fade-left" delayMs={80} className="max-w-md">
            <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-zinc-700">
              UNLISTED SHARES, SIMPLIFIED
            </span>

            <h2 className="mt-4 sm:mt-5 text-2xl font-medium tracking-tight text-zinc-900 sm:text-4xl sm:leading-[1.2]">
              A curated range of
              <br />
              India&apos;s top unlisted
              <br />
              companies
            </h2>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 size-4 shrink-0 text-zinc-900"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <p className="text-xs leading-relaxed text-zinc-500">
                  Discover pre-IPO and unlisted shares from India&apos;s leading
                  and fast-growing companies
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 size-4 shrink-0 text-zinc-900"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <p className="text-xs leading-relaxed text-zinc-500">
                  Buy and track your unlisted portfolio with Alankit&apos;s
                  decades of trust and expertise
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Purple Gradient Card with Stacked Unlisted Stock Cards */}
          <ScrollReveal variant="fade-right" delayMs={200} className="mx-auto w-full max-w-[360px] sm:max-w-[440px]">
            <div className="relative flex min-h-[320px] sm:min-h-[380px] items-center justify-center rounded-3xl sm:rounded-4xl bg-linear-to-br from-[#2E1A68] via-[#1D1046] to-[#11092B] p-4 sm:p-10 shadow-xl overflow-hidden">
              {/* Subtle radial glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-4xl bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.28),transparent_65%)]"
                aria-hidden="true"
              />

              <div className="relative w-full max-w-[310px] pb-[124px]">
                {/* Peeking Target Stock Cards */}
                {watchlistStocks.slice(1).map((stock, index) => {
                  const peekStyles = [
                    "bottom-[88px] left-3 right-2 z-30 -rotate-[4deg] bg-white/95 shadow-lg ring-1 ring-black/5",
                    "bottom-[44px] left-5 right-3 z-20 rotate-[2deg] bg-white/90 shadow-md",
                    "bottom-[4px] left-7 right-4 z-10 rotate-[5deg] bg-white/85 shadow-md",
                  ][index];

                  return (
                    <div
                      key={stock.ticker}
                      className={`absolute flex items-center justify-between rounded-2xl px-5 py-3.5 ${peekStyles}`}
                    >
                      <span className="text-xs font-semibold text-zinc-900">
                        {stock.ticker}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-zinc-900">
                          {stock.price}
                        </span>
                        <span
                          className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold text-white ${
                            stock.isPositive ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        >
                          {stock.change}
                        </span>
                      </span>
                    </div>
                  );
                })}

                {/* Top Main Card */}
                <div className="relative z-40 rounded-2xl bg-white p-6 shadow-[0_14px_34px_rgba(0,0,0,0.2)]">
                  {/* Top Row: Mark + Ticker/Name + Sparkline */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <StockLogo stock={mainWatchlistStock} size="lg" />
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-tight text-zinc-900">
                          {mainWatchlistStock.ticker}
                        </p>
                        <p className="truncate text-[10px] uppercase text-zinc-400">
                          {mainWatchlistStock.shortName}
                        </p>
                      </div>
                    </div>

                    {/* Mini Green Sparkline Chart */}
                    <svg
                      width="68"
                      height="32"
                      viewBox="0 0 68 32"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <defs>
                        <linearGradient
                          id="stock-spark"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 26L10 22L17 24L24 15L31 18L38 11L45 14L52 6L60 9L66 3V30H2V26Z"
                        fill="url(#stock-spark)"
                      />
                      <path
                        d="M2 26L10 22L17 24L24 15L31 18L38 11L45 14L52 6L60 9L66 3"
                        stroke="#10B981"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Metrics */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-zinc-400">Price</span>
                      <span className="font-semibold text-zinc-900">
                        {mainWatchlistStock.price}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-zinc-400">Total Return</span>
                      <span
                        className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-white ${
                          mainWatchlistStock.isPositive
                            ? "bg-emerald-500"
                            : "bg-rose-500"
                        }`}
                      >
                        {mainWatchlistStock.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

