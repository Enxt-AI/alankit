import type { ReactNode } from "react";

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

export const allStocks: StockDirectoryItem[] = [
  {
    id: "tatacap",
    ticker: "TATACAP",
    name: "TATA CAPITAL LIMITED",
    price: "₹950",
    numericPrice: 950,
    change: "+2.15%",
    isPositive: true,
    volume: "1.42M",
    relVolume: "1.18",
    marketCap: "₹3.38L Cr",
    dividendYield: "0.42%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#005BAA]">
        <span className="text-[10px] font-extrabold tracking-tight text-white">
          TATA
        </span>
      </div>
    ),
  },
  {
    id: "nse",
    ticker: "NSE",
    name: "NATIONAL STOCK EXCHANGE INDIA",
    price: "₹6250",
    numericPrice: 6250,
    change: "+1.85%",
    isPositive: true,
    volume: "840.5K",
    relVolume: "1.34",
    marketCap: "₹3.09L Cr",
    dividendYield: "1.28%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-100/80">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12 3L19 7.5V16.5L12 21L5 16.5V7.5L12 3Z" fill="#EA580C" />
          <path d="M12 3L19 7.5L12 12L5 7.5L12 3Z" fill="#FBBF24" />
          <path d="M12 12L19 7.5V16.5L12 21V12Z" fill="#1E3A8A" />
        </svg>
      </div>
    ),
  },
  {
    id: "hdbfin",
    ticker: "HDBFIN",
    name: "HDB FINANCIAL SERVICES LTD",
    price: "₹1180",
    numericPrice: 1180,
    change: "+3.42%",
    isPositive: true,
    volume: "920.0K",
    relVolume: "1.12",
    marketCap: "₹93,450 Cr",
    dividendYield: "0.25%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#004C8F]">
        <span className="text-[10px] font-extrabold tracking-tight text-white">
          HDB
        </span>
      </div>
    ),
  },
  {
    id: "swiggy",
    ticker: "SWIGGY",
    name: "SWIGGY LIMITED",
    price: "₹460",
    numericPrice: 460,
    change: "+1.92%",
    isPositive: true,
    volume: "14.8M",
    relVolume: "1.35",
    marketCap: "₹1.03L Cr",
    dividendYield: "0.00%",
    sector: "Technology Services",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FC8019]">
        <span className="text-xs font-black text-white">S</span>
      </div>
    ),
  },
  {
    id: "reliance",
    ticker: "RELIANCE",
    name: "RELIANCE RETAIL VENTURES LTD",
    price: "₹2890",
    numericPrice: 2890,
    change: "+1.14%",
    isPositive: true,
    volume: "9.4M",
    relVolume: "0.94",
    marketCap: "₹19.55L Cr",
    dividendYield: "0.34%",
    sector: "Retail & Energy",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0F3D3E]">
        <span className="text-[10px] font-extrabold tracking-tight text-[#FBBF24]">
          RIL
        </span>
      </div>
    ),
  },
  {
    id: "hdfcbank",
    ticker: "HDFCBANK",
    name: "HDFC BANK LIMITED",
    price: "₹1745",
    numericPrice: 1745,
    change: "+0.82%",
    isPositive: true,
    volume: "18.2M",
    relVolume: "1.04",
    marketCap: "₹13.28L Cr",
    dividendYield: "1.12%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#004C8F]">
        <div className="flex h-5 w-5 items-center justify-center rounded-[3px] border-[1.5px] border-[#ED232A] text-[8px] font-extrabold text-white">
          H
        </div>
      </div>
    ),
  },
  {
    id: "tcs",
    ticker: "TCS",
    name: "TATA CONSULTANCY SERVICES LTD",
    price: "₹4120",
    numericPrice: 4120,
    change: "-0.45%",
    isPositive: false,
    volume: "3.1M",
    relVolume: "0.86",
    marketCap: "₹14.91L Cr",
    dividendYield: "1.34%",
    sector: "Technology Services",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#5850EC]/10">
        <span className="text-[10px] font-extrabold tracking-tight text-[#5850EC]">
          TCS
        </span>
      </div>
    ),
  },
  {
    id: "infy",
    ticker: "INFY",
    name: "INFOSYS LIMITED",
    price: "₹1890",
    numericPrice: 1890,
    change: "+1.48%",
    isPositive: true,
    volume: "7.8M",
    relVolume: "1.09",
    marketCap: "₹7.84L Cr",
    dividendYield: "2.05%",
    sector: "Technology Services",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#007CC3]">
        <span className="text-[10px] font-bold tracking-tight text-white">
          Infy
        </span>
      </div>
    ),
  },
  {
    id: "icicibank",
    ticker: "ICICIBANK",
    name: "ICICI BANK LIMITED",
    price: "₹1285",
    numericPrice: 1285,
    change: "+0.95%",
    isPositive: true,
    volume: "15.4M",
    relVolume: "0.98",
    marketCap: "₹9.05L Cr",
    dividendYield: "0.78%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F37021]">
        <span className="text-[9px] font-extrabold tracking-tight text-white">
          ICICI
        </span>
      </div>
    ),
  },
  {
    id: "bhartiartl",
    ticker: "BHARTIARTL",
    name: "BHARTI AIRTEL LIMITED",
    price: "₹1640",
    numericPrice: 1640,
    change: "+1.62%",
    isPositive: true,
    volume: "6.4M",
    relVolume: "1.02",
    marketCap: "₹9.34L Cr",
    dividendYield: "0.49%",
    sector: "Communications",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E40000]">
        <span className="text-[10px] font-extrabold text-white">airtel</span>
      </div>
    ),
  },
  {
    id: "sbin",
    ticker: "SBIN",
    name: "STATE BANK OF INDIA",
    price: "₹845",
    numericPrice: 845,
    change: "-0.64%",
    isPositive: false,
    volume: "19.5M",
    relVolume: "0.91",
    marketCap: "₹7.54L Cr",
    dividendYield: "1.62%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#280071]">
        <span className="text-[10px] font-extrabold text-[#00B5EF]">SBI</span>
      </div>
    ),
  },
  {
    id: "boat",
    ticker: "BOAT",
    name: "IMAGINE MARKETING LTD (BOAT)",
    price: "₹1450",
    numericPrice: 1450,
    change: "+2.84%",
    isPositive: true,
    volume: "410.0K",
    relVolume: "1.22",
    marketCap: "₹13,920 Cr",
    dividendYield: "0.00%",
    sector: "Consumer Durables",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E11D48]">
        <span className="text-[10px] font-black tracking-tight text-white">
          boAt
        </span>
      </div>
    ),
  },
  {
    id: "oyo",
    ticker: "OYO",
    name: "ORAVEL STAYS LIMITED (OYO)",
    price: "₹58",
    numericPrice: 58,
    change: "-1.69%",
    isPositive: false,
    volume: "3.4M",
    relVolume: "0.89",
    marketCap: "₹38,400 Cr",
    dividendYield: "0.00%",
    sector: "Consumer Services",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EE2E24]">
        <span className="text-[10px] font-black tracking-tight text-white">
          OYO
        </span>
      </div>
    ),
  },
  {
    id: "csk",
    ticker: "CSK",
    name: "CHENNAI SUPER KINGS CRICKET LTD",
    price: "₹215",
    numericPrice: 215,
    change: "+4.88%",
    isPositive: true,
    volume: "680.2K",
    relVolume: "1.45",
    marketCap: "₹6,625 Cr",
    dividendYield: "0.46%",
    sector: "Sports & Media",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FACC15]">
        <span className="text-[10px] font-black tracking-tight text-[#1E3A8A]">
          CSK
        </span>
      </div>
    ),
  },
  {
    id: "nsdl",
    ticker: "NSDL",
    name: "NATIONAL SECURITIES DEPOSITORY",
    price: "₹1280",
    numericPrice: 1280,
    change: "+1.59%",
    isPositive: true,
    volume: "520.4K",
    relVolume: "1.14",
    marketCap: "₹25,600 Cr",
    dividendYield: "0.78%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1E2A4A]">
        <span className="text-[9px] font-extrabold text-white">NSDL</span>
      </div>
    ),
  },
  {
    id: "vikramsolar",
    ticker: "VIKRAM",
    name: "VIKRAM SOLAR LIMITED",
    price: "₹395",
    numericPrice: 395,
    change: "+6.76%",
    isPositive: true,
    volume: "390.0K",
    relVolume: "1.52",
    marketCap: "₹11,240 Cr",
    dividendYield: "0.00%",
    sector: "Renewable Energy",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-50">
        <span className="text-xs font-bold text-amber-600">V</span>
      </div>
    ),
  },
  {
    id: "waaree",
    ticker: "WAAREE",
    name: "WAAREE ENERGIES LIMITED",
    price: "₹2640",
    numericPrice: 2640,
    change: "+8.20%",
    isPositive: true,
    volume: "2.1M",
    relVolume: "1.68",
    marketCap: "₹69,800 Cr",
    dividendYield: "0.15%",
    sector: "Renewable Energy",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-50">
        <span className="text-xs font-bold text-emerald-700">W</span>
      </div>
    ),
  },
  {
    id: "sbifunds",
    ticker: "SBIFUND",
    name: "SBI FUNDS MANAGEMENT LIMITED",
    price: "₹2150",
    numericPrice: 2150,
    change: "+0.94%",
    isPositive: true,
    volume: "210.5K",
    relVolume: "0.84",
    marketCap: "₹1.08L Cr",
    dividendYield: "1.15%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">S</span>
      </div>
    ),
  },
  {
    id: "herofin",
    ticker: "HEROFIN",
    name: "HERO FINCORP LIMITED",
    price: "₹1680",
    numericPrice: 1680,
    change: "-0.59%",
    isPositive: false,
    volume: "185.0K",
    relVolume: "0.72",
    marketCap: "₹21,380 Cr",
    dividendYield: "0.60%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">H</span>
      </div>
    ),
  },
  {
    id: "cial",
    ticker: "CIAL",
    name: "COCHIN INTERNATIONAL AIRPORT",
    price: "₹485",
    numericPrice: 485,
    change: "+1.25%",
    isPositive: true,
    volume: "310.2K",
    relVolume: "0.95",
    marketCap: "₹18,550 Cr",
    dividendYield: "2.88%",
    sector: "Infrastructure",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-100">
        <span className="text-[10px] font-extrabold tracking-tighter text-[#0284C7]">
          CIAL
        </span>
      </div>
    ),
  },
  {
    id: "polymatech",
    ticker: "POLYMA",
    name: "POLYMATECH ELECTRONICS LTD",
    price: "₹920",
    numericPrice: 920,
    change: "+11.40%",
    isPositive: true,
    volume: "740.0K",
    relVolume: "1.74",
    marketCap: "₹7,450 Cr",
    dividendYield: "0.12%",
    sector: "Semiconductors",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">P</span>
      </div>
    ),
  },
  {
    id: "bira91",
    ticker: "BIRA91",
    name: "B9 BEVERAGES LIMITED (BIRA 91)",
    price: "₹540",
    numericPrice: 540,
    change: "-3.57%",
    isPositive: false,
    volume: "145.8K",
    relVolume: "0.64",
    marketCap: "₹4,320 Cr",
    dividendYield: "0.00%",
    sector: "Consumer Goods",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">B</span>
      </div>
    ),
  },
  {
    id: "carehealth",
    ticker: "CAREHLTH",
    name: "CARE HEALTH INSURANCE LIMITED",
    price: "₹340",
    numericPrice: 340,
    change: "+2.10%",
    isPositive: true,
    volume: "290.0K",
    relVolume: "0.92",
    marketCap: "₹31,600 Cr",
    dividendYield: "0.00%",
    sector: "Insurance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">C</span>
      </div>
    ),
  },
  {
    id: "hexaware",
    ticker: "HEXAWARE",
    name: "HEXAWARE TECHNOLOGIES LIMITED",
    price: "₹780",
    numericPrice: 780,
    change: "+1.69%",
    isPositive: true,
    volume: "620.0K",
    relVolume: "1.08",
    marketCap: "₹47,200 Cr",
    dividendYield: "1.10%",
    sector: "Technology Services",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">H</span>
      </div>
    ),
  },
  {
    id: "pharmeasy",
    ticker: "PHARMEASY",
    name: "API HOLDINGS LTD (PHARMEASY)",
    price: "₹12",
    numericPrice: 12,
    change: "-8.40%",
    isPositive: false,
    volume: "4.8M",
    relVolume: "1.32",
    marketCap: "₹7,200 Cr",
    dividendYield: "0.00%",
    sector: "Healthcare Tech",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">P</span>
      </div>
    ),
  },
  {
    id: "motilalhf",
    ticker: "MOHFL",
    name: "MOTILAL OSWAL HOME FINANCE LTD",
    price: "₹145",
    numericPrice: 145,
    change: "+0.69%",
    isPositive: true,
    volume: "510.0K",
    relVolume: "0.78",
    marketCap: "₹8,740 Cr",
    dividendYield: "0.35%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-medium text-[#5850EC]">M</span>
      </div>
    ),
  },
  {
    id: "bajfinance",
    ticker: "BAJFINANCE",
    name: "BAJAJ FINANCE LIMITED",
    price: "₹7120",
    numericPrice: 7120,
    change: "-0.88%",
    isPositive: false,
    volume: "1.9M",
    relVolume: "0.85",
    marketCap: "₹4.41L Cr",
    dividendYield: "0.51%",
    sector: "Finance",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0066B2]">
        <span className="text-[10px] font-extrabold text-white">BAJAJ</span>
      </div>
    ),
  },
  {
    id: "lt",
    ticker: "LT",
    name: "LARSEN & TOUBRO LIMITED",
    price: "₹3580",
    numericPrice: 3580,
    change: "+1.32%",
    isPositive: true,
    volume: "2.4M",
    relVolume: "0.96",
    marketCap: "₹4.92L Cr",
    dividendYield: "0.78%",
    sector: "Engineering & Infra",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-bold text-[#5850EC]">L&amp;T</span>
      </div>
    ),
  },
  {
    id: "itc",
    ticker: "ITC",
    name: "ITC LIMITED",
    price: "₹495",
    numericPrice: 495,
    change: "+0.51%",
    isPositive: true,
    volume: "11.6M",
    relVolume: "0.89",
    marketCap: "₹6.19L Cr",
    dividendYield: "2.78%",
    sector: "FMCG & Hotels",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5FA]">
        <span className="text-xs font-bold text-[#5850EC]">ITC</span>
      </div>
    ),
  },
  {
    id: "paytm",
    ticker: "PAYTM",
    name: "ONE 97 COMMUNICATIONS (PAYTM)",
    price: "₹740",
    numericPrice: 740,
    change: "-2.12%",
    isPositive: false,
    volume: "8.3M",
    relVolume: "1.15",
    marketCap: "₹47,100 Cr",
    dividendYield: "0.00%",
    sector: "Fintech",
    logo: (
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#00BAF2]/15">
        <span className="text-[9px] font-extrabold text-[#002E6E]">Paytm</span>
      </div>
    ),
  },
];

export function getDirectoryStockById(rawId: string): StockDirectoryItem | undefined {
  const normalized = rawId.trim().toLowerCase();
  return allStocks.find(
    (s) => s.id === normalized || s.ticker.toLowerCase() === normalized
  );
}
