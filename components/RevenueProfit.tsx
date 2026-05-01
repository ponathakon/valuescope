"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend } from "recharts";
import type { IncomeStatement } from "@/lib/fmp";
import { fmt } from "@/lib/calculations";

export default function RevenueProfit({ income }: { income: IncomeStatement[] }) {
  const data = [...income].reverse().map((item, i, arr) => {
    const prev = arr[i - 1];
    const revGrowth = prev ? ((item.revenue - prev.revenue) / Math.abs(prev.revenue)) * 100 : null;
    return {
      year: item.date.slice(0, 4),
      revenue: item.revenue / 1e9,
      netIncome: item.netIncome / 1e9,
      grossProfit: item.grossProfit / 1e9,
      grossMargin: item.grossProfitRatio * 100,
      netMargin: item.netIncomeRatio * 100,
      opMargin: item.operatingIncomeRatio * 100,
      revGrowth,
    };
  });

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: {name: string; value: number; color: string}[]; label?: string }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-zinc-900 text-white text-xs rounded-lg p-3 shadow-xl">
        <div className="font-bold mb-1">{label}</div>
        {payload.map((p) => (
          <div key={p.name} style={{ color: p.color }}>
            {p.name}: {p.name.includes("Margin") ? p.value.toFixed(1) + "%" : `$${p.value.toFixed(2)}B`}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Revenue & Profit</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="text-sm font-medium text-zinc-500 mb-3">Revenue & Net Income (Billions USD)</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data} barGap={2}>
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v.toFixed(0)}B`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="netIncome" name="Net Income" fill="#10b981" radius={[4, 4, 0, 0]}>
                {data.map((d, i) => (
                  <Cell key={i} fill={d.netIncome >= 0 ? "#10b981" : "#ef4444"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <div className="text-sm font-medium text-zinc-500 mb-3">Margin Trends (%)</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data}>
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v.toFixed(0)}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="grossMargin" name="Gross Margin" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="opMargin" name="Op. Margin" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="netMargin" name="Net Margin" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {[
          { label: "Latest Revenue", value: `$${fmt(income[0]?.revenue)}` },
          { label: "Net Income", value: `$${fmt(income[0]?.netIncome)}` },
          { label: "Gross Margin", value: `${(income[0]?.grossProfitRatio * 100).toFixed(1)}%` },
          { label: "Net Margin", value: `${(income[0]?.netIncomeRatio * 100).toFixed(1)}%` },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-3 text-center">
            <div className="text-xs text-zinc-500">{s.label}</div>
            <div className="font-bold text-zinc-900 dark:text-white mt-1">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
