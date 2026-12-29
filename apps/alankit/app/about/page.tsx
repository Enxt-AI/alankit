import Link from "next/link";
import {
  ArrowUpRight,
  FileCheck2,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import SpotlightCard from "@/components/prequel-spotlight-card";
import { STOCK_SPOTLIGHT_PROPS } from "@/components/stock-preview";

const stats = [
  { value: "50+", label: "Unlisted companies tracked" },
  { value: "₹200Cr+", label: "Orders facilitated" },
  { value: "25,000+", label: "Investors on the platform" },
  { value: "T+1", label: "Demat settlement timeline" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & compliance first",
    text: "Every trade is backed by verified paperwork, KYC checks and off-market Demat settlement through NSDL / CDSL.",
  },
  {
    icon: TrendingUp,
    title: "Transparent pricing",
    text: "Live bid-ask prices, historical charts and lot sizes shown upfront — no hidden markups or last-minute surprises.",
  },
  {
    icon: FileCheck2,
    title: "Paperwork handled",
    text: "DIS slips, delivery instructions and transfer deeds are prepared for you. You just approve and track.",
  },
  {
    icon: Landmark,
    title: "Built for India",
    text: "Support for all major DPs — Zerodha, Groww, HDFC Securities, ICICI Direct — plus UPI and net-banking payments.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-zinc-100">
          <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-10">
            <ScrollReveal variant="fade-up">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2563EB]">
                About UnlistedScripts
              </p>
              <h1 className="mt-3 max-w-2xl text-3xl font-normal tracking-tight text-zinc-900 sm:text-[38px] sm:leading-[1.2]">
                Making unlisted shares simple, safe and accessible
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-[15px]">
                UnlistedScripts helps everyday investors discover, research and
                buy shares of high-growth Indian companies before they list —
                with Demat delivery, transparent pricing and human support at
                every step.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href="/stocks">
                  <Button className="h-10 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer">
                    Explore Stocks
                  </Button>
                </Link>
                <Link
                  href="/support"
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-zinc-200 bg-white px-4 text-[13px] font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span>Talk to support</span>
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal variant="fade-up" delayMs={120}>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <SpotlightCard
                    key={stat.label}
                    {...STOCK_SPOTLIGHT_PROPS}
                    borderGlow
                    className="rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-4"
                  >
                    <p className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
                  </SpotlightCard>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Values */}
        <section>
          <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-10">
            <ScrollReveal variant="fade-up">
              <h2 className="text-2xl font-normal tracking-tight text-zinc-900 sm:text-[28px]">
                What we stand for
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-500">
                Unlisted investing used to be opaque and paperwork-heavy. We
                built UnlistedScripts to change that.
              </p>
            </ScrollReveal>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {values.map((item, index) => (
                <ScrollReveal
                  key={item.title}
                  variant="fade-up"
                  delayMs={index * 80}
                >
                  <div className="h-full rounded-xl border border-zinc-200/80 bg-white p-5">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <item.icon className="size-4" />
                    </div>
                    <p className="mt-4 text-sm font-medium text-zinc-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">
                      {item.text}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
