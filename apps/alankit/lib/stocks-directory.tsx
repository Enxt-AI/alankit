import type { ReactNode } from "react";
import { StockLogo } from "@/components/stock-logo";
import { FEATURED_STOCKS } from "@/lib/featured-stocks";

export type StockDirectoryItem = {
  id: string;
  ticker: string;
  name: string;
  price: string;
  numericPrice: number;
  change: string;
  isPositive: boolean;
  volume: string;
  relVolume: string;
  marketCap: string;
  dividendYield: string;
  sector: string;
  logo: ReactNode;
};

export const allStocks: StockDirectoryItem[] = FEATURED_STOCKS.map((stock) => ({
  id: stock.id,
  ticker: stock.ticker,
  name: stock.name,
  price: stock.price,
  numericPrice: stock.numericPrice,
  change: stock.change,
  isPositive: stock.isPositive,
  volume: stock.volume,
  relVolume: stock.relVolume,
  marketCap: stock.marketCap,
  dividendYield: stock.dividendYield,
  sector: stock.sector,
  logo: <StockLogo stock={stock} size="lg" />,
}));

export function getDirectoryStockById(rawId: string): StockDirectoryItem | undefined {
  const normalized = rawId.trim().toLowerCase();
  return allStocks.find(
    (s) => s.id === normalized || s.ticker.toLowerCase() === normalized
  );
}
