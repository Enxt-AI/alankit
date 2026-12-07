"use client";

import { useState } from "react";
import {
  Building2,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  FileText,
  Hash,
  MapPin,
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

function getProfitLossRows(stock: StockDetail): FinancialRow[] {
  const rev25 = parseCrValue(stock.stats.revenue);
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

  const net25 = parseCrValue(stock.stats.netIncome);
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

function getBalanceSheetRows(stock: StockDetail): FinancialRow[] {
  const rev25 = parseCrValue(stock.stats.revenue);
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

function getCashFlowRows(stock: StockDetail): FinancialRow[] {
  const rev25 = parseCrValue(stock.stats.revenue);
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
  date: string;
};

function getStockNews(ticker: string): {
  leftCol: NewsArticle[];
  rightCol: NewsArticle[];
} {
  return {
    leftCol: [
      {
        id: "n1",
        title:
          "Nifty 50 & Sensex Expected to Rally Today, Check Top Indian Stock Picks for Monday",
        date: "January 7, 2025",
      },
      {
        id: "n2",
        title: `${ticker} Performance Supported by Strong Q3 Earnings and Retail Expansion Across India`,
        date: "January 10, 2025",
      },
      {
        id: "n3",
        title:
          "Touching New Highs Last Week, See Indian Unlisted Market & Nifty Projections for Monday",
        date: "January 12, 2025",
      },
      {
        id: "n4",
        title: `Here Are Analyst Recommendations for ${ticker}, NSE, HDBFIN, and NSDL Today`,
        date: "January 14, 2025",
      },
    ],
    rightCol: [
      {
        id: "n5",
        title: `Ahead of Pre-IPO Filing, Institutional Demand Surges for ${ticker} and Tata Group Shares`,
        date: "January 18, 2025",
      },
      {
        id: "n6",
        title:
          "Check Indian Unlisted Stock Valuations and Sensex Outlook for Today's Session",
        date: "January 21, 2025",
      },
      {
        id: "n7",
        title: "Watch Top Indian Financial & Tech Stocks Recommended by Analysts This Week",
        date: "January 24, 2025",
      },
      {
        id: "n8",
        title: `Check Target Prices for ${ticker}, RELIANCE, HDFCBANK, and TCS for Tuesday Trading`,
        date: "January 25, 2025",
      },
    ],
  };
}

type StockDocument = {
  id: string;
  name: string;
  meta: string;
};

function getStockDocuments(stock: StockDetail): StockDocument[] {
  return [
    {
      id: "d1",
      name: `${stock.name} — Annual Report FY25`,
      meta: "PDF • 4.2 MB",
    },
    {
      id: "d2",
      name: `${stock.ticker} — Financial Results Q4 FY25`,
      meta: "PDF • 1.8 MB",
    },
    {
      id: "d3",
      name: `${stock.ticker} — Shareholding Pattern`,
      meta: "PDF • 0.9 MB",
    },
    {
      id: "d4",
      name: `${stock.name} — Company Prospectus`,
      meta: "PDF • 6.5 MB",
    },
  ];
}

function getStockFaqs(stock: StockDetail) {
  return [
    {
      id: "q1",
      question: `What is the current market capitalization of ${stock.ticker} stock?`,
      answer: `The current market capitalization of ${stock.name} (${stock.ticker}) is ${stock.stats.marketCap} ${stock.stats.marketCapCurrency || stock.currency}.`,
    },
    {
      id: "q2",
      question: `What is the P/E (Price-to-Earnings) ratio of ${stock.ticker} stock?`,
      answer: `${stock.ticker} currently trades at a Price-to-Earnings (P/E) ratio of ${stock.stats.peRatio} with a Basic EPS of ${stock.stats.basicEps} ${stock.stats.basicEpsCurrency || stock.currency}.`,
    },
    {
      id: "q3",
      question: `What is the 52-week high of ${stock.ticker} stock?`,
      answer: `The highest price reached by ${stock.ticker} in the last 52 weeks is 940 ${stock.currency}.`,
    },
    {
      id: "q4",
      question: `What is the 52-week low of ${stock.ticker} stock?`,
      answer: `The lowest price recorded by ${stock.ticker} in the last 52 weeks is 450 ${stock.currency}.`,
    },
    {
      id: "q5",
      question: `What is the price target for ${stock.ticker} stock?`,
      answer: `Analyst consensus rates ${stock.ticker} as "${stock.analystRating.label}" with technical indicators suggesting "${stock.technicalRating.label}".`,
    },
    {
      id: "q6",
      question: `Does ${stock.ticker} stock pay dividends?`,
      answer: `${
        stock.stats.dividendYield !== "0.00%"
          ? `Yes, ${stock.ticker} pays dividends with a current dividend yield of ${stock.stats.dividendYield}.`
          : `${stock.ticker} currently has a reported dividend yield of 0.00%.`
      }`,
    },
  ];
}

export function StockDetailsSections({ stock }: { stock: StockDetail }) {
  const [activeTab, setActiveTab] = useState<DetailTab>("Overall");
  const [activeFinancialStatement, setActiveFinancialStatement] =
    useState<FinancialStatementTab>("Profit & Loss");
  const [showMoreStats, setShowMoreStats] = useState(false);
  const [readMoreAbout, setReadMoreAbout] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);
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

  const newsColumns = getStockNews(stock.ticker);
  const documents = getStockDocuments(stock);
  const faqs = getStockFaqs(stock);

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

      {/* 1. Key statistics (Translated from "Statistik kunci") */}
      <ScrollReveal variant="fade-up">
        <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
          Key statistics
        </h2>

        <div className="mt-5 rounded-xl border border-zinc-200/80 bg-white p-6">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {/* Row 1 */}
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
              <p className="text-xs text-zinc-500">Dividend yield</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.dividendYield}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Basic EPS</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.basicEps}{" "}
                {stock.stats.basicEpsCurrency && (
                  <span className="text-xs font-normal text-zinc-500">
                    {stock.stats.basicEpsCurrency}
                  </span>
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Price to earnings ratio</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.peRatio}
              </p>
            </div>

            {/* Row 2 */}
            <div>
              <p className="text-xs text-zinc-500">Net income</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.netIncome}{" "}
                {stock.stats.netIncomeCurrency && (
                  <span className="text-xs font-normal text-zinc-500">
                    {stock.stats.netIncomeCurrency}
                  </span>
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-500">Revenue</p>
              <p className="mt-2 text-sm font-medium text-zinc-900">
                {stock.stats.revenue}{" "}
                {stock.stats.revenueCurrency && (
                  <span className="text-xs font-normal text-zinc-500">
                    {stock.stats.revenueCurrency}
                  </span>
                )}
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

            {showMoreStats && (
              <>
                <div>
                  <p className="text-xs text-zinc-500">52W High</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    940{" "}
                    <span className="text-xs font-normal text-zinc-500">
                      {stock.currency}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">52W Low</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">
                    450{" "}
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
                <div>
                  <p className="text-xs text-zinc-500">Price / Book</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">2.45</p>
                </div>
              </>
            )}
          </div>

          {/* See More Link (Translated from "Lihat Selengkapnya") */}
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
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Financial Metrics
          </h2>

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
                      ? getProfitLossRows(stock)
                      : activeFinancialStatement === "Balance Sheet"
                        ? getBalanceSheetRows(stock)
                        : getCashFlowRows(stock)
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

      {/* 5. News Section (Translated from "Berita") */}
      {(activeTab === "Overall" || activeTab === "News") && (
        <ScrollReveal variant="fade-up" delayMs={180}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            News
          </h2>

          <div className="mt-5 rounded-xl border border-zinc-200/80 bg-white p-6">
            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
              {/* Left Column of News */}
              <div className="divide-y divide-zinc-100">
                {newsColumns.leftCol.map((item) => (
                  <article
                    key={item.id}
                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0 group cursor-pointer"
                  >
                    <div className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-[#FF1F00]">
                      <span className="text-sm font-black italic tracking-tighter text-white">
                        {stock.logoText || "ACE"}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-xs font-medium leading-snug text-zinc-900 group-hover:text-[#2563EB] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] text-zinc-500">
                        {item.date}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Right Column of News */}
              <div className="divide-y divide-zinc-100 border-t border-zinc-100 mt-4 pt-4 md:border-t-0 md:mt-0 md:pt-0">
                {newsColumns.rightCol.map((item) => (
                  <article
                    key={item.id}
                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0 group cursor-pointer"
                  >
                    <div className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-[#FF1F00]">
                      <span className="text-sm font-black italic tracking-tighter text-white">
                        {stock.logoText || "ACE"}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-xs font-medium leading-snug text-zinc-900 group-hover:text-[#2563EB] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] text-zinc-500">
                        {item.date}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* See All Link (Translated from "Lihat Semua") */}
            <button
              type="button"
              onClick={() => setShowAllNews((prev) => !prev)}
              className="mt-6 inline-block text-xs font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8] cursor-pointer"
            >
              {showAllNews ? "Show Less" : "See All"}
            </button>
          </div>
        </ScrollReveal>
      )}

      {/* 6. Documents Section */}
      {(activeTab === "Overall" || activeTab === "Documents") && (
        <ScrollReveal variant="fade-up" delayMs={200}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Documents
          </h2>

          <div className="mt-5 divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-zinc-50/70"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-zinc-500">
                  <FileText className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs sm:text-sm font-medium text-zinc-900">
                    {doc.name}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">{doc.meta}</p>
                </div>
                <button
                  type="button"
                  className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-zinc-200/90 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer"
                >
                  <Download className="size-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </button>
              </div>
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* 7. Questions & Answers Accordion Section (Translated from "Pertanyaan Jawaban") */}
      {(activeTab === "Overall" || activeTab === "Q&A") && (
        <ScrollReveal variant="fade-up" delayMs={220}>
          <h2 className="text-xl font-normal tracking-tight text-zinc-900 sm:text-2xl">
            Questions &amp; Answers
          </h2>

          <div className="mt-5 divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="px-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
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
        </ScrollReveal>
      )}
    </div>
  );
}
