import type { ReactNode } from "react";
import Link from "next/link";
import SpotlightCard from "@/components/SpotlightCard";
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/components/ui/preview-card";
import { findStockById } from "@/lib/stocks-data";
import { getDirectoryStockById } from "@/lib/stocks-directory";

export const STOCK_SPOTLIGHT_PROPS = {
  theme: "light",
  spotlightColor: "#2563EB",
  intensity: 0.12,
  spotlightSize: 240,
  softness: 0.7,
  shape: "circle",
  borderGlow: 0.6,
  proximity: 80,
  smoothing: 0.3,
  grain: 0,
  ambient: false,
  flare: true,
} as const;

const SPARKLINE_WIDTH = 240;
const SPARKLINE_HEIGHT = 48;
const SPARKLINE_PADDING = 3;

function buildSparklinePath(series: number[]): string {
  if (series.length < 2) return "";

  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = Math.max(max - min, 1);
  const plotWidth = SPARKLINE_WIDTH - SPARKLINE_PADDING * 2;
  const plotHeight = SPARKLINE_HEIGHT - SPARKLINE_PADDING * 2;

  return series
    .map((value, index) => {
      const x =
        SPARKLINE_PADDING + (index / (series.length - 1)) * plotWidth;
      const y =
        SPARKLINE_PADDING +
        (1 - (value - min) / span) * plotHeight;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

type StockSnapshotProps = {
  id: string;
  ticker: string;
  name: string;
  price: string;
  change: string;
  isPositive?: boolean;
  logo: ReactNode;
};

function StockPreviewSnapshot({
  id,
  ticker,
  name,
  price,
  change,
  isPositive,
  logo,
}: StockSnapshotProps) {
  const catalogDetail = findStockById(id);
  const directoryDetail = catalogDetail ? undefined : getDirectoryStockById(id);
  const positive =
    isPositive ?? catalogDetail?.isPositive ?? directoryDetail?.isPositive ?? true;

  const sparklinePath = catalogDetail
    ? buildSparklinePath(catalogDetail.series1M)
    : "";
  const sparklineColor = catalogDetail?.isPositive ? "#4D9A78" : "#C8524B";
  const sparklineFillId = `sparkline-fill-${id}`;
  const sparklineAreaPath = sparklinePath
    ? `${sparklinePath} L ${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT} L 0 ${SPARKLINE_HEIGHT} Z`
    : "";

  return (
    <>
      <div className="flex items-start gap-3">
        {logo}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-tight text-zinc-900">
            {ticker}
          </p>
          <p className="mt-1 truncate text-[11px] uppercase leading-tight tracking-wide text-zinc-500">
            {name}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-base font-medium text-zinc-900">{price}</span>
        <span
          className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium text-white ${
            positive ? "bg-[#4D9A78]" : "bg-[#C8524B]"
          }`}
        >
          {change}
        </span>
      </div>

      {catalogDetail && (
        <>
          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wide text-zinc-400">
                1M trend
              </span>
              <span
                className={`text-[11px] font-medium ${
                  catalogDetail.isPositive ? "text-[#3F7E63]" : "text-[#B0453F]"
                }`}
              >
                {catalogDetail.changePercent}
              </span>
            </div>
            <svg
              viewBox={`0 0 ${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT}`}
              preserveAspectRatio="none"
              className="h-12 w-full overflow-visible"
              role="img"
              aria-label={`${ticker} 1 month price trend`}
            >
              <defs>
                <linearGradient
                  id={sparklineFillId}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={sparklineColor}
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="100%"
                    stopColor={sparklineColor}
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              {sparklineAreaPath && (
                <path d={sparklineAreaPath} fill={`url(#${sparklineFillId})`} />
              )}
              {sparklinePath && (
                <path
                  d={sparklinePath}
                  fill="none"
                  stroke={sparklineColor}
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-zinc-100 pt-3">
            <div>
              <p className="text-[10px] uppercase tracking-wide text-zinc-400">
                Market cap
              </p>
              <p className="mt-0.5 text-xs font-medium text-zinc-900">
                {catalogDetail.stats.marketCap}
                {catalogDetail.stats.marketCapCurrency && (
                  <span className="ml-1 text-[10px] font-normal text-zinc-500">
                    {catalogDetail.stats.marketCapCurrency}
                  </span>
                )}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-zinc-400">
                P/E ratio
              </p>
              <p className="mt-0.5 text-xs font-medium text-zinc-900">
                {catalogDetail.stats.peRatio}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-zinc-400">
                Technical
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{
                    backgroundColor: catalogDetail.technicalRating.color,
                  }}
                />
                {catalogDetail.technicalRating.label}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-zinc-400">
                Analyst
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: catalogDetail.analystRating.color }}
                />
                {catalogDetail.analystRating.label}
              </p>
            </div>
          </div>
        </>
      )}

      {directoryDetail && (
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-zinc-100 pt-3">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-400">
              Market cap
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-900">
              {directoryDetail.marketCap}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-400">
              Sector
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-900">
              {directoryDetail.sector}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-400">
              Volume
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-900">
              {directoryDetail.volume}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-400">
              Div. yield
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-900">
              {directoryDetail.dividendYield}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

type StockPreviewProps = StockSnapshotProps & {
  triggerClassName?: string;
  children?: ReactNode;
};

export function StockPreview({
  id,
  ticker,
  name,
  price,
  change,
  isPositive,
  logo,
  triggerClassName,
  children,
}: StockPreviewProps) {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        delay={400}
        closeDelay={200}
        render={<Link href={`/stocks/${id}`} />}
        className={triggerClassName}
      >
        {children}
      </PreviewCardTrigger>

      <PreviewCardPopup
        side="bottom"
        align="center"
        sideOffset={8}
        className="w-72 rounded-xl border-0 bg-transparent p-0 text-zinc-900 shadow-none"
      >
        <SpotlightCard
          {...STOCK_SPOTLIGHT_PROPS}
          className="w-full rounded-xl p-4 text-zinc-900"
        >
          <StockPreviewSnapshot
            id={id}
            ticker={ticker}
            name={name}
            price={price}
            change={change}
            isPositive={isPositive}
            logo={logo}
          />
        </SpotlightCard>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
