import type { IncomeStatement, CashFlow } from "@/lib/fmp";
import { calcGrowthData } from "@/lib/calculations";

function GrowthBadge({ value }: { value: number }) {
  const color = value > 10 ? "bg-green-100 text-green-700" : value > 0 ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600";
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>
      {value > 0 ? "+" : ""}{value.toFixed(1)}%
    </span>
  );
}

export default function GrowthAnalysis({
  income,
  cashflows,
}: {
  income: IncomeStatement[];
  cashflows: CashFlow[];
}) {
  const g = calcGrowthData(income, cashflows);

  const rows = [
    { label: "Revenue CAGR", "1Y": g.revenueCagr1y, "3Y": g.revenueCagr3y, "5Y": g.revenueCagr5y, "10Y": g.revenueCagr10y },
    { label: "EPS CAGR", "1Y": g.epsCagr1y, "3Y": g.epsCagr3y, "5Y": g.epsCagr5y, "10Y": g.epsCagr10y },
  ];

  const consistency = g.revenueConsistency;
  const consistencyLabel = consistency >= 8 ? "Very Consistent" : consistency >= 6 ? "Consistent" : consistency >= 4 ? "Moderate" : "Inconsistent";
  const consistencyColor = consistency >= 8 ? "text-green-600 bg-green-100" : consistency >= 5 ? "text-yellow-600 bg-yellow-100" : "text-red-600 bg-red-100";

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Growth Analysis</h2>
        <span className={`text-sm font-semibold px-3 py-1 rounded-full ${consistencyColor}`}>
          {consistencyLabel} ({consistency}/{Math.min(income.length - 1, 9)} yrs growth)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-zinc-500 border-b border-zinc-100 dark:border-zinc-800">
              <th className="text-left pb-2 font-medium">Metric</th>
              <th className="text-center pb-2 font-medium">1Y</th>
              <th className="text-center pb-2 font-medium">3Y</th>
              <th className="text-center pb-2 font-medium">5Y</th>
              <th className="text-center pb-2 font-medium">10Y</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-zinc-50 dark:border-zinc-800">
                <td className="py-3 font-medium text-zinc-700 dark:text-zinc-300">{row.label}</td>
                {(["1Y", "3Y", "5Y", "10Y"] as const).map((p) => (
                  <td key={p} className="py-3 text-center">
                    <GrowthBadge value={row[p]} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="py-3 font-medium text-zinc-700 dark:text-zinc-300">FCF CAGR</td>
              <td className="py-3 text-center text-zinc-400 text-xs">—</td>
              <td className="py-3 text-center text-zinc-400 text-xs">—</td>
              <td className="py-3 text-center"><GrowthBadge value={g.fcfCagr5y} /></td>
              <td className="py-3 text-center text-zinc-400 text-xs">—</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-xs text-zinc-400 mt-3">
        Buffett looks for 10%+ EPS growth over 10 years. Consistency matters more than peak growth.
      </p>
    </div>
  );
}
