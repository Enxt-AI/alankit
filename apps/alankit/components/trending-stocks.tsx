import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StockPreviewCard } from "@/components/stock-preview-card";
import { StockLogo } from "@/components/stock-logo";
import { FEATURED_STOCKS } from "@/lib/featured-stocks";

export function TrendingStocks() {
  return (
    <section className="w-full bg-white pt-14 pb-8 sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Main Section Title */}
        <ScrollReveal variant="fade-up">
          <h2 className="text-3xl font-normal tracking-tight text-zinc-900 sm:text-[38px]">
            Unlisted Stocks in India
          </h2>
        </ScrollReveal>

        {/* Subsection Title */}
        <div className="mt-10 sm:mt-12">
          <ScrollReveal variant="fade-up" delayMs={100}>
            <h3 className="text-lg font-normal text-zinc-800 sm:text-xl">
              Trending stocks
            </h3>
          </ScrollReveal>

          {/* Stock Cards Grid - 2 cols on mobile, 5 across on desktop */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
            {FEATURED_STOCKS.map((stock, idx) => (
              <ScrollReveal
                key={stock.ticker}
                variant="fade-up"
                delayMs={150 + idx * 100}
              >
                <StockPreviewCard
                  id={stock.id}
                  ticker={stock.ticker}
                  name={stock.name}
                  price={stock.price}
                  change={stock.change}
                  isPositive={stock.isPositive}
                  logo={<StockLogo stock={stock} size="lg" />}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
