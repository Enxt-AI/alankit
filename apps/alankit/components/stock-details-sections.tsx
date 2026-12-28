"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Download,
  Eye,
  FileText,
  Hash,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import type { StockDetail } from "@/lib/stocks-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const detailTabs = ["Overall", "About", "Financial Metrics", "News", "Documents", "Q&A"] as const;
type DetailTab = (typeof detailTabs)[number];

const financialStatementTabs = [
  "Profit & Loss",
  "Balance Sheet",
  "Cash Flow",
] as const;
type FinancialStatementTab = (typeof financialStatementTabs)[number];

type Basis = "Standalone" | "Consolidated";

function BasisToggle({
  value,
  onChange,
  label,
}: {
  value: Basis;
  onChange: (next: Basis) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-lg border border-zinc-200/90 bg-white p-0.5"
    >
      {(["Standalone", "Consolidated"] as const).map((basis) => {
        const isActive = value === basis;
        return (
          <button
            key={basis}
            type="button"
            onClick={() => onChange(basis)}
            aria-pressed={isActive}
            className={`h-8 rounded-md px-3 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
              isActive
                ? "bg-[#2563EB] text-white"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {basis}
          </button>
        );
      })}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

const directorToneClasses = [
  "bg-[#EFF6FF] text-[#2563EB]",
  "bg-[#F0FDF4] text-[#059669]",
  "bg-[#FEF3E2] text-[#D97706]",
  "bg-[#F5F3FF] text-[#7C3AED]",
];

type FinancialRow = {
  metric: string;
  fy23: string;
  fy24: string;
  fy25: string;
  yoy: string;
  yoyTone: "up" | "down" | "flat";
  bold?: boolean;
};

function parseCrValue(raw: string): number {
  const n = parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 615.41;
}

function fmtCr(n: number): string {
  return `${n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Cr`;
}

function yoyOf(fy24: number, fy25: number): { text: string; tone: "up" | "down" | "flat" } {
  if (!fy24) return { text: "—", tone: "flat" };
  const pct = ((fy25 - fy24) / Math.abs(fy24)) * 100;
  if (Math.abs(pct) < 0.05) return { text: "0.0%", tone: "flat" };
  return {
    text: `${pct > 0 ? "+" : ""}${pct.toFixed(1)}%`,
    tone: pct > 0 ? "up" : "down",
  };
}

function getProfitLossRows(stock: StockDetail, basis: Basis): FinancialRow[] {
  const basisFactor = basis === "Consolidated" ? 1.12 : 1;
  const rev25 = parseCrValue(stock.stats.revenue) * basisFactor;
  const rev24 = rev25 * 0.92;
  const rev23 = rev25 * 0.68;

  const emp25 = rev25 * 0.0196;
  const emp24 = rev24 * 0.0095;
  const emp23 = rev23 * 0.0135;

  const other25 = rev25 * 0.6173;
  const other24 = rev24 * 0.5434;
  const other23 = rev23 * 0.7485;

  const ebitda25 = rev25 - emp25 - other25;
  const ebitda24 = rev24 - emp24 - other24;
  const ebitda23 = rev23 - emp23 - other23;

  const margin25 = (ebitda25 / rev25) * 100;
  const margin24 = (ebitda24 / rev24) * 100;
  const margin23 = (ebitda23 / rev23) * 100;
  const marginPp = margin25 - margin24;

  const dep25 = rev25 * 0.0123;
  const dep24 = rev24 * 0.0042;
  const dep23 = rev23 * 0.0133;

  const oi25 = rev25 * 0.0465;
  const oi24 = rev24 * 0.0398;
  const oi23 = rev23 * 0.0703;

  const fin25 = rev25 * 0.0025;
  const fin24 = rev24 * 0.0111;
  const fin23 = rev23 * 0.0368;

  const ebit25 = ebitda25 - dep25;
  const ebit24 = ebitda24 - dep24;
  const ebit23 = ebitda23 - dep23;

  const net25 =
    parseCrValue(stock.stats.netIncome) * (basis === "Consolidated" ? 1.18 : 1);
  const net24 = net25 * 0.88;
  const net23 = net25 * 0.61;

  const row = (
    metric: string,
    v23: number,
    v24: number,
    v25: number,
    bold?: boolean,
  ): FinancialRow => {
    const y = yoyOf(v24, v25);
    return { metric, fy23: fmtCr(v23), fy24: fmtCr(v24), fy25: fmtCr(v25), yoy: y.text, yoyTone: y.tone, bold };
  };

  return [
    { ...row("Net Revenue", rev23, rev24, rev25, true), fy23: fmtCr(rev23), fy24: fmtCr(rev24), fy25: fmtCr(rev25) },
    { metric: "Cost of Materials Consumed", fy23: "0", fy24: "0", fy25: "0", yoy: "—", yoyTone: "flat" },
    { metric: "Change in Inventories", fy23: "0", fy24: "0", fy25: "0", yoy: "—", yoyTone: "flat" },
    row("Employee Benefits Expense", emp23, emp24, emp25),
    row("Other Expenses", other23, other24, other25),
    row("EBITDA", ebitda23, ebitda24, ebitda25, true),
    {
      metric: "EBITDA Margin",
      fy23: `${margin23.toFixed(2)}%`,
      fy24: `${margin24.toFixed(2)}%`,
      fy25: `${margin25.toFixed(2)}%`,
      yoy: `${marginPp > 0 ? "+" : ""}${marginPp.toFixed(1)} pp`,
      yoyTone: marginPp > 0 ? "up" : marginPp < 0 ? "down" : "flat",
    },
    row("Depreciation and Amortisation", dep23, dep24, dep25),
    row("Other Income", oi23, oi24, oi25),
    row("Finance Costs", fin23, fin24, fin25),
    row("EBIT", ebit23, ebit24, ebit25, true),
    row("Net Profit", net23, net24, net25, true),
  ];
}

function getBalanceSheetRows(stock: StockDetail, basis: Basis): FinancialRow[] {
  const basisFactor = basis === "Consolidated" ? 1.12 : 1;
  const rev25 = parseCrValue(stock.stats.revenue) * basisFactor;
  const scale = (f: number) => rev25 * f;
  const row = (metric: string, m23: number, m24: number, m25: number, bold?: boolean): FinancialRow => {
    const y = yoyOf(m24, m25);
    return { metric, fy23: fmtCr(m23), fy24: fmtCr(m24), fy25: fmtCr(m25), yoy: y.text, yoyTone: y.tone, bold };
  };
  return [
    row("Share Capital", scale(0.12), scale(0.12), scale(0.12), true),
    row("Reserves & Surplus", scale(1.42), scale(1.68), scale(1.95), true),
    row("Long-term Borrowings", scale(2.1), scale(1.85), scale(1.62)),
    row("Short-term Borrowings", scale(0.42), scale(0.38), scale(0.31)),
    row("Total Liabilities", scale(4.4), scale(4.65), scale(4.92), true),
    row("Fixed Assets", scale(0.85), scale(0.92), scale(1.05)),
    row("Investments", scale(1.9), scale(2.05), scale(2.21)),
    row("Cash & Bank Balance", scale(0.28), scale(0.34), scale(0.41)),
    row("Total Assets", scale(4.4), scale(4.65), scale(4.92), true),
  ];
}

function getCashFlowRows(stock: StockDetail, basis: Basis): FinancialRow[] {
  const basisFactor = basis === "Consolidated" ? 1.12 : 1;
  const rev25 = parseCrValue(stock.stats.revenue) * basisFactor;
  const scale = (f: number) => rev25 * f;
  const row = (metric: string, m23: number, m24: number, m25: number, bold?: boolean): FinancialRow => {
    const y = yoyOf(m24, m25);
    return { metric, fy23: fmtCr(m23), fy24: fmtCr(m24), fy25: fmtCr(m25), yoy: y.text, yoyTone: y.tone, bold };
  };
  return [
    row("Cash from Operations", scale(0.18), scale(0.31), scale(0.27), true),
    row("Cash from Investing", scale(-0.22), scale(-0.19), scale(-0.24)),
    row("Cash from Financing", scale(0.08), scale(-0.06), scale(-0.02)),
    row("Net Cash Flow", scale(0.04), scale(0.06), scale(0.01), true),
    row("Opening Cash Balance", scale(0.24), scale(0.28), scale(0.34)),
    row("Closing Cash Balance", scale(0.28), scale(0.34), scale(0.35), true),
  ];
}

type NewsArticle = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
};

function getStockNews(stock: StockDetail): NewsArticle[] {
  return [
    {
      id: "n1",
      title: `${stock.ticker} Reports Steady Growth as Investor Interest in Unlisted Shares Builds`,
      excerpt: `${stock.name} (${stock.ticker}) continues to expand its India footprint, with analysts pointing to improving earnings visibility and sustained demand in the pre-IPO market.`,
      date: "6 days ago",
      readTime: "2 min read",
    },
    {
      id: "n2",
      title: `${stock.ticker} Valuation in Focus as Institutional Demand for Pre-IPO Shares Rises`,
      excerpt: `Recent dealer conversations suggest growing institutional appetite for ${stock.ticker}, with valuation comparisons increasingly centred on earnings quality and sector positioning.`,
      date: "2 weeks ago",
      readTime: "3 min read",
    },
    {
      id: "n3",
      title: `Analysts Flag ${stock.ticker} as a Key Unlisted Stock to Watch This Quarter`,
      excerpt: `Market participants are tracking ${stock.name} for updates on business momentum, shareholder disclosures, and potential listing timelines.`,
      date: "1 month ago",
      readTime: "3 min read",
    },
    {
      id: "n4",
      title: `What ${stock.ticker}'s Latest Disclosures Mean for Shareholders`,
      excerpt: `A closer look at the latest company filings from ${stock.name}, including board updates, financial statements, and key governance disclosures.`,
      date: "2 months ago",
      readTime: "4 min read",
    },
  ];
}

type DocumentItem = {
  id: string;
  name: string;
  fy: string;
  type: string;
  attachments: number;
};

function getStockDocuments(stock: StockDetail, basis: Basis) {
  const annualReturns: DocumentItem[] = ["2025", "2024"].map((year) => ({
    id: `mgt7-${year}`,
    name: `Annual Return MGT 7 ${year}`,
    fy: `FY ${year}-03-31`,
    type: "Annual Return (MGT-7)",
    attachments: 1,
  }));

  const financialStatements: DocumentItem[] = ["2025", "2024", "2023"].map(
    (year) => ({
      id: `aoc4-${basis.toLowerCase()}-${year}`,
      name: `Financial Statements AOC 4 ${basis} ${year}`,
      fy: `FY ${year}-03-31`,
      type: `Financial Statement - ${basis} (AOC-4)`,
      attachments: 2,
    }),
  );

  return { annualReturns, financialStatements };
}

function DocumentRow({ doc }: { doc: DocumentItem }) {
  return (
    <div className="flex flex-wrap items-center gap-4 px-6 py-4 transition-colors hover:bg-zinc-50/70">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-500">
        <FileText className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs sm:text-sm font-medium text-zinc-900">
          {doc.name}
        </p>
        <p className="mt-1 text-[11px] text-zinc-500">
          {doc.fy} • {doc.type}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-zinc-200/90 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer"
        >
          <Download className="size-3.5" />
          <span className="hidden sm:inline">Download</span>
        </button>
        <button
          type="button"
          aria-label={`View ${doc.attachments} attachments for ${doc.name}`}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-zinc-200/90 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer"
        >
          <Eye className="size-3.5" />
          <span className="hidden sm:inline">
            View attachments ({doc.attachments})
          </span>
        </button>
      </div>
    </div>
  );
}

function getStockFaqs(stock: StockDetail) {
  return [
    {
      id: "q1",
      question: `What is the current share price of ${stock.name} (${stock.ticker})?`,
      answer: `As of ${stock.lastUpdated}, ${stock.ticker} is trading at ₹${stock.price.toLocaleString("en-IN")} per share (${stock.changeAmount}, ${stock.changePercent}).`,
    },
    {
      id: "q2",
      question: `What is the minimum order quantity for ${stock.ticker} shares?`,
      answer: `You can start with ${stock.minimumOrder}. Orders are placed in whole shares and settled off-market to your Demat account.`,
    },
    {
      id: "q3",
      question: `How can I buy ${stock.ticker} unlisted shares?`,
      answer: `Click "Buy ${stock.ticker}" above to place an order, or contact our support team for help with availability, pricing, and documentation.`,
    },
    {
      id: "q4",
      question: "How long does settlement of unlisted shares take?",
      answer:
        "Once your payment is verified, unlisted shares are typically credited to your NSDL or CDSL Demat account within T+1 working day via off-market transfer.",
    },
    {
      id: "q5",
      question: "Are unlisted shares legal to buy and hold in India?",
      answer:
        "Yes. Unlisted shares are legal financial instruments in India. They are held in Demat form and transferred off-market through registered intermediaries, subject to applicable company and tax laws.",
    },
    {
      id: "q6",
      question: "How are gains from unlisted shares taxed?",
      answer:
        "Gains from unlisted shares held for more than 24 months are generally taxed as long-term capital gains at 12.5%, while shorter holdings are taxed at applicable slab rates. Confirm current rules with your tax advisor.",
    },
  ];
}

export function StockDetailsSections({ stock }: { stock: StockDetail }) {
  const [activeTab, setActiveTab] = useState<DetailTab>("Overall");
  const [activeFinancialStatement, setActiveFinancialStatement] =
    useState<FinancialStatementTab>("Profit & Loss");
  const [activeBasis, setActiveBasis] = useState<Basis>("Standalone");
  const [docBasis, setDocBasis] = useState<Basis>("Standalone");
  const [showMoreStats, setShowMoreStats] = useState(false);
  const [readMoreAbout, setReadMoreAbout] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);
  const [showAllDirectors, setShowAllDirectors] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard unavailable — still show feedback */
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === id ? null : cur));
    }, 1500);
  };

  const news = getStockNews(stock);
  const featuredNews = news[0];
  const isLightLogo = stock.logoBg.toLowerCase() === "#f4f4f5";
  const documents = getStockDocuments(stock, docBasis);
  const faqs = getStockFaqs(stock);

  const isConsolidated = activeBasis === "Consolidated";
  const basisFactor = isConsolidated ? 1.12 : 1;
  const bookValue = parseFloat(stock.stats.bookValue) * (isConsolidated ? 1.06 : 1);
  const basicEps = parseFloat(stock.stats.basicEps) * (isConsolidated ? 1.1 : 1);
  const peRatio = parseFloat(stock.stats.peRatio) / (isConsolidated ? 1.1 : 1);
  const priceToBook = stock.price / bookValue;
  const netIncome = parseCrValue(stock.stats.netIncome) * basisFactor;
  const revenue = parseCrValue(stock.stats.revenue) * basisFactor;
  const debtToEquity =
    parseFloat(stock.stats.debtToEquity) * (isConsolidated ? 1.08 : 1);
  const high52 = Math.max(...stock.series1M);
  const low52 = Math.min(...stock.series1M);
  const formatCr = (n: number) =>
    `${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })} Cr`;
  const visibleDirectors = showAllDirectors
    ? stock.boardOfDirectors
    : stock.boardOfDirectors.slice(0, 4);

  return (
    <div className="mt-10 space-y-10">
      {/* 0. Company identifiers — ISIN / PAN / Address / RTA */}
      <ScrollReveal variant="fade-up">
        <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-[0.9fr_0.9fr_1.5fr_1.1fr]">
            {/* ISIN */}
            <div className="bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Hash className="size-4" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
                  ISIN
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy("isin", stock.companyProfile.isin)}
                  aria-label="Copy ISIN"
                  className="ml-auto flex size-7 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-700 cursor-pointer"
                >
                  {copiedId === "isin" ? (
                    <Check className="size-3.5 text-[#059669]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-3 font-mono text-[13px] font-semibold tracking-wide text-zinc-900">
                {stock.companyProfile.isin}
              </p>
              <p className="mt-1 text-[11px] text-zinc-400">Depository identifier</p>
            </div>

            {/* PAN */}
            <div className="bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#FEF3E2] text-[#D97706]">
                  <CreditCard className="size-4" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
                  PAN
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy("pan", stock.companyProfile.pan)}
                  aria-label="Copy PAN"
                  className="ml-auto flex size-7 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-700 cursor-pointer"
                >
                  {copiedId === "pan" ? (
                    <Check className="size-3.5 text-[#059669]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-3 font-mono text-[13px] font-semibold tracking-wide text-zinc-900">
                {stock.companyProfile.pan}
              </p>
              <p className="mt-1 text-[11px] text-zinc-400">Tax identifier</p>
            </div>

            {/* Address */}
            <div className="bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#059669]">
                  <MapPin className="size-4" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
                  Registered Address
                </p>
              </div>
              <p className="mt-3 text-[13px] font-medium leading-relaxed text-zinc-900">
                {stock.companyProfile.address}
              </p>
            </div>

            {/* RTA */}
            <div className="bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]">
                  <Building2 className="size-4" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
                  RTA
                </p>
              </div>
              <p className="mt-3 text-[13px] font-semibold leading-relaxed text-zinc-900">
                {stock.companyProfile.rta}
              </p>
              <p className="mt-1 text-[11px] text-zinc-400">Registrar &amp; Transfer Agent</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 1. Key Fundamentals */}
      <ScrollReveal variant="fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Key Fundamentals
          </h2>
          <BasisToggle
            value={activeBasis}
            onChange={setActiveBasis}
            label="Key fundamentals basis"
          />
        </div>

        <div className="mt-5 rounded-xl border border-zinc-200/80 bg-white p-6">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            <div>
              <p className="text-xs text-zinc-500">Market capitalization</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.marketCap}{" "}
                {stock.stats.marketCapCurrency && (
                  <span className="text-xs font-normal text-zinc-500">
                    {stock.stats.marketCapCurrency}
                  </span>
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Basic EPS</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {basicEps.toFixed(1)}{" "}
                <span className="text-xs font-normal text-zinc-500">
                  {stock.stats.basicEpsCurrency || stock.currency}
                </span>
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Price to earnings ratio</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {peRatio.toFixed(1)}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Price to book ratio</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {Number.isFinite(priceToBook) ? priceToBook.toFixed(2) : "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Book value</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                ₹{bookValue.toFixed(1)}{" "}
                <span className="text-xs font-normal text-zinc-500">INR</span>
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Debt to equity</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {debtToEquity.toFixed(2)}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Dividend yield</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.dividendYield}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Face value</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                ₹{stock.stats.faceValue}{" "}
                <span className="text-xs font-normal text-zinc-500">INR</span>
              </p>
            </div>

            {showMoreStats && (
              <>
                <div>
                  <p className="text-xs text-zinc-500">Net income</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    {formatCr(netIncome)}{" "}
                    <span className="text-xs font-normal text-zinc-500">
                      {stock.stats.netIncomeCurrency || stock.currency}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Revenue</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    {formatCr(revenue)}{" "}
                    <span className="text-xs font-normal text-zinc-500">
                      {stock.stats.revenueCurrency || stock.currency}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Shares float</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    {stock.stats.sharesFloat}{" "}
                    {stock.stats.sharesFloatCurrency && (
                      <span className="text-xs font-normal text-zinc-500">
                        {stock.stats.sharesFloatCurrency}
                      </span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Beta (1Y)</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    {stock.stats.beta}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">52W High</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    ₹{high52.toLocaleString("en-IN")}{" "}
                    <span className="text-xs font-normal text-zinc-500">
                      {stock.currency}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">52W Low</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    ₹{low52.toLocaleString("en-IN")}{" "}
                    <span className="text-xs font-normal text-zinc-500">
                      {stock.currency}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Average Volume (30D)</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    3.12M
                  </p>
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMoreStats((prev) => !prev)}
            className="mt-6 inline-block text-xs font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8] cursor-pointer"
          >
            {showMoreStats ? "See Less" : "See More"}
          </button>
        </div>
      </ScrollReveal>

      {/* 2. Section Filter Tabs (Translated from Keseluruhan / Tentang / Berita / Pertanyaan Jawaban) */}
      <ScrollReveal variant="fade-up" delayMs={80}>
        <div className="flex flex-wrap items-center gap-2">
          {detailTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`h-10 rounded-lg px-4 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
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
      </ScrollReveal>

      {/* 3. About the Company (Translated from "Tentang Perusahaan") */}
      {(activeTab === "Overall" || activeTab === "About") && (
        <ScrollReveal variant="fade-up" delayMs={140}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            About the Company
          </h2>

          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-zinc-700">
            {stock.companyProfile.about}
            {readMoreAbout && stock.companyProfile.aboutExtended}
          </p>

          {/* Read More Link (Translated from "Baca Selengkapnya") */}
          <button
            type="button"
            onClick={() => setReadMoreAbout((prev) => !prev)}
            className="mt-3 inline-block text-xs font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8] cursor-pointer"
          >
            {readMoreAbout ? "Read Less" : "Read More"}
          </button>

          {/* Company Metadata Card: Sector, Industry, CEO, Website */}
          <div className="mt-6 rounded-xl border border-zinc-200/80 bg-white p-6">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <p className="text-xs text-zinc-500">Sector</p>
                <p className="mt-2 text-xs sm:text-sm font-normal text-zinc-900">
                  {stock.companyProfile.sector}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">Industry</p>
                <p className="mt-2 text-xs sm:text-sm font-normal text-zinc-900">
                  {stock.companyProfile.industry}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">CEO</p>
                <p className="mt-2 text-xs sm:text-sm font-normal text-zinc-900">
                  {stock.companyProfile.ceo}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">Website</p>
                <a
                  href={`https://${stock.companyProfile.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block truncate text-xs sm:text-sm font-normal text-zinc-900 hover:text-[#2563EB] transition-colors"
                >
                  {stock.companyProfile.website}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 4. Financial Metrics Section */}
      {(activeTab === "Overall" || activeTab === "Financial Metrics") && (
        <ScrollReveal variant="fade-up" delayMs={160}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
                Financial Metrics
              </h2>
              <p className="mt-1 text-[11px] text-zinc-500">
                Showing {activeBasis.toLowerCase()} figures for FY23–FY25
              </p>
            </div>
            <BasisToggle
              value={activeBasis}
              onChange={setActiveBasis}
              label="Financial metrics basis"
            />
          </div>

          {/* Statement pill cells — same cell style as About / News */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {financialStatementTabs.map((s) => {
              const isActive = activeFinancialStatement === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setActiveFinancialStatement(s)}
                  className={`h-9 rounded-lg px-4 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#2563EB] text-white"
                      : "border border-zinc-200/90 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>

          <div className="mt-4 overflow-hidden">
            <div className="overflow-x-auto -m-2 p-2">
              <table className="w-full min-w-[760px] border-separate border-spacing-2 text-left">
                <thead>
                  <tr className="bg-transparent text-[11px] sm:text-xs font-medium text-zinc-500">
                    <th className="p-0 font-medium uppercase tracking-wide text-left">
                      <span className="flex h-8 items-center rounded-lg border border-zinc-200 bg-[#F2F2F2] px-3 text-[11px] sm:text-xs font-semibold text-zinc-600 uppercase tracking-wide">
                        Financial Metric
                      </span>
                    </th>
                    <th className="p-0 font-medium text-right">
                      <span className="flex h-8 items-center justify-end rounded-lg border border-zinc-200 bg-[#F2F2F2] px-3 text-[11px] sm:text-xs font-semibold text-zinc-600">
                        FY23
                      </span>
                    </th>
                    <th className="p-0 font-medium text-right">
                      <span className="flex h-8 items-center justify-end rounded-lg border border-zinc-200 bg-[#F2F2F2] px-3 text-[11px] sm:text-xs font-semibold text-zinc-600">
                        FY24
                      </span>
                    </th>
                    <th className="p-0 font-medium text-right">
                      <span className="flex h-8 items-center justify-end gap-2 rounded-lg border border-zinc-200 bg-[#F2F2F2] px-3 text-[11px] sm:text-xs font-semibold text-zinc-600">
                        FY25
                        <span className="rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-semibold text-green-700">
                          Latest
                        </span>
                      </span>
                    </th>
                    <th className="p-0 font-medium text-right">
                      <span className="flex h-8 items-center justify-end rounded-lg border border-zinc-200 bg-[#F2F2F2] px-3 text-[11px] sm:text-xs font-semibold text-zinc-600">
                        YOY %
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    activeFinancialStatement === "Profit & Loss"
                      ? getProfitLossRows(stock, activeBasis)
                      : activeFinancialStatement === "Balance Sheet"
                        ? getBalanceSheetRows(stock, activeBasis)
                        : getCashFlowRows(stock, activeBasis)
                  ).map((r) => (
                    <tr key={r.metric} className="transition-colors">
                      <td className="p-0 text-xs sm:text-[13px]">
                        <span
                          className={`flex min-h-10 items-center rounded-lg border border-zinc-200/90 bg-white px-3 py-2.5 ${
                            r.bold
                              ? "font-semibold text-zinc-900"
                              : "font-normal text-zinc-700"
                          }`}
                        >
                          {r.metric}
                        </span>
                      </td>
                      <td className="p-0 text-xs sm:text-[13px] tabular-nums text-zinc-700">
                        <span className="flex min-h-10 items-center justify-end rounded-lg border border-zinc-200/90 bg-white px-3 py-2.5">
                          {r.fy23}
                        </span>
                      </td>
                      <td className="p-0 text-xs sm:text-[13px] tabular-nums text-zinc-700">
                        <span className="flex min-h-10 items-center justify-end rounded-lg border border-zinc-200/90 bg-white px-3 py-2.5">
                          {r.fy24}
                        </span>
                      </td>
                      <td className="p-0 text-xs sm:text-[13px] tabular-nums font-semibold text-zinc-900">
                        <span className="flex min-h-10 items-center justify-end rounded-lg border border-[#2563EB]/20 bg-[#EFF6FF]/70 px-3 py-2.5">
                          {r.fy25}
                        </span>
                      </td>
                      <td
                        className={`p-0 text-xs sm:text-[13px] tabular-nums font-medium ${
                          r.yoyTone === "up"
                            ? "text-[#059669]"
                            : r.yoyTone === "down"
                              ? "text-[#DC2626]"
                              : "text-zinc-400"
                        }`}
                      >
                        <span
                          className={`flex min-h-10 items-center justify-end rounded-lg border border-zinc-200/90 bg-white px-3 py-2.5 ${
                            r.yoyTone === "up"
                              ? "text-[#059669]"
                              : r.yoyTone === "down"
                                ? "text-[#DC2626]"
                                : "text-zinc-400"
                          }`}
                        >
                          {r.yoy}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 5. Company Documents */}
      {(activeTab === "Overall" || activeTab === "Documents") && (
        <ScrollReveal variant="fade-up" delayMs={200}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Company Documents
          </h2>

          <div className="mt-5 space-y-5">
            <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
              <div className="border-b border-zinc-100 bg-zinc-50/60 px-6 py-4">
                <p className="text-xs sm:text-sm font-semibold text-zinc-900">
                  Annual Returns (MGT-7)
                </p>
              </div>
              <div className="divide-y divide-zinc-100">
                {documents.annualReturns.map((doc) => (
                  <DocumentRow key={doc.id} doc={doc} />
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 bg-zinc-50/60 px-6 py-4">
                <p className="text-xs sm:text-sm font-semibold text-zinc-900">
                  Financial Statements (AOC-4)
                </p>
                <BasisToggle
                  value={docBasis}
                  onChange={setDocBasis}
                  label="Financial statements basis"
                />
              </div>
              <div className="divide-y divide-zinc-100">
                {documents.financialStatements.map((doc) => (
                  <DocumentRow key={doc.id} doc={doc} />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 6. Board of Directors */}
      {(activeTab === "Overall" || activeTab === "About") && (
        <ScrollReveal variant="fade-up" delayMs={210}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
              Board of Directors
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
              <Users className="size-3.5" />
              {stock.boardOfDirectors.length} members
            </span>
          </div>

          <div className="mt-5 rounded-xl border border-zinc-200/80 bg-white p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleDirectors.map((director, idx) => (
                <div
                  key={director.name}
                  className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50/50 p-3"
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      directorToneClasses[idx % directorToneClasses.length]
                    }`}
                  >
                    {getInitials(director.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs sm:text-sm font-medium text-zinc-900">
                      {director.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      {director.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-zinc-500">
                Showing {visibleDirectors.length} of{" "}
                {stock.boardOfDirectors.length} members
              </p>
              {stock.boardOfDirectors.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllDirectors((prev) => !prev)}
                  className="inline-block text-xs font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8] cursor-pointer"
                >
                  {showAllDirectors ? "Show less" : "Read more"}
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 7. News Section */}
      {(activeTab === "Overall" || activeTab === "News") && (
        <ScrollReveal variant="fade-up" delayMs={215}>
          <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#EFF6FF] text-[#2563EB]">
                  <FileText className="size-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
                    Latest News
                  </h2>
                  <p className="mt-0.5 text-[11px] text-zinc-500">
                    Updates related to {stock.name}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-zinc-200/90 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                {news.length} {news.length === 1 ? "update" : "updates"}
              </span>
            </div>

            <div className="px-5 pb-5 sm:px-6">
              <article className="flex flex-col gap-4 sm:flex-row">
                <div
                  className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-48"
                  style={{
                    background: isLightLogo
                      ? "linear-gradient(135deg, #F4F4F5 0%, #D4D4D8 100%)"
                      : `linear-gradient(135deg, ${stock.logoBg} 0%, #0E171B 100%)`,
                  }}
                >
                  <div className="absolute -right-6 -top-6 size-24 rounded-full bg-white/10" />
                  <div className="absolute -bottom-8 -left-4 size-28 rounded-full bg-white/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`flex size-16 items-center justify-center rounded-2xl shadow-sm ${
                        isLightLogo
                          ? "bg-white text-zinc-800"
                          : "border border-white/20 bg-white/15 text-white backdrop-blur-sm"
                      }`}
                    >
                      <span className="text-lg font-black tracking-tight">
                        {stock.logoText || stock.ticker}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                    <span className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#2563EB]">
                      News
                    </span>
                    <span>{featuredNews.date}</span>
                    <span className="text-zinc-300">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" />
                      {featuredNews.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight text-zinc-900 sm:text-lg">
                    {featuredNews.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {featuredNews.excerpt}
                  </p>
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] cursor-pointer"
                  >
                    Read full story
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </article>

              {showAllNews && (
                <div className="mt-5 border-t border-zinc-100 pt-1">
                  {news.slice(1).map((item) => (
                    <article
                      key={item.id}
                      className="border-b border-zinc-100 py-3 last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs font-medium text-zinc-900 sm:text-sm">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        {item.date} • {item.readTime}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              <div className="mt-5 flex justify-end border-t border-zinc-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAllNews((prev) => !prev)}
                  aria-expanded={showAllNews}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 cursor-pointer"
                >
                  {showAllNews ? "Show fewer" : "View all news"}
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 8. Frequently Asked Questions */}
      {(activeTab === "Overall" || activeTab === "Q&A") && (
        <ScrollReveal variant="fade-up" delayMs={220}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Everything you need to know about investing in {stock.name} (
            {stock.ticker}).
          </p>

          <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            <dl className="divide-y divide-zinc-100">
              {[
                {
                  label: "Current price",
                  value: `₹${stock.price.toLocaleString("en-IN")} per share`,
                },
                { label: "Minimum order", value: stock.minimumOrder },
                { label: "Sector", value: stock.companyProfile.sector },
                { label: "CIN", value: stock.cin },
                { label: "ISIN", value: stock.companyProfile.isin },
                { label: "Status", value: stock.status },
                { label: "Last updated", value: stock.lastUpdated },
              ].map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[140px_1fr] items-center gap-3 px-6 py-3"
                >
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    {item.label}
                  </dt>
                  <dd
                    className={`font-medium text-zinc-900 ${
                      item.label === "CIN" || item.label === "ISIN"
                        ? "font-mono text-xs sm:text-[13px]"
                        : "text-xs sm:text-sm"
                    }`}
                  >
                    {item.label === "Status" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        {item.value}
                      </span>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="px-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4.5 text-left text-xs sm:text-sm font-normal text-zinc-900 hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-4 text-xs leading-relaxed text-zinc-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF]/60 px-6 py-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-900">
                Still have questions about {stock.ticker}?
              </p>
              <p className="mt-1 text-[11px] sm:text-xs text-zinc-600">
                Our support team can help with buying, settlement, and
                documentation.
              </p>
            </div>
            <Link
              href={`/support?stock=${encodeURIComponent(stock.ticker)}`}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Mail className="size-3.5" />
              Contact Support
            </Link>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
