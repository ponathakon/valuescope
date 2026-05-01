"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { IncomeStatement, KeyMetrics } from "@/lib/fmp";
import { calcMoatData } from "@/lib/calculations";

const STRENGTH_COLOR = { Wide: "text-green-600 bg-green-100", Narrow: "text-yellow-600 bg-yellow-100", None: "text-red-600 bg-red-100" };

export default function MoatAnalysis({
  income,
  metrics,
  sector,
}: {
  income: IncomeStatement[];
  metrics: KeyMetrics[];
  sector: string;
}) {
  const moat = calcMoatData(income, metrics, sector);

  const data = [...income].reverse().map((item, i) => ({
    year: item.date.slice(0, 4),
    grossMargin: +(item.grossProfitRatio * 100).toFixed(1),
    opMargin: +(item.operatingIncomeRatio * 100).toFixed(1),
    roic: +((metrics[income.length - 1 - i]?.roic ?? 0) * 100).toFixed(1),
  }));

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Moat Analysis</h2>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${STRENGTH_COLOR[moat.moatStrength]}`}>
            {moat.moatStrength} Moat
          </span>
          <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
            {moat.moatType}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Avg Gross Margin", value: moat.avgGrossMargin.toFixed(1) + "%", good: moat.avgGrossMargin > 40 },
          { label: "Avg Op. Margin", value: moat.avgOperatingMargin.toFixed(1) + "%", good: moat.avgOperatingMargin > 15 },
          { label: "Avg ROIC", value: moat.avgRoic.toFixed(1) + "%", good: moat.avgRoic > 12 },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-3 text-center">
            <div className="text-xs text-zinc-500 mb-1">{s.label}</div>
            <div className={`font-bold text-lg ${s.good ? "text-green-600" : "text-zinc-900 dark:text-white"}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="text-sm font-medium text-zinc-500 mb-2">10-Year Margin & ROIC Trends</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => typeof v === "number" ? `${v.toFixed(1)}%` : v} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="grossMargin" name="Gross Margin" stroke="#3b82f6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="opMargin" name="Op. Margin" stroke="#8b5cf6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="roic" name="ROIC" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 text-xs text-zinc-500">
        ROIC &gt; 12% for {moat.roicConsistency} of last {metrics.length} years · Consistent high margins = durable competitive advantage
      </div>
    </div>
  );
}
