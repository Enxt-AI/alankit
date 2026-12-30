import SpotlightCard from "@/components/prequel-spotlight-card";
import { STOCK_SPOTLIGHT_PROPS } from "@/components/stock-preview";
import { StockPreview } from "@/components/stock-preview";
import { StockLogo } from "@/components/stock-logo";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { FEATURED_STOCKS, type FeaturedStock } from "@/lib/featured-stocks";

const strongestStocks = FEATURED_STOCKS.filter((stock) => stock.isPositive);
const weakestStocks = FEATURED_STOCKS.filter((stock) => !stock.isPositive);

function StockListCard({ title, items }: { title: string; items: FeaturedStock[] }) {
  return (
    <div>
      <h3 className="text-base font-normal text-zinc-800 sm:text-xl">{title}</h3>
      <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-3 sm:gap-5">
        {items.map((stock) => (
          <StockPreview
            key={stock.id}
            id={stock.id}
            ticker={stock.ticker}
            name={stock.name}
            price={stock.price}
            change={stock.change}
            isPositive={stock.isPositive}
            logo={<StockLogo stock={stock} size="lg" />}
            triggerClassName="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <SpotlightCard
              {...STOCK_SPOTLIGHT_PROPS}
              borderGlow
              className="flex items-center justify-between gap-3 rounded-xl p-3.5 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none sm:gap-4 sm:p-4"
            >
              {/* Left: Logo + Company Name & Ticker */}
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                <StockLogo stock={stock} size="lg" />
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-normal text-zinc-900 leading-tight">
                    {stock.name}
                  </p>
                  <p className="mt-0.5 text-[10px] sm:text-xs text-zinc-500 uppercase leading-tight">
                    {stock.ticker}
                  </p>
                </div>
              </div>

              {/* Right: Price + Percentage Change Badge */}
              <div className="flex shrink-0 flex-col items-end">
                <span className="text-xs sm:text-sm font-normal text-zinc-900">
                  {stock.price}
                </span>
                <span
                  className={`mt-1 inline-flex items-center rounded px-1 sm:px-1.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-white ${
                    stock.isPositive ? "bg-[#4D9A78]" : "bg-[#C8524B]"
                  }`}
                >
                  {stock.change}
                </span>
              </div>
            </SpotlightCard>
          </StockPreview>
        ))}
      </div>
    </div>
  );
}

export function StrongestWeakestStocks() {
  return (
    <section className="w-full bg-white pb-14 pt-2 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
          <ScrollReveal variant="fade-left" delayMs={100}>
            <StockListCard title="Strongest stocks" items={strongestStocks} />
          </ScrollReveal>

          <ScrollReveal variant="fade-right" delayMs={220}>
            <StockListCard title="Weakest stocks" items={weakestStocks} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
