import type { ReactNode } from "react";
import SpotlightCard from "@/components/prequel-spotlight-card";
import {
  STOCK_SPOTLIGHT_PROPS,
  StockPreview,
} from "@/components/stock-preview";

type StockPreviewCardProps = {
  id: string;
  ticker: string;
  name: string;
  price: string;
  change: string;
  isPositive?: boolean;
  logo: ReactNode;
};

export function StockPreviewCard({
  id,
  ticker,
  name,
  price,
  change,
  isPositive = true,
  logo,
}: StockPreviewCardProps) {
  return (
    <StockPreview
      id={id}
      ticker={ticker}
      name={name}
      price={price}
      change={change}
      logo={logo}
      triggerClassName="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      <SpotlightCard
        {...STOCK_SPOTLIGHT_PROPS}
        borderGlow
        className="flex h-full flex-col justify-between rounded-xl p-3.5 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none sm:p-5"
      >
        {/* Top: Logo + Ticker & Company Name */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {logo}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium leading-tight text-zinc-900 sm:text-sm">
              {ticker}
            </p>
            <p className="mt-1 truncate text-[10px] uppercase leading-tight tracking-wide text-zinc-500 sm:text-xs">
              {name}
            </p>
          </div>
        </div>

        {/* Bottom: Price + Change Badge */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:mt-7 sm:gap-2">
          <span className="text-xs font-medium text-zinc-900 sm:text-sm">
            {price}
          </span>
          <span
            className={`inline-flex items-center rounded px-1 py-0.5 text-[10px] font-medium text-white sm:px-1.5 sm:text-xs ${
              isPositive ? "bg-[#4D9A78]" : "bg-[#C8524B]"
            }`}
          >
            {change}
          </span>
        </div>
      </SpotlightCard>
    </StockPreview>
  );
}
