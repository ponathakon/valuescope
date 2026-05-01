import type { AnalystEstimate, AnalystRecommendation, PriceTarget } from "@/lib/fmp";
import { fmt } from "@/lib/calculations";

const CONSENSUS_COLOR: Record<string, string> = {
  "Strong Buy": "bg-green-600",
  Buy: "bg-green-500",
  Hold: "bg-yellow-500",
  Sell: "bg-red-500",
  "Strong Sell": "bg-red-700",
};

export default function FuturePlan({
  estimates,
  recommendations,
  priceTargets,
  currentPrice,
}: {
  estimates: AnalystEstimate[];
  recommendations: AnalystRecommendation[];
  priceTargets: PriceTarget[];
  currentPrice: number;
}) {
  const rec = recommendations[0];
  const totalVotes = rec
    ? rec.analystRatingsStrongBuy + rec.analystRatingsbuy + rec.analystRatingsHold + rec.analystRatingsSell + rec.analystRatingsStrongSell
    : 0;

  let consensus = "No Data";
  if (rec && totalVotes > 0) {
    const score =
      rec.analystRatingsStrongBuy * 2 +
      rec.analystRatingsbuy * 1 +
      rec.analystRatingsHold * 0 +
      rec.analystRatingsSell * -1 +
      rec.analystRatingsStrongSell * -2;
    const avg = score / totalVotes;
    if (avg > 1) consensus = "Strong Buy";
    else if (avg > 0.3) consensus = "Buy";
    else if (avg > -0.3) consensus = "Hold";
    else if (avg > -1) consensus = "Sell";
    else consensus = "Strong Sell";
  }

  const ptValues = priceTargets.map((p) => p.priceTarget).filter(Boolean);
  const ptAvg = ptValues.length ? ptValues.reduce((a, b) => a + b, 0) / ptValues.length : 0;
  const ptLow = ptValues.length ? Math.min(...ptValues) : 0;
  const ptHigh = ptValues.length ? Math.max(...ptValues) : 0;
  const upside = ptAvg && currentPrice ? ((ptAvg - currentPrice) / currentPrice) * 100 : 0;

  const futureYears = estimates.filter((e) => new Date(e.date) > new Date()).slice(0, 2);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-5">Future Plan & Analyst Estimates</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
          <div className="text-sm text-zinc-500 mb-2">Analyst Consensus</div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-white text-sm font-bold ${CONSENSUS_COLOR[consensus] ?? "bg-zinc-400"}`}>
              {consensus}
            </span>
            {rec && <span className="text-xs text-zinc-400">{totalVotes} analysts</span>}
          </div>
          {rec && totalVotes > 0 && (
            <div className="flex gap-1 mt-3">
              {[
                { label: "SB", count: rec.analystRatingsStrongBuy, color: "bg-green-600" },
                { label: "B", count: rec.analystRatingsbuy, color: "bg-green-400" },
                { label: "H", count: rec.analystRatingsHold, color: "bg-yellow-400" },
                { label: "S", count: rec.analystRatingsSell, color: "bg-red-400" },
                { label: "SS", count: rec.analystRatingsStrongSell, color: "bg-red-600" },
              ].map((r) => (
                <div key={r.label} title={r.label} className={`${r.color} rounded text-white text-xs text-center py-1`} style={{ flex: r.count }}>
                  {r.count > 0 ? r.count : ""}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4">
          <div className="text-sm text-zinc-500 mb-2">Price Target ({priceTargets.length} analysts)</div>
          {ptAvg > 0 ? (
            <>
              <div className="text-2xl font-bold text-zinc-900 dark:text-white">${ptAvg.toFixed(2)}</div>
              <div className={`text-sm font-medium mt-1 ${upside >= 0 ? "text-green-600" : "text-red-500"}`}>
                {upside >= 0 ? "+" : ""}{upside.toFixed(1)}% from current
              </div>
              <div className="text-xs text-zinc-400 mt-1">Range: ${ptLow.toFixed(2)} – ${ptHigh.toFixed(2)}</div>
            </>
          ) : (
            <div className="text-zinc-400 text-sm">No price target data</div>
          )}
        </div>
      </div>

      {futureYears.length > 0 && (
        <div>
          <div className="text-sm font-medium text-zinc-500 mb-3">Revenue & EPS Estimates</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-zinc-500 border-b border-zinc-100 dark:border-zinc-800">
                  <th className="text-left pb-2 font-medium">Year</th>
                  <th className="text-right pb-2 font-medium">Revenue Est.</th>
                  <th className="text-right pb-2 font-medium">Net Income Est.</th>
                  <th className="text-right pb-2 font-medium">EPS Est.</th>
                  <th className="text-right pb-2 font-medium">Analysts</th>
                </tr>
              </thead>
              <tbody>
                {futureYears.map((e) => (
                  <tr key={e.date} className="border-b border-zinc-50 dark:border-zinc-800">
                    <td className="py-3 font-medium text-zinc-900 dark:text-white">{e.date.slice(0, 4)}</td>
                    <td className="py-3 text-right text-zinc-700 dark:text-zinc-300">${fmt(e.revenueAvg)}</td>
                    <td className="py-3 text-right text-zinc-700 dark:text-zinc-300">${fmt(e.netIncomeAvg)}</td>
                    <td className="py-3 text-right font-semibold text-zinc-900 dark:text-white">${e.epsAvg?.toFixed(2)}</td>
                    <td className="py-3 text-right text-zinc-400">{e.numberAnalystEstimatedRevenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
