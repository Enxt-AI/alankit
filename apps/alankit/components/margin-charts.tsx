"use client";

import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { StockDetail } from "@/lib/stocks-data";

export const marginChartYears = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", "FY26"];

function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function getMarginHistory(stock: StockDetail): {
  revenueGrowth: number[];
  ebitdaMargin: number[];
  netMargin: number[];
} {
  const seed = hashSeed(stock.id + stock.ticker);
  const wobble = (i: number, amt: number) => ((seed >> (i % 8)) % 5 - 2) * amt;
  return {
    revenueGrowth: [0.4, 62, -18, -21, 32, -11, 44, -8, 6].map((v, i) => +(v + wobble(i, 1.4)).toFixed(1)),
    ebitdaMargin: [5, 38, 21, 25, 14, 13.5, 39, 30, 25].map((v, i) => +(v + wobble(i + 3, 0.9)).toFixed(1)),
    netMargin: [-11, 26.5, 12.5, 14.5, 8, 3, 27.5, 20.5, 16.5].map((v, i) => +(v + wobble(i + 5, 0.8)).toFixed(1)),
  };
}

export function MarginCharts({ stock }: { stock: StockDetail }) {
  const h = getMarginHistory(stock);
  const chartDefs = [
    {
      title: "Revenue Growth %",
      subtitle: "Not to scale - hover a bar for the exact value",
      values: h.revenueGrowth,
      fill: "#22C55E",
    },
    {
      title: "EBITDA Margin %",
      subtitle: null as string | null,
      values: h.ebitdaMargin,
      fill: "#93C5FD",
    },
    {
      title: "NET Margin %",
      subtitle: null as string | null,
      values: h.netMargin,
      fill: "#8B9BB4",
    },
  ];

  return (
    <div className="space-y-4">
      {chartDefs.map((c) => {
        const data = marginChartYears.map((y, i) => ({
          year: y,
          value: c.values[i],
        }));
        return (
          <div key={c.title} className="rounded-2xl border border-zinc-200/60 bg-white p-4">
            <h3 className="text-center text-[14px] font-bold text-[#0F2A44]">{c.title}</h3>
            <div className="mx-auto mt-2 h-[3px] w-12 rounded-full bg-[#22C55E]" />
            {c.subtitle ? (
              <p className="mt-2 text-center text-[11px] text-zinc-400">{c.subtitle}</p>
            ) : (
              <p className="mt-2 text-center text-[11px] text-transparent select-none">.</p>
            )}
            <div className="mt-2 h-[190px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 4, left: -14, bottom: 0 }}>
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 9, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                    width={44}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(0,0,0,0.04)" }}
                    contentStyle={{ borderRadius: 8, border: "1px solid #E4E4E7", fontSize: 12 }}
                    formatter={(value: unknown) => [`${value}%`, "Value"]}
                  />
                  <ReferenceLine y={0} stroke="#E5E7EB" strokeDasharray="4 4" />
                  <Bar dataKey="value" radius={[6, 6, 6, 6]} maxBarSize={22}>
                    {data.map((_, idx) => (
                      <Cell key={idx} fill={c.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </div>
  );
}
