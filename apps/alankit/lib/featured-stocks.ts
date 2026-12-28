export type FeaturedStock = {
  id: string;
  ticker: string;
  name: string;
  shortName: string;
  price: string;
  numericPrice: number;
  change: string;
  changeAmount: string;
  isPositive: boolean;
  volume: string;
  relVolume: string;
  marketCap: string;
  dividendYield: string;
  sector: string;
  logoBg: string;
  logoLabel: string;
};

export const FEATURED_STOCKS: FeaturedStock[] = [
  {
    id: "cial",
    ticker: "CIAL",
    name: "COCHIN INTERNATIONAL AIRPORT LIMITED",
    shortName: "Cochin International Airport",
    price: "₹440",
    numericPrice: 440,
    change: "+1.25%",
    changeAmount: "+5.4",
    isPositive: true,
    volume: "310.2K",
    relVolume: "0.95",
    marketCap: "₹21,042 Cr",
    dividendYield: "2.88%",
    sector: "Infrastructure",
    logoBg: "#0369A1",
    logoLabel: "CIAL",
  },
  {
    id: "msei",
    ticker: "MSEI",
    name: "METROPOLITAN STOCK EXCHANGE OF INDIA LIMITED",
    shortName: "Metropolitan Stock Exchange",
    price: "₹6.85",
    numericPrice: 6.85,
    change: "+1.48%",
    changeAmount: "+0.10",
    isPositive: true,
    volume: "1.8M",
    relVolume: "1.24",
    marketCap: "₹753 Cr",
    dividendYield: "0.00%",
    sector: "Finance",
    logoBg: "#1E3A8A",
    logoLabel: "MSEI",
  },
  {
    id: "ncdex",
    ticker: "NCDEX",
    name: "NCDEX LIMITED",
    shortName: "NCDEX",
    price: "₹284",
    numericPrice: 284,
    change: "-1.39%",
    changeAmount: "-4.0",
    isPositive: false,
    volume: "520.4K",
    relVolume: "1.12",
    marketCap: "₹2,547 Cr",
    dividendYield: "0.00%",
    sector: "Finance",
    logoBg: "#0F766E",
    logoLabel: "NCDEX",
  },
  {
    id: "polymatech",
    ticker: "POLYMA",
    name: "POLYMATECH ELECTRONICS LIMITED",
    shortName: "Polymatech Electronics",
    price: "₹36.50",
    numericPrice: 36.5,
    change: "+1.39%",
    changeAmount: "+0.50",
    isPositive: true,
    volume: "740.0K",
    relVolume: "1.74",
    marketCap: "₹1,454 Cr",
    dividendYield: "0.00%",
    sector: "Semiconductors",
    logoBg: "#4338CA",
    logoLabel: "P",
  },
  {
    id: "zepto",
    ticker: "ZEPTO",
    name: "ZEPTO COMMERCE PRIVATE LIMITED",
    shortName: "Zepto Commerce",
    price: "₹26.50",
    numericPrice: 26.5,
    change: "-3.64%",
    changeAmount: "-1.00",
    isPositive: false,
    volume: "2.4M",
    relVolume: "1.36",
    marketCap: "₹2.65 Cr",
    dividendYield: "0.00%",
    sector: "Quick Commerce",
    logoBg: "#7C3AED",
    logoLabel: "Z",
  },
];

export function getFeaturedStock(rawId: string): FeaturedStock | undefined {
  const normalized = rawId.trim().toLowerCase();
  return FEATURED_STOCKS.find(
    (stock) =>
      stock.id === normalized ||
      stock.ticker.toLowerCase() === normalized ||
      stock.name.toLowerCase() === normalized
  );
}
