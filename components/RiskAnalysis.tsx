import type { KeyMetrics, IncomeStatement, BalanceSheet } from "@/lib/fmp";
import { calcRiskData } from "@/lib/calculations";

const RISK_COLOR = { Low: "text-green-600 bg-green-100", Medium: "text-yellow-600 bg-yellow-100", High: "text-red-600 bg-red-100" };
const VAL_COLOR = { Cheap: "text-green-600 bg-green-100", Fair: "text-yellow-600 bg-yellow-100", Expensive: "text-red-600 bg-red-100" };
const EARN_COLOR = { Stable: "text-green-600 bg-green-100", Moderate: "text-yellow-600 bg-yellow-100", Volatile: "text-red-600 bg-red-100" };

export default function RiskAnalysis({
  metrics,
  income,
  balance,
}: {
  metrics: KeyMetrics[];
  income: IncomeStatement[];
  balance: BalanceSheet[];
}) {
  const risk = calcRiskData(metrics, income, balance);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Risk Analysis</h2>
        <span className={`text-sm font-bold px-3 py-1 rounded-full ${RISK_COLOR[risk.overallRisk]}`}>
          {risk.overallRisk} Risk
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
          <div className="text-xs text-zinc-500 mb-2">Debt Risk</div>
          <span className={`text-sm font-semibold px-2 py-1 rounded-full ${RISK_COLOR[risk.debtRisk]}`}>
            {risk.debtRisk}
          </span>
          <div className="text-xs text-zinc-400 mt-2">
            D/E: {metrics[0]?.debtToEquity?.toFixed(2) ?? "N/A"}
          </div>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
          <div className="text-xs text-zinc-500 mb-2">Valuation Risk</div>
          <span className={`text-sm font-semibold px-2 py-1 rounded-full ${VAL_COLOR[risk.valuationRisk]}`}>
            {risk.valuationRisk}
          </span>
          <div className="text-xs text-zinc-400 mt-2">
            P/E: {metrics[0]?.peRatio?.toFixed(1) ?? "N/A"}
          </div>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
          <div className="text-xs text-zinc-500 mb-2">Earnings Stability</div>
          <span className={`text-sm font-semibold px-2 py-1 rounded-full ${EARN_COLOR[risk.earningsStability]}`}>
            {risk.earningsStability}
          </span>
          <div className="text-xs text-zinc-400 mt-2">
            {income.filter((i) => i.netIncome < 0).length} loss year(s) of {income.length}
          </div>
        </div>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
        <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Summary</div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{risk.summary}</p>
      </div>

      <p className="text-xs text-zinc-400 mt-3">
        Risk is calculated from debt levels, current valuation vs history, and earnings consistency over 10 years.
      </p>
    </div>
  );
}
